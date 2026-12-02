import { useMemo, useState } from 'react';
import { ArrowRight, Minus, Plus, RotateCcw } from 'lucide-react';

interface WasteInputConfig {
  key: 'bags' | 'bottles' | 'straws' | 'containers';
  label: string;
  unit: string;
  gramsPerItem: number;
  max: number;
  tip: string;
}

const WASTE_INPUTS: WasteInputConfig[] = [
  {
    key: 'bags',
    label: 'Kantong plastik / kresek',
    unit: 'lembar / minggu',
    gramsPerItem: 7,
    max: 30,
    tip: 'Simpan 1 tas kain lipat di jok motor atau tas harian agar otomatis menolak kresek saat belanja mendadak.',
  },
  {
    key: 'bottles',
    label: 'Botol minuman plastik',
    unit: 'botol / minggu',
    gramsPerItem: 25,
    max: 25,
    tip: 'Bawa tumbler stainless 600ml dari rumah dan manfaatkan titik isi ulang air minum di kantor atau kafe.',
  },
  {
    key: 'straws',
    label: 'Sedotan plastik sekali pakai',
    unit: 'batang / minggu',
    gramsPerItem: 1.5,
    max: 25,
    tip: 'Ucapkan "tanpa sedotan ya, Kak" saat memesan es kopi, atau bawa set sedotan stainless & bambu di pouch kecil.',
  },
  {
    key: 'containers',
    label: 'Kemasan makanan (styrofoam / mika)',
    unit: 'wadah / minggu',
    gramsPerItem: 32,
    max: 25,
    tip: 'Sediakan 1 kotak bekal stainless di tas untuk beli makan siang bungkus, dan centang opsi tanpa alat makan di aplikasi ojol.',
  },
];

