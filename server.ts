import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

// URL webhook n8n produksi untuk chatbot EcoAdvisor Green Living ID
const N8N_WEBHOOK_URL =
  process.env.N8N_WEBHOOK_URL ||
  'https://automation-n8n.wvzy0c.easypanel.host/webhook/ecoadvisor-greenliving';

interface ChatMessageInput {
  role: 'user' | 'model';
  text: string;
}

/**
 * Mengekstrak teks balasan dari berbagai format respons standar webhook n8n
 * (plain text, objek JSON { output / reply / text / message / response }, atau array item n8n).
 */
function extractReplyFromN8n(data: unknown): string | null {
  if (typeof data === 'string') {
    const trimmed = data.trim();
    // Hindari menganggap halaman HTML error sebagai jawaban chatbot
    if (!trimmed || /^<!doctype\s+html/i.test(trimmed) || /^<html[\s>]/i.test(trimmed)) {
      return null;
    }
    return trimmed;
  }

  if (Array.isArray(data)) {
    for (const item of data) {
      const found = extractReplyFromN8n(item);
      if (found) return found;
    }
    return null;
  }

  if (data && typeof data === 'object') {
    const record = data as Record<string, unknown>;
    const candidateKeys = [
      'output',
      'reply',
      'response',
      'text',
      'message',
      'answer',
      'content',
      'result',
    ];

    for (const key of candidateKeys) {
      if (key in record) {
        const found = extractReplyFromN8n(record[key]);
        if (found) return found;
      }
    }

    // Format item n8n umum: { json: { output: "..." } } atau { data: { ... } }
    if ('json' in record) {
      const found = extractReplyFromN8n(record.json);
      if (found) return found;
    }
    if ('data' in record) {
      const found = extractReplyFromN8n(record.data);
      if (found) return found;
    }
  }

  return null;
}

/**
 * Menyusun pesan error yang jelas dan mudah dipahami dari respons non-2xx n8n.
 */
function formatN8nError(status: number, rawBody: string): string {
  let n8nMessage = '';
  try {
    const parsed = JSON.parse(rawBody) as { message?: string; hint?: string };
    n8nMessage = [parsed.message, parsed.hint].filter(Boolean).join(' ');
  } catch {
    // Abaikan jika bukan JSON
  }

  if (status === 404 || /not registered/i.test(n8nMessage)) {
    const isTestUrl = N8N_WEBHOOK_URL.includes('/webhook-test/');
    return isTestUrl
      ? 'Webhook test n8n belum siap menerima pesan (404). Tekan "Test workflow" di n8n lalu kirim ulang.'
      : 'Webhook n8n belum aktif (404). Nyalakan toggle "Active" di pojok kanan atas editor workflow n8n (ecoadvisor-greenliving), lalu coba kirim pesan lagi.';
  }

  if (status >= 500) {
    return `Workflow n8n mengalami error internal (${status}). Periksa log eksekusi (Executions) di dashboard n8n.`;
  }

  return `Webhook n8n menolak permintaan (status ${status}). Pastikan metode HTTP node Webhook di n8n diatur ke POST.`;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, webhookConfigured: Boolean(N8N_WEBHOOK_URL) });
  });

  // Endpoint proxy sisi server ke webhook n8n (menghindari kendala CORS di browser)
  app.post('/api/chat', async (req, res) => {
    try {
      const { messages, sessionId } = req.body as {
        messages?: unknown;
        sessionId?: unknown;
      };

      if (!Array.isArray(messages) || messages.length === 0) {
        res.status(400).json({ error: 'Pesan tidak boleh kosong.' });
        return;
      }

      const sanitized: ChatMessageInput[] = messages
        .slice(-16)
        .filter(
          (item): item is ChatMessageInput =>
            Boolean(item) &&
            typeof item === 'object' &&
            ((item as ChatMessageInput).role === 'user' ||
              (item as ChatMessageInput).role === 'model') &&
            typeof (item as ChatMessageInput).text === 'string' &&
            (item as ChatMessageInput).text.trim().length > 0
        )
        .map((item) => ({
          role: item.role,
          text: item.text.trim().slice(0, 2000),
        }));

      if (sanitized.length === 0 || sanitized[sanitized.length - 1].role !== 'user') {
        res.status(400).json({ error: 'Pertanyaan pengguna tidak valid.' });
        return;
      }

      const latestUserMessage = sanitized[sanitized.length - 1].text;
      const safeSessionId =
        typeof sessionId === 'string' && sessionId.trim().length > 0
          ? sessionId.trim().slice(0, 100)
          : 'greenliving-session';

      const webhookResponse = await fetch(N8N_WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json, text/plain',
        },
        body: JSON.stringify({
          chatInput: latestUserMessage,
          message: latestUserMessage,
          prompt: latestUserMessage,
          query: latestUserMessage,
          sessionId: safeSessionId,
          history: sanitized,
        }),
        signal: AbortSignal.timeout(30000),
      });

      const rawBody = await webhookResponse.text();

      if (!webhookResponse.ok) {
        console.error(
          `[/api/chat] n8n webhook returned ${webhookResponse.status}:`,
          rawBody.slice(0, 300)
        );
        res.status(502).json({
          error: formatN8nError(webhookResponse.status, rawBody),
        });
        return;
      }

      let parsedBody: unknown = rawBody;
      try {
        parsedBody = JSON.parse(rawBody);
      } catch {
        // Respons berupa teks biasa (plain text)
      }

      const reply = extractReplyFromN8n(parsedBody);
      if (!reply) {
        res.status(502).json({
          error:
            'Webhook n8n merespons tanpa teks balasan. Pastikan node "Respond to Webhook" mengembalikan teks/JSON (misal field output atau reply).',
        });
        return;
      }

      res.json({ reply });
    } catch (err: unknown) {
      const isTimeout =
        err instanceof Error && (err.name === 'TimeoutError' || err.name === 'AbortError');
      const message = err instanceof Error ? err.message : 'Kesalahan jaringan';
      console.error('[/api/chat] Error menghubungi n8n webhook:', message);

      res.status(isTimeout ? 504 : 502).json({
        error: isTimeout
          ? 'Waktu tunggu respons webhook n8n habis (lebih dari 30 detik). Coba kirim ulang.'
          : 'Gagal terhubung ke server webhook n8n. Periksa koneksi atau status layanan n8n kamu.',
      });
    }
  });

  if (isProduction) {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Green Living ID server berjalan di http://0.0.0.0:${PORT}`);
  });
}

startServer();
