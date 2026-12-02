import { useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import type { Article } from '../data/content';

interface ChallengeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (participantName: string) => void;
}

/**
 * Modal pendaftaran Tantangan 30 Hari Minim Sampah (nama, email, komitmen).
 */
export function ChallengeModal({ isOpen, onClose, onSuccess }: ChallengeModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [commitment, setCommitment] = useState(
    'Saya berkomitmen membawa tumbler, tas kain, dan memilah sampah dapur selama 30 hari ke depan.'
  );
  const [error, setError] = useState('');
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedCommitment = commitment.trim();

    if (trimmedName.length < 2) {
      setError('Mohon isi nama panggilan atau nama lengkapmu.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Format email belum valid. Contoh: nama@email.com');
      return;
    }
    if (trimmedCommitment.length < 10) {
      setError('Tuliskan komitmen singkat minimal 10 karakter agar makin semangat.');
      return;
    }

    setError('');
    setSubmittedName(trimmedName);
    onSuccess(trimmedName);
  };

  const handleResetAndClose = () => {
    setSubmittedName(null);
    setName('');
    setEmail('');
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F2D22]/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="challenge-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleResetAndClose();
      }}
    >
      <div className="relative w-full max-w-lg rounded-2xl border border-[#DFD7C5] bg-[#FFFDF8] p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={handleResetAndClose}
          aria-label="Tutup formulir pendaftaran tantangan"
          className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-lg text-[#4C5B4F] transition-colors hover:bg-[#F3EDE0] hover:text-[#1F2D22]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {submittedName ? (
          <div className="py-4 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#E8F3E6] text-[#2F6B3F]">
              <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
            </div>
            <h3 id="challenge-modal-title" className="mt-4 text-2xl font-bold text-[#1F2D22]">
              Selamat Datang, {submittedName}!
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#4C5B4F]">
              Kamu resmi terdaftar di <strong className="text-[#1F2D22]">Tantangan 30 Hari Minim Sampah</strong> bersama Green Living ID. Panduan mingguan dan lembar ceklis akan dikirim ke <span className="font-medium text-[#2F6B3F]">{email}</span>.
            </p>
            <button
              type="button"
              onClick={handleResetAndClose}
              className="mt-6 rounded-xl bg-[#2F6B3F] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#235230]"
            >
              Siap Mulai Hari Pertama
            </button>
          </div>
        ) : (
          <>
            <p className="text-xs font-semibold text-[#2F6B3F]">
              Kampanye Green Living ID · Gratis &amp; Terbuka
            </p>
            <h3 id="challenge-modal-title" className="mt-2 pr-8 text-2xl font-bold text-[#1F2D22]">
              Daftar Tantangan 30 Hari Minim Sampah
            </h3>
            <p className="mt-2 text-sm text-[#4C5B4F]">
              Dapatkan panduan langkah ringan tiap minggu lewat email agar kebiasaan barumu terasa menyenangkan.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              <div>
                <label htmlFor="challenge-name" className="block text-sm font-medium text-[#1F2D22]">
                  Nama Lengkap
                </label>
                <input
                  id="challenge-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: Raka Mahendra"
                  className="mt-1.5 w-full rounded-xl border border-[#D8CEB8] bg-[#FAF6EC] px-4 py-2.5 text-sm text-[#1F2D22] placeholder:text-[#7B867D] focus:border-[#2F6B3F] focus:bg-white"
                />
              </div>

              <div>
                <label htmlFor="challenge-email" className="block text-sm font-medium text-[#1F2D22]">
                  Alamat Email
                </label>
                <input
                  id="challenge-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="raka@email.com"
                  className="mt-1.5 w-full rounded-xl border border-[#D8CEB8] bg-[#FAF6EC] px-4 py-2.5 text-sm text-[#1F2D22] placeholder:text-[#7B867D] focus:border-[#2F6B3F] focus:bg-white"
                />
              </div>

              <div>
                <label htmlFor="challenge-commitment" className="block text-sm font-medium text-[#1F2D22]">
                  Komitmen 30 Hariku
                </label>
                <textarea
                  id="challenge-commitment"
                  rows={3}
                  required
                  value={commitment}
                  onChange={(e) => setCommitment(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#D8CEB8] bg-[#FAF6EC] px-4 py-2.5 text-sm leading-relaxed text-[#1F2D22] focus:border-[#2F6B3F] focus:bg-white"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs font-medium text-[#B84A39]">
                  {error}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="rounded-xl border border-[#D8CEB8] px-4 py-2.5 text-sm font-medium text-[#4C5B4F] transition-colors hover:bg-[#F3EDE0]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-[#C86428] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#AD521C]"
                >
                  Kirim Pendaftaran
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

interface ArticleModalProps {
  article: Article | null;
  onClose: () => void;
}

/**
 * Modal ringkasan artikel edukasi sustainability.
 */
export function ArticleModal({ article, onClose }: ArticleModalProps) {
  useEffect(() => {
    if (!article) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F2D22]/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#DFD7C5] bg-[#FFFDF8] p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup ringkasan artikel"
          className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-lg text-[#4C5B4F] transition-colors hover:bg-[#F3EDE0] hover:text-[#1F2D22]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#2F6B3F]">
          <span>{article.category}</span>
          <span aria-hidden="true">·</span>
          <span className="text-[#4C5B4F]">{article.readTime}</span>
          <span aria-hidden="true">·</span>
          <span className="text-[#4C5B4F]">{article.date}</span>
        </div>

        <h3 id="article-modal-title" className="mt-3 pr-8 text-2xl font-bold leading-snug text-[#1F2D22] sm:text-3xl">
          {article.title}
        </h3>

        <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#354438] sm:text-base">
          {article.summary.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-6 rounded-xl border border-[#DCE6D8] bg-[#F2F7F1] p-5">
          <h4 className="text-sm font-semibold text-[#1F2D22]">Poin Penting</h4>
          <ul className="mt-3 space-y-2 text-sm text-[#2E3F31]">
            {article.keyTakeaways.map((point, index) => (
              <li key={point} className="flex gap-2.5">
                <span className="font-semibold text-[#2F6B3F] tabular-nums">0{index + 1}.</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 rounded-xl border border-[#E5DCC8] bg-[#FAF6EC] p-4">
          <p className="text-xs font-semibold text-[#8B6B4A]">Langkah Praktis Hari Ini</p>
          <p className="mt-1 text-sm text-[#1F2D22]">{article.firstStep}</p>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-[#2F6B3F] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#235230]"
          >
            Tutup Ringkasan
          </button>
        </div>
      </div>
    </div>
  );
}
