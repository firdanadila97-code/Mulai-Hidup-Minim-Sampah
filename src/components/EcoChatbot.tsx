import { useEffect, useRef, useState } from 'react';
import { Leaf, Loader2, MessageSquareText, RotateCcw, Send, X } from 'lucide-react';
import { BRAND_CONFIG } from '../data/content';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}

const WELCOME_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'model',
  text: `Halo! Aku asisten ${BRAND_CONFIG.name}. Kamu bisa tanya apa saja seputar cara mulai zero waste, pilah sampah, kompos di rumah, ide sulap barang bekas, atau rekomendasi produk ramah lingkungan kami.`,
};

const STARTER_PROMPTS = [
  'Cara mulai zero waste untuk pemula?',
  'Gimana cara bikin kompos tanpa bau di rumah?',
  'Rekomendasi produk ramah lingkungan buat harian?',
];

interface EcoChatbotProps {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  hasFloatingCart: boolean;
}

function createSessionId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `greenliving-${crypto.randomUUID()}`;
  }
  return `greenliving-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function EcoChatbot({ isOpen, onOpen, onClose, hasFloatingCart }: EcoChatbotProps) {
  const [sessionId, setSessionId] = useState<string>(() => createSessionId());
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorText, setErrorText] = useState('');
  const [lastFailedText, setLastFailedText] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading, errorText, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    inputRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const sendMessage = async (rawText: string, isRetry = false) => {
    const trimmed = rawText.trim();
    if (!trimmed || isLoading) return;

    let nextMessages = messages;
    if (!isRetry) {
      const userMessage: ChatMessage = {
        id: `user-${Date.now()}`,
        role: 'user',
        text: trimmed,
      };
      nextMessages = [...messages, userMessage];
      setMessages(nextMessages);
      setInput('');
    }

    setErrorText('');
    setLastFailedText(null);
    setIsLoading(true);

    try {
      const historyPayload = nextMessages
        .filter((msg) => msg.id !== 'welcome')
        .map((msg) => ({ role: msg.role, text: msg.text }));

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          sessionId,
          messages: historyPayload,
        }),
      });

      // Baca sebagai teks terlebih dahulu agar tidak pernah muncul error "Unexpected token '<'"
      const rawBody = await response.text();
      const contentType = response.headers.get('content-type') || '';

      if (
        !contentType.includes('application/json') &&
        (/^\s*<!doctype/i.test(rawBody) || /^\s*<html/i.test(rawBody))
      ) {
        throw new Error(
          'Server backend /api/chat belum merespons JSON. Coba muat ulang halaman pratinjau lalu kirim ulang pesanmu.'
        );
      }

      let data: { reply?: string; error?: string } = {};
      try {
        data = JSON.parse(rawBody) as { reply?: string; error?: string };
      } catch {
        if (response.ok && rawBody.trim()) {
          data = { reply: rawBody.trim() };
        } else {
          throw new Error('Format balasan dari server chatbot tidak valid. Coba kirim ulang.');
        }
      }

      if (!response.ok || !data.reply) {
        throw new Error(data.error || 'Gagal mendapatkan balasan dari asisten.');
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `model-${Date.now()}`,
          role: 'model',
          text: data.reply!,
        },
      ]);
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Koneksi sedang terganggu. Silakan coba kirim ulang.';
      setErrorText(msg);
      setLastFailedText(trimmed);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleReset = () => {
    setSessionId(createSessionId());
    setMessages([WELCOME_MESSAGE]);
    setErrorText('');
    setLastFailedText(null);
    setInput('');
  };

  return (
    <>
      {/* Tombol pemicu chatbot mengambang di pojok kanan bawah */}
      {!isOpen && (
        <button
          type="button"
          onClick={onOpen}
          aria-label="Buka chatbot Tanya Green Living"
          className={`fixed right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#C86428] px-4 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-105 hover:bg-[#AD521C] whitespace-nowrap ${
            hasFloatingCart ? 'bottom-20' : 'bottom-5'
          }`}
        >
          <MessageSquareText className="h-4 w-4" aria-hidden="true" />
          <span>Tanya Asisten</span>
        </button>
      )}

      {/* Panel jendela chatbot */}
      {isOpen && (
        <section
          role="dialog"
          aria-modal="false"
          aria-labelledby="eco-chatbot-title"
          className="fixed right-3 bottom-3 z-50 flex h-[min(560px,82vh)] w-[calc(100vw-1.5rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-[#DFD7C5] bg-[#FFFDF8] shadow-2xl sm:right-5 sm:bottom-5"
        >
          {/* Header Chatbot */}
          <div className="flex items-center justify-between border-b border-[#235230] bg-[#2F6B3F] px-4 py-3.5 text-white">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/15 text-[#A8D5A2]">
                <Leaf className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h2 id="eco-chatbot-title" className="font-sans text-sm font-bold text-white">
                  Asisten Green Living
                </h2>
                <p className="text-[11px] text-[#D4E9D1]">
                  Tanya seputar zero waste &amp; produk
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleReset}
                aria-label="Mulai ulang percakapan"
                title="Mulai ulang percakapan"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-[#D4E9D1] transition-colors hover:bg-white/15 hover:text-white"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup jendela chatbot"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-[#D4E9D1] transition-colors hover:bg-white/15 hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Area percakapan */}
          <div className="flex-1 space-y-3.5 overflow-y-auto bg-[#F7F3E8]/60 px-4 py-4">
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-line ${
                      isUser
                        ? 'rounded-br-sm bg-[#2F6B3F] text-white'
                        : 'rounded-bl-sm border border-[#E5DCC8] bg-[#FFFDF8] text-[#1F2D22]'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              );
            })}

            {/* Pertanyaan pemula (hanya muncul sebelum pengguna mengirim pesan pertama) */}
            {messages.length === 1 && !isLoading && (
              <div className="space-y-2 pt-1">
                <p className="text-[11px] font-medium text-[#8B6B4A]">
                  Coba tanyakan langsung:
                </p>
                <div className="flex flex-col gap-1.5">
                  {STARTER_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendMessage(prompt)}
                      className="rounded-xl border border-[#DFD7C5] bg-[#FFFDF8] px-3 py-2 text-left text-xs font-medium text-[#2F6B3F] transition-colors hover:border-[#2F6B3F] hover:bg-[#EDF5EC]"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Indikator memuat jawaban */}
            {isLoading && (
              <div className="flex justify-start">
                <div className="inline-flex items-center gap-2 rounded-2xl rounded-bl-sm border border-[#E5DCC8] bg-[#FFFDF8] px-3.5 py-2.5 text-xs text-[#4C5B4F]">
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-[#2F6B3F]" aria-hidden="true" />
                  <span>Sedang menyiapkan jawaban...</span>
                </div>
              </div>
            )}

            {/* Pesan error yang informatif + tombol Coba Lagi */}
            {errorText && (
              <div
                role="alert"
                className="space-y-2 rounded-xl border border-[#DFB5AC] bg-[#FBECE9] px-3.5 py-2.5 text-xs leading-relaxed text-[#7D2E20]"
              >
                <p>{errorText}</p>
                {lastFailedText && !isLoading && (
                  <button
                    type="button"
                    onClick={() => void sendMessage(lastFailedText, true)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#7D2E20] px-2.5 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-[#5E2116]"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    Coba Kirim Ulang
                  </button>
                )}
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Formulir kirim pesan */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-[#E5DCC8] bg-[#FFFDF8] px-3 py-3"
          >
            <label htmlFor="eco-chatbot-input" className="sr-only">
              Tulis pertanyaanmu di sini
            </label>
            <input
              ref={inputRef}
              id="eco-chatbot-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isLoading}
              placeholder="Tulis pertanyaanmu..."
              className="flex-1 rounded-xl border border-[#D8CEB8] bg-[#FAF6EC] px-3.5 py-2.5 text-sm text-[#1F2D22] placeholder:text-[#7B867D] focus:border-[#2F6B3F] focus:bg-white disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              aria-label="Kirim pertanyaan"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C86428] text-white transition-colors hover:bg-[#AD521C] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </section>
      )}
    </>
  );
}
