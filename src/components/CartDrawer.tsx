import { useEffect, useMemo, useState } from 'react';
import { Check, Copy, MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { BRAND_CONFIG, formatRupiah, type Product } from '../data/content';
import { ProductVisual } from './ProductVisuals';

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [buyerName, setBuyerName] = useState('');
  const [buyerNote, setBuyerNote] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const totalCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const totalPrice = useMemo(
    () => items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [items]
  );

  // Susun otomatis teks pesanan WhatsApp
  const whatsappMessage = useMemo(() => {
    const lines = [
      `Halo ${BRAND_CONFIG.name} (${BRAND_CONFIG.handle})!`,
      'Saya ingin memesan produk ramah lingkungan berikut:',
      '',
      ...items.map(
        (item, idx) =>
          `${idx + 1}. ${item.product.name} (${item.quantity}x) — ${formatRupiah(
            item.product.price * item.quantity
          )}`
      ),
      '',
      `Total Pesanan: ${formatRupiah(totalPrice)}`,
    ];

    if (buyerName.trim()) {
      lines.push(`Nama Pemesan: ${buyerName.trim()}`);
    }
    if (buyerNote.trim()) {
      lines.push(`Catatan / Alamat Pengiriman: ${buyerNote.trim()}`);
    }
    lines.push('', `Terima kasih! ${BRAND_CONFIG.hashtag}`);

    return lines.join('\n');
  }, [items, totalPrice, buyerName, buyerNote]);

  const whatsappUrl = `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(whatsappMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback sederhana jika clipboard tidak diizinkan browser
      setCopied(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1F2D22]/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex h-full w-full max-w-md flex-col bg-[#FFFDF8] shadow-2xl">
        {/* Header panel */}
        <div className="flex items-center justify-between border-b border-[#E5DCC8] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#2F6B3F]" aria-hidden="true" />
            <h2 id="cart-drawer-title" className="text-lg font-semibold text-[#1F2D22]">
              Keranjang Belanja ({totalCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup keranjang belanja"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-[#4C5B4F] transition-colors hover:bg-[#F3EDE0] hover:text-[#1F2D22]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Isi keranjang */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F3EDE0] text-[#8B6B4A]">
                <ShoppingBag className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-[#1F2D22]">
                Keranjangmu masih kosong
              </h3>
              <p className="mt-2 max-w-xs text-sm text-[#4C5B4F]">
                Yuk pilih produk pengganti plastik sekali pakai untuk menemani aktivitas harianmu.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 rounded-xl bg-[#2F6B3F] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#235230]"
              >
                Jelajahi Produk
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="flex gap-4 border-b border-[#EFE8D8] pb-4 last:border-b-0"
                >
                  <div className="h-20 w-24 shrink-0 overflow-hidden rounded-xl border border-[#E5DCC8]">
                    <ProductVisual product={product} />
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-semibold leading-snug text-[#1F2D22]">
                          {product.name}
                        </p>
                        <p className="mt-0.5 text-xs text-[#4C5B4F] tabular-nums">
                          {formatRupiah(product.price)} / pcs
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(product.id)}
                        aria-label={`Hapus ${product.name} dari keranjang`}
                        className="rounded-md p-1 text-[#8B6B4A] transition-colors hover:bg-[#F3EDE0] hover:text-[#B84A39]"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center gap-1 rounded-lg border border-[#DFD7C5] bg-[#F7F3E8] p-0.5">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, -1)}
                          aria-label={`Kurangi jumlah ${product.name}`}
                          className="flex h-7 w-7 items-center justify-center rounded-md text-[#1F2D22] hover:bg-white"
                        >
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <span className="min-w-[1.8rem] text-center text-xs font-semibold tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, 1)}
                          aria-label={`Tambah jumlah ${product.name}`}
                          className="flex h-7 w-7 items-center justify-center rounded-md text-[#1F2D22] hover:bg-white"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                      <p className="text-sm font-semibold text-[#2F6B3F] tabular-nums">
                        {formatRupiah(product.price * quantity)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}

              {/* Data opsional pemesan untuk otomatis masuk pesan WA */}
              <div className="space-y-3 rounded-xl border border-[#E5DCC8] bg-[#F7F3E8]/70 p-4">
                <p className="text-xs font-semibold text-[#1F2D22]">
                  Detail Pesanan (opsional, otomatis masuk pesan WhatsApp)
                </p>
                <div>
                  <label htmlFor="cart-buyer-name" className="sr-only">
                    Nama Pemesan
                  </label>
                  <input
                    id="cart-buyer-name"
                    type="text"
                    value={buyerName}
                    onChange={(e) => setBuyerName(e.target.value)}
                    placeholder="Nama lengkap kamu"
                    className="w-full rounded-lg border border-[#D8CEB8] bg-[#FFFDF8] px-3 py-2 text-sm text-[#1F2D22] placeholder:text-[#7B867D]"
                  />
                </div>
                <div>
                  <label htmlFor="cart-buyer-note" className="sr-only">
                    Catatan atau Kota Pengiriman
                  </label>
                  <input
                    id="cart-buyer-note"
                    type="text"
                    value={buyerNote}
                    onChange={(e) => setBuyerNote(e.target.value)}
                    placeholder="Kota pengiriman / catatan (misal: tanpa bubble wrap)"
                    className="w-full rounded-lg border border-[#D8CEB8] bg-[#FFFDF8] px-3 py-2 text-sm text-[#1F2D22] placeholder:text-[#7B867D]"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer checkout WhatsApp */}
        {items.length > 0 && (
          <div className="border-t border-[#E5DCC8] bg-[#FAF6EC] px-6 py-5">
            <div className="flex items-center justify-between text-sm text-[#4C5B4F]">
              <span>Total ({totalCount} produk)</span>
              <span className="font-display text-2xl font-bold text-[#1F2D22] tabular-nums">
                {formatRupiah(totalPrice)}
              </span>
            </div>
            <p className="mt-1 text-xs text-[#4C5B4F]">
              Kemasan pengiriman bebas plastik menggunakan kardus &amp; kertas kraft daur ulang.
            </p>

            <div className="mt-4 flex flex-col gap-2.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#C86428] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#AD521C] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Pesan via WhatsApp
              </a>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#D8CEB8] bg-[#FFFDF8] px-3 py-2 text-xs font-medium text-[#1F2D22] transition-colors hover:bg-[#F3EDE0] whitespace-nowrap"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#2F6B3F]" aria-hidden="true" />
                      Pesan Pesanan Tersalin
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#8B6B4A]" aria-hidden="true" />
                      Salin Format Pesanan
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={onClearCart}
                  className="rounded-xl border border-[#E2DAC8] px-3 py-2 text-xs font-medium text-[#6B5A47] transition-colors hover:bg-[#EFE8D8] whitespace-nowrap"
                >
                  Kosongkan
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
