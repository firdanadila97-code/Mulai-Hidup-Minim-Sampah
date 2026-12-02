import { useState } from 'react';
import { Leaf } from 'lucide-react';
import type { DiyIdea, Product } from '../data/content';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

/**
 * Komponen gambar tahan error (Zero-Broken-Image fallback).
 * Jika aset gambar gagal dimuat, menampilkan kanvas botani hangat yang tetap rapi.
 */
export function SafeImage({ src, alt, className = '', fallbackTitle }: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EFE9DA] via-[#E8E0CE] to-[#DDE8D6] p-6 text-center text-[#2F6B3F] ${className}`}
      >
        <Leaf className="mb-2 h-8 w-8 opacity-75" aria-hidden="true" />
        <span className="text-sm font-medium text-[#1F2D22]">
          {fallbackTitle ?? 'Green Living ID'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

/**
 * Visual produk seragam rasio 4:3 — memakai foto studio untuk 4 produk utama
 * dan ilustrasi studio bergaya travertine hangat yang serasi untuk 4 produk lainnya.
 */
export function ProductVisual({ product }: { product: Product }) {
  if (product.imageSrc) {
    return (
      <SafeImage
        src={product.imageSrc}
        alt={product.imageAlt}
        fallbackTitle={product.name}
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={product.imageAlt}
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-b from-[#EDE6D6] via-[#F2ECE0] to-[#E6DEC9] transition-transform duration-300 group-hover:scale-[1.03]"
    >
      {/* Cahaya studio jendela lembut */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -left-10 h-44 w-44 rounded-full bg-[#FFFDF8]/70 blur-2xl"
      />
      {/* Pedestal batu travertine serasi dengan foto studio */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-5 h-7 w-4/5 rounded-sm bg-gradient-to-b from-[#DFD5C0] to-[#CEC2A9] shadow-[0_8px_18px_rgba(61,48,32,0.14)]"
      />

      {product.svgVariant === 'straw' && (
        <svg viewBox="0 0 280 210" className="relative z-10 h-44 w-56" aria-hidden="true">
          <ellipse cx="140" cy="176" rx="76" ry="8" fill="#8B6B4A" opacity="0.2" />
          {/* Pouch katun alami */}
          <rect x="64" y="88" width="66" height="86" rx="10" fill="#EAE0CA" stroke="#B7A78B" strokeWidth="1.5" />
          <path d="M64 104 H130" stroke="#8B6B4A" strokeWidth="1.5" strokeDasharray="4 3" />
          <path d="M130 98 C144 98, 146 112, 134 118" fill="none" stroke="#8B6B4A" strokeWidth="2" strokeLinecap="round" />
          {/* Daun kecil di pouch */}
          <path d="M97 124 C90 134, 92 146, 97 152 C102 146, 104 134, 97 124 Z" fill="#2F6B3F" opacity="0.85" />
          <path d="M97 128 V150" stroke="#F7F3E8" strokeWidth="1" />
          {/* Sedotan stainless bengkok */}
          <path
            d="M150 172 L150 66 C150 56, 156 50, 166 47 L186 41"
            fill="none"
            stroke="#7B8480"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M148 170 L148 66 C148 58, 154 53, 164 49 L184 43"
            fill="none"
            stroke="#D6DDD9"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          {/* Sedotan bambu lurus */}
          <rect x="174" y="48" width="11" height="124" rx="5" fill="#C79F65" stroke="#8B6B4A" strokeWidth="1.2" />
          <line x1="174" y1="88" x2="185" y2="88" stroke="#8B6B4A" strokeWidth="1.5" />
          <line x1="174" y1="132" x2="185" y2="132" stroke="#8B6B4A" strokeWidth="1.5" />
          {/* Sikat pembersih */}
          <line x1="205" y1="54" x2="205" y2="170" stroke="#6E7873" strokeWidth="2.2" strokeLinecap="round" />
          <ellipse cx="205" cy="70" rx="8" ry="18" fill="#FBF8F1" stroke="#B7A78B" strokeWidth="1.2" />
          <path d="M198 62 H212 M197 68 H213 M198 74 H212 M199 80 H211" stroke="#8B6B4A" strokeWidth="1" />
        </svg>
      )}

      {product.svgVariant === 'toothbrush' && (
        <svg viewBox="0 0 280 210" className="relative z-10 h-44 w-56" aria-hidden="true">
          <ellipse cx="140" cy="176" rx="74" ry="8" fill="#8B6B4A" opacity="0.2" />
          {/* Sikat gigi bambu 1 (miring lembut) */}
          <g transform="rotate(-14 120 110)">
            <rect x="108" y="34" width="14" height="142" rx="7" fill="#D4AC72" stroke="#8B6B4A" strokeWidth="1.3" />
            <rect x="122" y="40" width="16" height="30" rx="3" fill="#F9F6EE" stroke="#C5B9A2" strokeWidth="1" />
            <line x1="122" y1="47" x2="138" y2="47" stroke="#CFC4AE" strokeWidth="1" />
            <line x1="122" y1="54" x2="138" y2="54" stroke="#CFC4AE" strokeWidth="1" />
            <line x1="122" y1="61" x2="138" y2="61" stroke="#CFC4AE" strokeWidth="1" />
            <path d="M115 110 V142" stroke="#8B6B4A" strokeWidth="1" opacity="0.45" />
          </g>
          {/* Sikat gigi bambu 2 (bulu arang hijau gelap) */}
          <g transform="rotate(10 164 114)">
            <rect x="154" y="38" width="14" height="138" rx="7" fill="#C4985B" stroke="#8B6B4A" strokeWidth="1.3" />
            <rect x="138" y="44" width="16" height="30" rx="3" fill="#2F4A38" stroke="#1F2D22" strokeWidth="1" />
            <line x1="138" y1="51" x2="154" y2="51" stroke="#4D6E57" strokeWidth="1" />
            <line x1="138" y1="58" x2="154" y2="58" stroke="#4D6E57" strokeWidth="1" />
            <line x1="138" y1="65" x2="154" y2="65" stroke="#4D6E57" strokeWidth="1" />
          </g>
          {/* Tangkai daun herbal */}
          <path d="M188 172 C202 162, 214 156, 224 148" stroke="#2F6B3F" strokeWidth="2" fill="none" strokeLinecap="round" />
          <ellipse cx="206" cy="154" rx="9" ry="4.5" transform="rotate(-30 206 154)" fill="#2F6B3F" />
          <ellipse cx="220" cy="158" rx="8" ry="4" transform="rotate(12 220 158)" fill="#588B5D" />
        </svg>
      )}

      {product.svgVariant === 'candle' && (
        <svg viewBox="0 0 280 210" className="relative z-10 h-44 w-56" aria-hidden="true">
          <ellipse cx="140" cy="176" rx="64" ry="8" fill="#8B6B4A" opacity="0.22" />
          {/* Cahaya hangat api lilin */}
          <circle cx="140" cy="56" r="24" fill="#F2B974" opacity="0.28" />
          {/* Toples kaca amber */}
          <rect x="94" y="80" width="92" height="94" rx="14" fill="#8D582A" opacity="0.92" />
          <rect x="100" y="88" width="14" height="76" rx="7" fill="#C78A50" opacity="0.35" />
          {/* Rim atas toples */}
          <rect x="98" y="74" width="84" height="10" rx="4" fill="#633D1C" />
          {/* Label kertas kraft */}
          <rect x="106" y="108" width="68" height="44" rx="4" fill="#F7F3E8" stroke="#D5C8B2" strokeWidth="1" />
          <text x="140" y="128" textAnchor="middle" fill="#2F6B3F" fontSize="9.5" fontWeight="600" fontFamily="serif">
            Sereh &amp; Jeruk
          </text>
          <text x="140" y="142" textAnchor="middle" fill="#8B6B4A" fontSize="7.5" fontFamily="sans-serif">
            UPCYCLED WAX
          </text>
          {/* Sumbu & nyala lembut */}
          <line x1="140" y1="64" x2="140" y2="75" stroke="#3D2B1A" strokeWidth="2" />
          <path d="M140 42 C148 52, 147 64, 140 66 C133 64, 132 52, 140 42 Z" fill="#D97736" />
          <path d="M140 50 C144 55, 143 63, 140 64 C137 63, 136 55, 140 50 Z" fill="#FFE6A8" />
        </svg>
      )}

      {product.svgVariant === 'pot' && (
        <svg viewBox="0 0 280 210" className="relative z-10 h-44 w-56" aria-hidden="true">
          <ellipse cx="140" cy="176" rx="68" ry="8" fill="#8B6B4A" opacity="0.22" />
          {/* Daun tanaman herba segar */}
          <path d="M140 106 C136 78, 114 58, 96 54 C104 76, 118 96, 140 106 Z" fill="#2F6B3F" />
          <path d="M140 104 C146 72, 170 50, 190 48 C182 72, 166 92, 140 104 Z" fill="#3D804E" />
          <path d="M140 106 C138 70, 144 46, 152 34 C156 56, 152 84, 140 106 Z" fill="#5B9B64" />
          <path d="M138 106 C122 88, 102 82, 84 86 C100 98, 118 106, 138 106 Z" fill="#77B17B" />
          <path d="M142 106 C160 88, 180 82, 198 88 C182 100, 162 106, 142 106 Z" fill="#2F6B3F" />
          {/* Pot serat sabut kelapa */}
          <path d="M90 104 L104 172 C106 175, 174 175, 176 172 L190 104 Z" fill="#9E764B" stroke="#755533" strokeWidth="1.5" />
          <ellipse cx="140" cy="104" rx="50" ry="9" fill="#634B32" />
          {/* Tekstur anyaman serat alami */}
          <path d="M96 122 Q140 130 184 122" fill="none" stroke="#755533" strokeWidth="1.4" strokeDasharray="5 4" />
          <path d="M100 140 Q140 148 180 140" fill="none" stroke="#755533" strokeWidth="1.4" strokeDasharray="4 4" />
          <path d="M104 158 Q140 165 176 158" fill="none" stroke="#755533" strokeWidth="1.4" strokeDasharray="5 3" />
        </svg>
      )}
    </div>
  );
}

/**
 * Ilustrasi botani-kerajinan minimal untuk setiap kartu galeri "Sulap Barang Bekas".
 */
export function DiyIllustration({ type, label }: { type: DiyIdea['illustration']; label: string }) {
  return (
    <div
      role="img"
      aria-label={label}
      className="flex h-36 w-full items-center justify-center rounded-xl bg-[#F3EDE0] border border-[#E5DCC8]"
    >
      <svg viewBox="0 0 180 110" className="h-28 w-44" aria-hidden="true">
        {type === 'bottle' && (
          <>
            <rect x="64" y="46" width="52" height="52" rx="8" fill="#D7E6D5" stroke="#2F6B3F" strokeWidth="1.6" />
            <path d="M64 74 H116" stroke="#88B991" strokeWidth="1.5" strokeDasharray="4 3" />
            <path d="M90 46 V78" stroke="#8B6B4A" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M90 46 C84 26, 70 20, 62 24 C68 36, 78 44, 90 46 Z" fill="#2F6B3F" />
            <path d="M90 46 C96 24, 112 18, 120 22 C114 36, 104 44, 90 46 Z" fill="#569461" />
          </>
        )}
        {type === 'can' && (
          <>
            <line x1="74" y1="22" x2="82" y2="52" stroke="#C86428" strokeWidth="4" strokeLinecap="round" />
            <line x1="92" y1="18" x2="92" y2="52" stroke="#2F6B3F" strokeWidth="4" strokeLinecap="round" />
            <line x1="108" y1="24" x2="100" y2="52" stroke="#8B6B4A" strokeWidth="4" strokeLinecap="round" />
            <rect x="64" y="48" width="52" height="50" rx="6" fill="#C9A87C" stroke="#8B6B4A" strokeWidth="1.6" />
            <path d="M64 60 H116 M64 70 H116 M64 80 H116 M64 90 H116" stroke="#8B6B4A" strokeWidth="1.4" opacity="0.7" />
          </>
        )}
        {type === 'tshirt' && (
          <>
            <path
              d="M66 36 C66 20, 114 20, 114 36"
              fill="none"
              stroke="#2F6B3F"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <rect x="58" y="36" width="64" height="54" rx="6" fill="#E8E1D1" stroke="#8B6B4A" strokeWidth="1.6" />
            <path d="M64 90 V98 M74 90 V98 M84 90 V98 M94 90 V98 M104 90 V98 M114 90 V98" stroke="#8B6B4A" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M90 50 C84 58, 86 68, 90 73 C94 68, 96 58, 90 50 Z" fill="#2F6B3F" />
          </>
        )}
        {type === 'cardboard' && (
          <>
            <rect x="44" y="38" width="92" height="56" rx="5" fill="#D9BE98" stroke="#8B6B4A" strokeWidth="1.6" />
            <line x1="76" y1="38" x2="76" y2="94" stroke="#8B6B4A" strokeWidth="1.6" />
            <line x1="108" y1="38" x2="108" y2="94" stroke="#8B6B4A" strokeWidth="1.6" />
            <rect x="52" y="24" width="16" height="22" rx="2" fill="#FFFDF8" stroke="#2F6B3F" strokeWidth="1.4" />
            <rect x="84" y="28" width="16" height="18" rx="2" fill="#A8D5A2" stroke="#2F6B3F" strokeWidth="1.4" />
          </>
        )}
        {type === 'jeans' && (
          <>
            <rect x="52" y="32" width="76" height="58" rx="10" fill="#46637D" stroke="#2D4257" strokeWidth="1.6" />
            <path d="M52 44 L90 62 L128 44" fill="#557591" stroke="#2D4257" strokeWidth="1.5" />
            <path d="M58 40 L90 56 L122 40" fill="none" stroke="#E5BA73" strokeWidth="1.4" strokeDasharray="3 3" />
            <circle cx="90" cy="60" r="4.5" fill="#D97736" stroke="#FFFDF8" strokeWidth="1.2" />
          </>
        )}
        {type === 'jar' && (
          <>
            <circle cx="90" cy="62" r="32" fill="#F2C879" opacity="0.28" />
            <rect x="74" y="24" width="32" height="9" rx="3" fill="#8B6B4A" />
            <rect x="66" y="33" width="48" height="62" rx="12" fill="#FFF9E8" stroke="#8B6B4A" strokeWidth="1.6" />
            <circle cx="80" cy="52" r="3" fill="#D97736" />
            <circle cx="98" cy="48" r="2.5" fill="#E6A145" />
            <circle cx="90" cy="66" r="3.5" fill="#D97736" />
            <circle cx="78" cy="78" r="2.5" fill="#E6A145" />
            <circle cx="102" cy="74" r="3" fill="#D97736" />
          </>
        )}
      </svg>
    </div>
  );
}
