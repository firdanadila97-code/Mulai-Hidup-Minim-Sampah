import { useEffect } from 'react';
import {
  BookOpen,
  Calculator,
  ChevronLeft,
  ChevronRight,
  Compass,
  HelpCircle,
  Instagram,
  Leaf,
  Mail,
  Menu,
  MessageSquareText,
  Recycle,
  ShoppingBag,
  Sprout,
  Store,
  X,
} from 'lucide-react';
import { BRAND_CONFIG } from '../data/content';

export interface SidebarLink {
  id: string;
  label: string;
  href: string;
  icon: typeof Compass;
  group: 'utama' | 'interaktif';
}

export const SIDEBAR_LINKS: SidebarLink[] = [
  { id: 'beranda', label: 'Beranda', href: '#beranda', icon: Compass, group: 'utama' },
  { id: 'kampanye', label: 'Kampanye', href: '#kampanye', icon: Sprout, group: 'utama' },
  { id: 'edukasi', label: 'Edukasi', href: '#edukasi', icon: BookOpen, group: 'utama' },
  { id: 'toko', label: 'Toko', href: '#toko', icon: Store, group: 'utama' },
  { id: 'kontak', label: 'Kontak', href: '#kontak', icon: Mail, group: 'utama' },
  { id: 'kalkulator', label: 'Kalkulator Sampah', href: '#kalkulator', icon: Calculator, group: 'interaktif' },
  { id: 'diy', label: 'Sulap Barang Bekas', href: '#diy', icon: Recycle, group: 'interaktif' },
  { id: 'kuis', label: 'Kuis Singkat', href: '#kuis', icon: HelpCircle, group: 'interaktif' },
];

interface SidebarNavProps {
  activeSection: string;
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onOpenMobile: () => void;
  onCloseMobile: () => void;
  cartCount: number;
  onOpenCart: () => void;
  chatOpen: boolean;
  onOpenChat: () => void;
}

