import { useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/content';

export function EcoQuiz() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const hasAnswered = selectedOption !== null;
  const isCorrect = selectedOption === currentQuestion.correctIndex;

  const handleSelect = (optionIdx: number) => {
    if (hasAnswered) return;
    setSelectedOption(optionIdx);
    if (optionIdx === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < QUIZ_QUESTIONS.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setIsFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setIsFinished(false);
  };

  const getFeedback = () => {
    if (score === 5) {
      return {
        tier: 'Duta Minim Sampah Sejati',
        message:
          'Skor sempurna! Wawasanmu tentang 5R, pilah sampah, dan kebiasaan ramah lingkungan sudah matang. Saatnya menularkan kebiasaan baik ini ke lingkaran terdekatmu.',
      };
    }
    if (score >= 3) {
      return {
        tier: 'Sahabat Hijau yang Tanggap',
        message:
          'Kerja bagus! Kamu sudah paham fondasi utama gaya hidup minim sampah. Baca beberapa artikel edukasi di atas untuk menyempurnakan praktik harianmu di rumah.',
      };
    }
    return {
      tier: 'Pejuang Bumi Pemula',
      message:
        'Awal yang hangat untuk mulai peduli! Setiap orang mulai dari satu langkah kecil. Yuk coba Tantangan 30 Hari agar kebiasaan minim sampah terasa makin ringan.',
    };
  };

  if (isFinished) {
    const feedback = getFeedback();
    return (
      <div className="mx-auto max-w-2xl rounded-2xl border border-[#DFD7C5] bg-[#FFFDF8] p-7 text-center sm:p-10">
        <p className="text-xs font-semibold text-[#2F6B3F]">
          Hasil Kuis Keberlanjutan · {feedback.tier}
        </p>
        <p className="mt-4 font-display text-5xl font-bold text-[#1F2D22] tabular-nums">
          {score} <span className="text-2xl font-normal text-[#4C5B4F]">/ {QUIZ_QUESTIONS.length}</span>
        </p>
        <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-[#4C5B4F]">
          {feedback.message}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center gap-2 rounded-xl border border-[#2F6B3F] px-5 py-2.5 text-sm font-semibold text-[#2F6B3F] transition-colors hover:bg-[#2F6B3F] hover:text-white whitespace-nowrap"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Ulangi Kuis
          </button>
          <a
            href="#kampanye"
            className="inline-flex items-center gap-2 rounded-xl bg-[#C86428] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#AD521C] whitespace-nowrap"
          >
            Ikuti Tantangan 30 Hari
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl rounded-2xl border border-[#DFD7C5] bg-[#FFFDF8] p-6 sm:p-8">
      {/* Header progres kuis */}
      <div className="flex items-center justify-between gap-4 text-xs font-medium text-[#4C5B4F]">
        <span className="tabular-nums">
          Pertanyaan {currentIndex + 1} dari {QUIZ_QUESTIONS.length}
        </span>
        <span className="tabular-nums">Skor sementara: {score}</span>
      </div>
      <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#EAE3D3]">
        <div
          className="h-full rounded-full bg-[#2F6B3F] transition-all duration-300"
          style={{ width: `${((currentIndex + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
        />
      </div>

      {/* Pertanyaan */}
      <h3 className="mt-6 text-xl font-semibold leading-snug text-[#1F2D22] sm:text-2xl">
        {currentQuestion.question}
      </h3>

      {/* Pilihan ganda */}
      <div className="mt-6 space-y-3" role="radiogroup" aria-label="Pilihan jawaban kuis">
        {currentQuestion.options.map((option, idx) => {
          const isThisSelected = selectedOption === idx;
          const isThisCorrect = idx === currentQuestion.correctIndex;

          let styleClasses =
            'border-[#E2DAC8] bg-[#FAF6EC] text-[#1F2D22] hover:border-[#2F6B3F]/60 hover:bg-[#F1ECDF]';
          if (hasAnswered) {
            if (isThisCorrect) {
              styleClasses = 'border-[#2F6B3F] bg-[#E8F3E6] text-[#1F3A26] font-medium';
            } else if (isThisSelected && !isThisCorrect) {
              styleClasses = 'border-[#B84A39] bg-[#FBECE9] text-[#6E261B]';
            } else {
              styleClasses = 'border-[#EAE3D3] bg-[#FAF6EC]/60 text-[#6F7B71]';
            }
          }

          return (
            <button
              key={option}
              type="button"
              disabled={hasAnswered}
              onClick={() => handleSelect(idx)}
              className={`flex w-full items-center justify-between gap-4 rounded-xl border px-4 py-3.5 text-left text-sm transition-colors sm:text-base ${styleClasses}`}
            >
              <span className="flex items-start gap-3">
                <span className="mt-0.5 font-semibold text-[#8B6B4A]">
                  {String.fromCharCode(65 + idx)}.
                </span>
                <span>{option}</span>
              </span>
              {hasAnswered && isThisCorrect && (
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#2F6B3F]" aria-hidden="true" />
              )}
              {hasAnswered && isThisSelected && !isThisCorrect && (
                <XCircle className="h-5 w-5 shrink-0 text-[#B84A39]" aria-hidden="true" />
              )}
            </button>
          );
        })}
      </div>

      {/* Penjelasan instan setelah memilih */}
      {hasAnswered && (
        <div className="mt-6 rounded-xl border border-[#DCE6D8] bg-[#F2F7F1] p-4 sm:p-5">
          <p className="text-xs font-semibold text-[#2F6B3F]">
            {isCorrect ? 'Jawaban Tepat' : 'Penjelasan Singkat'}
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-[#2C3E30]">
            {currentQuestion.explanation}
          </p>
          <div className="mt-4 flex justify-end">
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 rounded-xl bg-[#2F6B3F] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#235230] whitespace-nowrap"
            >
              {currentIndex + 1 < QUIZ_QUESTIONS.length ? 'Pertanyaan Berikutnya' : 'Lihat Hasil Kuis'}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