export function WasteCalculator() {
  const [counts, setCounts] = useState<Record<WasteInputConfig['key'], number>>({
    bags: 6,
    bottles: 4,
    straws: 5,
    containers: 4,
  });

  const updateCount = (key: WasteInputConfig['key'], nextValue: number, max: number) => {
    const clamped = Math.max(0, Math.min(max, nextValue));
    setCounts((prev) => ({ ...prev, [key]: clamped }));
  };

  const resetValues = () => {
    setCounts({ bags: 6, bottles: 4, straws: 5, containers: 4 });
  };

  const summary = useMemo(() => {
    const weeksPerMonth = 4.33;
    const weeklyItems = counts.bags + counts.bottles + counts.straws + counts.containers;
    const monthlyItems = Math.round(weeklyItems * weeksPerMonth);
    const yearlyItems = weeklyItems * 52;

    const weeklyGrams = WASTE_INPUTS.reduce(
      (acc, item) => acc + counts[item.key] * item.gramsPerItem,
      0
    );
    const monthlyGrams = Math.round(weeklyGrams * weeksPerMonth);
    const monthlyKg = monthlyGrams / 1000;
    const yearlyKg = (weeklyGrams * 52) / 1000;

    // Urutkan penyumbang terbesar untuk tips personal
    const ranked = [...WASTE_INPUTS]
      .filter((item) => counts[item.key] > 0)
      .sort((a, b) => counts[b.key] * b.gramsPerItem - counts[a.key] * a.gramsPerItem);

    let levelLabel = 'Sangat Rendah — Sudah Minim Sampah';
    if (monthlyItems >= 90) {
      levelLabel = 'Tinggi — Banyak Ruang Pengurangan';
    } else if (monthlyItems >= 40) {
      levelLabel = 'Sedang — Bisa Dipangkas Cepat';
    } else if (monthlyItems > 0) {
      levelLabel = 'Baik — Terus Pertahankan';
    }

    return {
      weeklyItems,
      monthlyItems,
      yearlyItems,
      monthlyGrams,
      monthlyKg,
      yearlyKg,
      ranked,
      levelLabel,
    };
  }, [counts]);

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
      {/* Kolom kiri: Input interaktif */}
      <div className="flex flex-col justify-between rounded-2xl border border-[#DFD7C5] bg-[#FFFDF8] p-6 sm:p-8 lg:col-span-7">
        <div>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#EAE3D3] pb-4">
            <div>
              <h3 className="text-xl font-semibold text-[#1F2D22]">
                Kebiasaan Mingguanmu Saat Ini
              </h3>
              <p className="mt-1 text-sm text-[#4C5B4F]">
                Geser pengatur atau tekan tombol +/- sesuai rata-rata pemakaianmu dalam 7 hari.
              </p>
            </div>
            <button
              type="button"
              onClick={resetValues}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8CEB8] px-3 py-1.5 text-xs font-medium text-[#4C5B4F] transition-colors hover:bg-[#F3EDE0] hover:text-[#1F2D22] whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Atur Ulang
            </button>
          </div>

          <div className="space-y-6">
            {WASTE_INPUTS.map((item) => {
              const value = counts[item.key];
              const sliderId = `calc-${item.key}`;
              return (
                <div key={item.key} className="space-y-2.5">
                  <div className="flex items-center justify-between gap-4">
                    <label htmlFor={sliderId} className="text-sm font-semibold text-[#1F2D22]">
                      {item.label}
                    </label>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => updateCount(item.key, value - 1, item.max)}
                        aria-label={`Kurangi ${item.label}`}
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#D8CEB8] bg-[#F7F3E8] text-[#1F2D22] transition-colors hover:bg-[#EAE2D0]"
                      >
                        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <span className="min-w-[3.2rem] text-center text-sm font-bold text-[#2F6B3F] tabular-nums">
                        {value}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateCount(item.key, value + 1, item.max)}
                        aria-label={`Tambah ${item.label}`}
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#D8CEB8] bg-[#F7F3E8] text-[#1F2D22] transition-colors hover:bg-[#EAE2D0]"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <input
                      id={sliderId}
                      type="range"
                      min={0}
                      max={item.max}
                      value={value}
                      onChange={(e) => updateCount(item.key, Number(e.target.value), item.max)}
                      className="eco-slider w-full"
                    />
                    <span className="w-28 text-right text-xs text-[#4C5B4F] shrink-0">
                      {item.unit}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <p className="mt-6 border-t border-[#EAE3D3] pt-4 text-xs text-[#4C5B4F]">
          Perhitungan memakai bobot rata-rata kemasan plastik domestik (kresek 7g, botol 25g, sedotan 1,5g, kemasan makan 32g) dikalikan 4,33 minggu/bulan.
        </p>
      </div>

      {/* Kolom kanan: Hasil estimasi & tips personal */}
      <div className="flex flex-col justify-between rounded-2xl bg-[#2F6B3F] p-6 text-[#F7F3E8] sm:p-8 lg:col-span-5">
        <div>
          <p className="text-xs font-medium tracking-wide text-[#A8D5A2]">
            Estimasi Jejak Sampah Bulanan · {summary.levelLabel}
          </p>

          <div className="mt-4 grid grid-cols-2 gap-4 border-b border-white/15 pb-6">
            <div>
              <p className="font-display text-4xl font-bold text-white tabular-nums sm:text-5xl">
                {summary.monthlyItems}
              </p>
              <p className="mt-1 text-sm text-[#E2EFE0]">item plastik / bulan</p>
            </div>
            <div>
              <p className="font-display text-4xl font-bold text-[#A8D5A2] tabular-nums sm:text-5xl">
                {summary.monthlyKg.toFixed(1)}
                <span className="ml-1 text-xl font-normal">kg</span>
              </p>
              <p className="mt-1 text-sm text-[#E2EFE0]">
                ± {summary.yearlyKg.toFixed(1)} kg / tahun
              </p>
            </div>
          </div>

          {/* Proporsi visual berdasarkan item */}
          {summary.weeklyItems > 0 && (
            <div className="mt-5">
              <div className="mb-2 flex items-center justify-between text-xs text-[#E2EFE0]">
                <span>Komposisi mingguan ({summary.weeklyItems} item)</span>
                <span className="tabular-nums">{summary.yearlyItems} item / tahun</span>
              </div>
              <div
                className="flex h-2.5 w-full overflow-hidden rounded-full bg-black/20"
                aria-label="Proporsi jenis sampah mingguan"
              >
                <div
                  style={{ width: `${(counts.bags / summary.weeklyItems) * 100}%` }}
                  className="bg-[#A8D5A2] transition-all duration-300"
                  title="Kantong plastik"
                />
                <div
                  style={{ width: `${(counts.bottles / summary.weeklyItems) * 100}%` }}
                  className="bg-[#F2C879] transition-all duration-300"
                  title="Botol plastik"
                />
                <div
                  style={{ width: `${(counts.straws / summary.weeklyItems) * 100}%` }}
                  className="bg-[#E89B63] transition-all duration-300"
                  title="Sedotan plastik"
                />
                <div
                  style={{ width: `${(counts.containers / summary.weeklyItems) * 100}%` }}
                  className="bg-[#F7F3E8] transition-all duration-300"
                  title="Kemasan makanan"
                />
              </div>
              <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#E2EFE0]">
                <span>Kresek: {counts.bags}</span>
                <span>Botol: {counts.bottles}</span>
                <span>Sedotan: {counts.straws}</span>
                <span>Kemasan: {counts.containers}</span>
              </div>
            </div>
          )}

          {/* Tips pengurangan spesifik */}
          <div className="mt-6 space-y-3">
            <h4 className="text-sm font-semibold text-white">
              Tips Pengurangan Paling Berdampak Untukmu:
            </h4>
            {summary.ranked.length === 0 ? (
              <p className="text-sm leading-relaxed text-[#E2EFE0]">
                Luar biasa! Kamu tidak menghasilkan satu pun dari empat jenis sampah plastik sekali pakai di atas. Terus bagikan inspirasimu ke sekitar!
              </p>
            ) : (
              <ul className="space-y-2.5 text-sm leading-relaxed text-[#E8F2E6]">
                {summary.ranked.slice(0, 3).map((item, idx) => (
                  <li key={item.key} className="flex gap-2.5">
                    <span className="font-semibold text-[#A8D5A2] tabular-nums">
                      0{idx + 1}.
                    </span>
                    <span>{item.tip}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="mt-7 pt-2">
          <a
            href="#toko"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#C86428] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#AD521C] whitespace-nowrap"
          >
            Lihat Pengganti Guna Ulang di Toko
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