export function SidebarNav({
  activeSection,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onOpenMobile,
  onCloseMobile,
  cartCount,
  onOpenCart,
  chatOpen,
  onOpenChat,
}: SidebarNavProps) {
  // Tutup drawer mobile saat tekan tombol Escape
  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseMobile();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen, onCloseMobile]);

  const primaryLinks = SIDEBAR_LINKS.filter((item) => item.group === 'utama');
  const interactiveLinks = SIDEBAR_LINKS.filter((item) => item.group === 'interaktif');

  const renderNavList = (isCollapsed: boolean, closeAfterClick: boolean) => (
    <div className="flex h-full flex-col justify-between overflow-y-auto px-3 py-5">
      <div>
        {/* Bagian Brand di atas Sidebar */}
        <div
          className={`flex items-center px-2 pb-5 border-b border-[#EAE3D3] ${
            isCollapsed ? 'justify-center' : 'justify-between'
          }`}
        >
          <a
            href="#beranda"
            onClick={() => closeAfterClick && onCloseMobile()}
            className="inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-[#2F6B3F] whitespace-nowrap shrink-0"
            title={BRAND_CONFIG.name}
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#2F6B3F] text-[#F7F3E8]">
              <Leaf className="h-5 w-5" aria-hidden="true" />
            </span>
            {!isCollapsed && <span>{BRAND_CONFIG.name}</span>}
          </a>

          {closeAfterClick && (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Tutup sidebar navigasi"
              className="flex h-9 w-9 items-center justify-center rounded-xl text-[#4C5B4F] transition-colors hover:bg-[#F3EDE0] hover:text-[#1F2D22]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Grup Menu Utama */}
        <nav aria-label="Menu utama" className="mt-5 space-y-1">
          {!isCollapsed && (
            <p className="px-3 pb-1.5 text-[11px] font-semibold tracking-wide text-[#8B6B4A]">
              Menu Utama
            </p>
          )}
          {primaryLinks.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => closeAfterClick && onCloseMobile()}
                title={isCollapsed ? item.label : undefined}
                aria-current={isActive ? 'location' : undefined}
                className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                  isCollapsed ? 'justify-center' : ''
                } ${
                  isActive
                    ? 'bg-[#2F6B3F] text-white shadow-xs'
                    : 'text-[#354438] hover:bg-[#EFE9DA] hover:text-[#1F2D22]'
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    isActive ? 'text-[#A8D5A2]' : 'text-[#6A7A6D] group-hover:text-[#2F6B3F]'
                  }`}
                  aria-hidden="true"
                />
                {!isCollapsed && <span className="truncate">{item.label}</span>}
              </a>
            );
          })}
        </nav>

        {/* Grup Fitur Interaktif */}
        <nav aria-label="Fitur interaktif" className="mt-6 space-y-1 border-t border-[#EAE3D3] pt-5">
          {!isCollapsed && (
            <p className="px-3 pb-1.5 text-[11px] font-semibold tracking-wide text-[#8B6B4A]">
              Interaktif
            </p>
          )}
          {interactiveLinks.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => closeAfterClick && onCloseMobile()}
                title={isCollapsed ? item.label : undefined}
                aria-current={isActive ? 'location' : undefined}
                className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                  isCollapsed ? 'justify-center' : ''
                } ${
                  isActive
                    ? 'bg-[#2F6B3F] text-white shadow-xs'
                    : 'text-[#354438] hover:bg-[#EFE9DA] hover:text-[#1F2D22]'
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    isActive ? 'text-[#A8D5A2]' : 'text-[#6A7A6D] group-hover:text-[#2F6B3F]'
                  }`}
                  aria-hidden="true"
                />
                {!isCollapsed && <span className="truncate">{item.label}</span>}
              </a>
            );
          })}

          <button
            type="button"
            onClick={() => {
              if (closeAfterClick) onCloseMobile();
              onOpenChat();
            }}
            title={isCollapsed ? 'Tanya Asisten' : undefined}
            aria-pressed={chatOpen}
            className={`group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
              isCollapsed ? 'justify-center' : ''
            } ${
              chatOpen
                ? 'bg-[#2F6B3F] text-white shadow-xs'
                : 'text-[#354438] hover:bg-[#EFE9DA] hover:text-[#1F2D22]'
            }`}
          >
            <MessageSquareText
              className={`h-4 w-4 shrink-0 ${
                chatOpen ? 'text-[#A8D5A2]' : 'text-[#C86428] group-hover:text-[#2F6B3F]'
              }`}
              aria-hidden="true"
            />
            {!isCollapsed && <span className="truncate">Tanya Asisten</span>}
          </button>
        </nav>
      </div>

      {/* Bagian Bawah Sidebar: Keranjang, CTA Belanja, & Toggle Ciutkan */}
      <div className="mt-6 space-y-2.5 border-t border-[#EAE3D3] pt-4">
        <button
          type="button"
          onClick={() => {
            if (closeAfterClick) onCloseMobile();
            onOpenCart();
          }}
          title={isCollapsed ? `Keranjang (${cartCount})` : undefined}
          className={`flex w-full items-center rounded-xl border border-[#DFD7C5] bg-[#F7F3E8] px-3 py-2.5 text-sm font-semibold text-[#2F6B3F] transition-colors hover:bg-[#EFE9DA] whitespace-nowrap ${
            isCollapsed ? 'justify-center' : 'justify-between'
          }`}
        >
          <span className="inline-flex items-center gap-2.5">
            <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
            {!isCollapsed && <span>Keranjang</span>}
          </span>
          <span className="tabular-nums text-xs font-bold text-[#1F2D22]">
            {isCollapsed ? cartCount : `${cartCount} item`}
          </span>
        </button>

        <a
          href="#toko"
          onClick={() => closeAfterClick && onCloseMobile()}
          title={isCollapsed ? 'Belanja Sekarang' : undefined}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#C86428] px-3.5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#AD521C] whitespace-nowrap"
        >
          {isCollapsed ? (
            <Store className="h-4 w-4" aria-hidden="true" />
          ) : (
            <span>Belanja Sekarang</span>
          )}
        </a>

        {/* Info singkat & tombol ciutkan khusus desktop */}
        {!closeAfterClick && (
          <div
            className={`flex items-center pt-1 ${
              isCollapsed ? 'justify-center' : 'justify-between px-1'
            }`}
          >
            {!isCollapsed && (
              <a
                href={BRAND_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-[#4C5B4F] transition-colors hover:text-[#2F6B3F]"
              >
                <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{BRAND_CONFIG.handle}</span>
              </a>
            )}
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label={isCollapsed ? 'Perluas sidebar' : 'Ciutkan sidebar'}
              title={isCollapsed ? 'Perluas sidebar' : 'Ciutkan sidebar'}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E4DCC8] bg-[#FAF6EC] text-[#4C5B4F] transition-colors hover:bg-[#EFE9DA] hover:text-[#1F2D22]"
            >
              {isCollapsed ? (
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Bilah ringkas mobile/tablet (< lg) untuk membuka sidebar drawer */}
      <div className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-[#E4DCC8] bg-[#FFFDF8]/95 px-4 backdrop-blur-md lg:hidden">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobile}
            aria-expanded={mobileOpen}
            aria-controls="mobile-sidebar"
            aria-label="Buka sidebar navigasi"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#DFD7C5] bg-[#F7F3E8] text-[#1F2D22]"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
          <a
            href="#beranda"
            className="inline-flex items-center gap-2 font-display text-lg font-bold tracking-tight text-[#2F6B3F] whitespace-nowrap"
          >
            <Leaf className="h-4 w-4 text-[#2F6B3F]" aria-hidden="true" />
            <span>{BRAND_CONFIG.name}</span>
          </a>
        </div>

        <button
          type="button"
          onClick={onOpenCart}
          aria-label={`Buka keranjang belanja, ${cartCount} produk`}
          className="inline-flex h-10 items-center gap-2 rounded-xl border border-[#DFD7C5] bg-[#F7F3E8] px-3 text-xs font-semibold text-[#2F6B3F]"
        >
          <ShoppingBag className="h-4 w-4" aria-hidden="true" />
          <span className="tabular-nums">{cartCount}</span>
        </button>
      </div>

      {/* Sidebar Tetap Desktop (lg ke atas) */}
      <aside
        aria-label="Sidebar navigasi Green Living ID"
        className={`fixed inset-y-0 left-0 z-40 hidden border-r border-[#E4DCC8] bg-[#FFFDF8] transition-[width] duration-200 lg:block ${
          collapsed ? 'w-20' : 'w-64'
        }`}
      >
        {renderNavList(collapsed, false)}
      </aside>

      {/* Sidebar Drawer Mobile/Tablet */}
      {mobileOpen && (
        <div
          id="mobile-sidebar"
          role="dialog"
          aria-modal="true"
          aria-label="Sidebar navigasi seluler"
          className="fixed inset-0 z-50 flex bg-[#1F2D22]/45 backdrop-blur-[2px] lg:hidden"
          onClick={(e) => {
            if (e.target === e.currentTarget) onCloseMobile();
          }}
        >
          <aside className="h-full w-72 max-w-[85vw] border-r border-[#E4DCC8] bg-[#FFFDF8] shadow-2xl">
            {renderNavList(false, true)}
          </aside>
        </div>
      )}
    </>
  );
}
