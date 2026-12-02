import { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Instagram,
  Leaf,
  Mail,
  MapPin,
  MessageCircle,
  Search,
  ShoppingBag,
} from 'lucide-react';
import {
  ARTICLES,
  ARTICLE_CATEGORIES,
  BRAND_CONFIG,
  CAMPAIGN_WEEKS,
  DIY_FEATURE_IMAGE,
  DIY_IDEAS,
  HERO_IMAGE,
  IMPACT_METRICS,
  PRODUCTS,
  PRODUCT_CATEGORIES,
  TESTIMONIALS,
  formatRupiah,
  type Article,
  type ArticleCategory,
  type Product,
  type ProductCategory,
} from './data/content';
import { DiyIllustration, ProductVisual, SafeImage } from './components/ProductVisuals';
import { WasteCalculator } from './components/WasteCalculator';
import { EcoQuiz } from './components/EcoQuiz';
import { CartDrawer, type CartItem } from './components/CartDrawer';
import { ArticleModal, ChallengeModal } from './components/Modals';
import { SIDEBAR_LINKS, SidebarNav } from './components/SidebarNav';
import { EcoChatbot } from './components/EcoChatbot';

export default function App() {
  // Status sidebar (ciutkan di desktop, drawer di mobile, & scroll-spy seksi aktif)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('beranda');

  useEffect(() => {
    const sectionIds = SIDEBAR_LINKS.map((link) => link.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-18% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Modal Tantangan 30 Hari & jumlah peserta dinamis
  const [challengeOpen, setChallengeOpen] = useState(false);
  const [joinedParticipants, setJoinedParticipants] = useState(0);

  // Filter & modal Edukasi
  const [selectedArticleCat, setSelectedArticleCat] = useState<ArticleCategory>('Semua');
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);

  // Toggle langkah detail pada kartu DIY (default terbuka untuk kartu pertama agar langsung informatif)
  const [expandedDiyIds, setExpandedDiyIds] = useState<Record<string, boolean>>({
    'botol-pot-tanaman': true,
    'kaleng-tempat-pensil': true,
    'kaos-tote-bag': true,
  });

  // Toko: filter kategori, pencarian, & keranjang belanja
  const [selectedProductCat, setSelectedProductCat] = useState<ProductCategory>('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  // Chatbot Asisten Green Living
  const [chatOpen, setChatOpen] = useState(false);

  // Carousel Testimoni
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  // Newsletter
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'error' | 'success'>('idle');

  const filteredArticles = useMemo(() => {
    if (selectedArticleCat === 'Semua') return ARTICLES;
    return ARTICLES.filter((article) => article.category === selectedArticleCat);
  }, [selectedArticleCat]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchCategory =
        selectedProductCat === 'Semua' || product.category === selectedProductCat;
      const matchQuery =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q);
      return matchCategory && matchQuery;
    });
  }, [selectedProductCat, searchQuery]);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const handleAddToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setRecentlyAddedId(product.id);
    setTimeout(() => {
      setRecentlyAddedId((curr) => (curr === product.id ? null : curr));
    }, 1200);
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const toggleDiyCard = (id: string) => {
    setExpandedDiyIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handlePrevTestimonial = () => {
    setTestimonialIdx((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNextTestimonial = () => {
    setTestimonialIdx((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail.trim())) {
      setNewsletterStatus('error');
      return;
    }
    setNewsletterStatus('success');
    setNewsletterEmail('');
  };

  const activeTestimonial = TESTIMONIALS[testimonialIdx];

  return (
    <div className="min-h-screen bg-[#F7F3E8] text-[#1F2D22]">
      {/* Skip link untuk aksesibilitas keyboard */}
      <a
        href="#beranda"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#2F6B3F] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Lewati ke konten utama
      </a>

      {/* 1. SIDEBAR NAVIGASI (Tetap & bisa diciutkan di desktop, drawer geser di mobile) */}
      <SidebarNav
        activeSection={activeSection}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
        mobileOpen={mobileSidebarOpen}
        onOpenMobile={() => setMobileSidebarOpen(true)}
        onCloseMobile={() => setMobileSidebarOpen(false)}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        chatOpen={chatOpen}
        onOpenChat={() => setChatOpen(true)}
      />

      <div
        className={`transition-[padding] duration-200 ${
          sidebarCollapsed ? 'lg:pl-20' : 'lg:pl-64'
        }`}
      >
        <main>
        {/* 2. HERO SECTION */}
        <section id="beranda" className="relative overflow-hidden py-12 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
              {/* Konten kiri Hero */}
              <div className="flex flex-col justify-center lg:col-span-6">
                <p className="text-sm font-medium text-[#2F6B3F]">
                  {BRAND_CONFIG.handle} · {BRAND_CONFIG.slogan}
                </p>
                <h1 className="mt-3 font-display text-[clamp(2.25rem,4.2vw,3.6rem)] font-bold leading-[1.12] tracking-tight text-[#1F2D22]">
                  Mulai Hidup Minim Sampah, Rasakan Manfaatnya Setiap Hari.
                </h1>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4C5B4F] sm:text-lg">
                  Bukan soal menjadi sempurna dalam semalam. Bersama Green Living ID, mari bangun kebiasaan zero waste yang hangat, belajar mengolah barang bekas, dan beralih ke produk lokal ramah lingkungan.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => setChallengeOpen(true)}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#C86428] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#AD521C] whitespace-nowrap"
                  >
                    Ikuti Tantangan
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <a
                    href="#toko"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#2F6B3F] bg-transparent px-6 py-3.5 text-sm font-semibold text-[#2F6B3F] transition-colors hover:bg-[#2F6B3F] hover:text-white whitespace-nowrap"
                  >
                    Lihat Produk
                  </a>
                </div>
              </div>

              {/* Visual kanan Hero (items-stretch proporsional) */}
              <div className="lg:col-span-6">
                <div className="h-full overflow-hidden rounded-3xl border border-[#DFD7C5] bg-[#EFE9DA] shadow-[0_14px_40px_rgba(47,107,63,0.08)]">
                  <SafeImage
                    src={HERO_IMAGE.src}
                    alt={HERO_IMAGE.alt}
                    fallbackTitle="Gaya Hidup Minim Sampah Green Living ID"
                    className="aspect-[16/10] h-full w-full object-cover lg:aspect-auto"
                  />
                </div>
              </div>
            </div>

            {/* Strip Angka Dampak (penuh lebar di bawah split hero) */}
            <div className="mt-12 grid gap-6 border-t border-[#DFD7C5] pt-8 sm:grid-cols-3">
              {IMPACT_METRICS.map((metric, idx) => {
                const displayValue =
                  idx === 1 && joinedParticipants > 0
                    ? `${500 + joinedParticipants}+`
                    : metric.value;
                return (
                  <div key={metric.label} className="space-y-1">
                    <p className="font-display text-3xl font-bold text-[#2F6B3F] tabular-nums sm:text-4xl">
                      {displayValue}
                    </p>
                    <p className="text-sm font-semibold text-[#1F2D22]">{metric.label}</p>
                    <p className="text-xs leading-relaxed text-[#4C5B4F]">{metric.detail}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. KAMPANYE "TANTANGAN 30 HARI MINIM SAMPAH" */}
        <section id="kampanye" className="border-t border-[#E6DEC9] bg-[#EFE9DA]/65 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35 }}
              className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
            >
              <div className="max-w-2xl">
                <p className="text-sm font-semibold text-[#2F6B3F]">
                  Kampanye Komunitas · 4 Pekan Bertahap
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold text-[#1F2D22] sm:text-4xl">
                  Tantangan 30 Hari Minim Sampah
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#4C5B4F]">
                  Perubahan besar lahir dari kebiasaan kecil yang diulang dengan tenang. Ikuti empat langkah mingguan ini bersama ratusan peserta lain dari seluruh Indonesia—gratis dan ramah pemula.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setChallengeOpen(true)}
                className="inline-flex items-center justify-center gap-2 self-start rounded-xl bg-[#C86428] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#AD521C] whitespace-nowrap shrink-0 md:self-auto"
              >
                Ikut Tantangan
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </motion.div>

            {/* 4 Langkah Mingguan */}
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {CAMPAIGN_WEEKS.map((step, index) => (
                <motion.article
                  key={step.week}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="flex flex-col justify-between rounded-2xl border border-[#DFD7C5] bg-[#FFFDF8] p-6 transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-semibold text-[#8B6B4A]">
                      <span>{step.week}</span>
                      <span className="font-display text-lg text-[#2F6B3F] tabular-nums">
                        {step.number}.
                      </span>
                    </div>
                    <h3 className="mt-3 text-xl font-bold text-[#1F2D22]">{step.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#4C5B4F]">
                      {step.description}
                    </p>
                  </div>
                  <p className="mt-5 border-t border-[#EFE8D8] pt-3.5 text-xs font-medium text-[#2F6B3F]">
                    Fokus: {step.focusAction}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. KALKULATOR SAMPAH HARIAN */}
        <section id="kalkulator" className="py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mb-10 max-w-2xl">
              <p className="text-sm font-semibold text-[#2F6B3F]">
                Simulasi Interaktif · Cek Jejak Plastikmu
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#1F2D22] sm:text-4xl">
                Kalkulator Sampah Harian
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#4C5B4F]">
                Pernah penasaran berapa banyak sampah plastik yang tanpa sadar kita kumpulkan setiap bulan? Masukkan kebiasaan mingguanmu untuk melihat estimasi dan cara termudah memangkasnya.
              </p>
            </div>

            <WasteCalculator />
          </div>
        </section>

        {/* 5. EDUKASI SUSTAINABILITY */}
        <section id="edukasi" className="border-t border-[#E6DEC9] bg-[#EFE9DA]/55 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold text-[#2F6B3F]">
                  Pustaka Keberlanjutan · Bacaan Ringan &amp; Praktis
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold text-[#1F2D22] sm:text-4xl">
                  Edukasi Keberlanjutan
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#4C5B4F]">
                  Pilih topik yang paling dekat dengan keseharianmu. Setiap panduan diringkas padat agar langsung bisa dipraktikkan di rumah maupun di kos.
                </p>
              </div>

              {/* Filter kategori edukasi (button segmented control) */}
              <div
                role="tablist"
                aria-label="Filter kategori artikel edukasi"
                className="flex flex-wrap gap-1.5 rounded-xl bg-[#E6DEC9]/80 p-1.5"
              >
                {ARTICLE_CATEGORIES.map((category) => {
                  const isActive = selectedArticleCat === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedArticleCat(category)}
                      className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'bg-[#2F6B3F] text-white shadow-xs'
                          : 'text-[#3C4B3F] hover:bg-[#FFFDF8]/70 hover:text-[#1F2D22]'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Grid kartu artikel (minimal 6) */}
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredArticles.map((article, idx) => (
                <article
                  key={article.id}
                  className="group flex flex-col justify-between rounded-2xl border border-[#DFD7C5] bg-[#FFFDF8] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2F6B3F]/40 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-[#4C5B4F]">
                      <span className="font-semibold text-[#2F6B3F]">{article.category}</span>
                      <span className="tabular-nums">
                        {article.readTime} · {article.date}
                      </span>
                    </div>
                    <h3 className="mt-3 text-xl font-bold leading-snug text-[#1F2D22] group-hover:text-[#2F6B3F] transition-colors">
                      {article.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#4C5B4F]">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#EFE8D8] pt-4">
                    <span className="text-xs font-medium text-[#8B6B4A] tabular-nums">
                      Panduan 0{idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveArticle(article)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2F6B3F] transition-colors hover:text-[#C86428] whitespace-nowrap"
                    >
                      <BookOpen className="h-4 w-4" aria-hidden="true" />
                      Baca Ringkasan
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. IDE PEMANFAATAN BARANG BEKAS — GALERI "SULAP BARANG BEKAS" */}
        <section id="diy" className="py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            {/* Editorial intro dengan foto workshop upcycling */}
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <p className="text-sm font-semibold text-[#8B6B4A]">
                  Reuse &amp; Upcycling · Galeri Kreatif Rumah
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold text-[#1F2D22] sm:text-4xl">
                  Sulap Barang Bekas Jadi Lebih Bernilai
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#4C5B4F]">
                  Sebelum membuang botol plastik, kaleng susu, kaos lama, atau toples selai, beri mereka kehidupan kedua. Enam ide DIY pilihan ini mudah dibuat di akhir pekan tanpa perlu alat mahal.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#2F6B3F]">
                  <span>6 Ide Pilihan</span>
                  <span aria-hidden="true">·</span>
                  <span>Alat Sederhana di Rumah</span>
                  <span aria-hidden="true">·</span>
                  <span>Ramah Keluarga &amp; Pemula</span>
                </div>
              </div>
              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-2xl border border-[#DFD7C5] bg-[#EFE9DA]">
                  <SafeImage
                    src={DIY_FEATURE_IMAGE.src}
                    alt={DIY_FEATURE_IMAGE.alt}
                    fallbackTitle="Galeri Sulap Barang Bekas Green Living ID"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* 6 Kartu Ide DIY */}
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {DIY_IDEAS.map((idea) => {
                const isExpanded = Boolean(expandedDiyIds[idea.id]);
                return (
                  <article
                    key={idea.id}
                    className="flex flex-col rounded-2xl border border-[#DFD7C5] bg-[#FFFDF8] p-5 transition-shadow hover:shadow-md"
                  >
                    <DiyIllustration
                      type={idea.illustration}
                      label={`Ilustrasi ide DIY ${idea.title}`}
                    />

                    <div className="mt-4 flex items-center gap-2 text-xs text-[#4C5B4F]">
                      <span className="font-semibold text-[#2F6B3F]">
                        Tingkat: {idea.difficulty}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{idea.duration}</span>
                    </div>

                    <h3 className="mt-2 text-lg font-bold leading-snug text-[#1F2D22]">
                      {idea.title}
                    </h3>

                    <div className="mt-3 text-xs leading-relaxed text-[#4C5B4F]">
                      <span className="font-semibold text-[#8B6B4A]">Bahan utama: </span>
                      {idea.materials.join(', ')}.
                    </div>

                    <div className="mt-4 border-t border-[#EFE8D8] pt-3">
                      <button
                        type="button"
                        onClick={() => toggleDiyCard(idea.id)}
                        aria-expanded={isExpanded}
                        className="flex w-full items-center justify-between text-left text-xs font-semibold text-[#2F6B3F] hover:text-[#C86428]"
                      >
                        <span>{isExpanded ? 'Sembunyikan langkah singkat' : 'Lihat 3 langkah singkat'}</span>
                        {isExpanded ? (
                          <ChevronUp className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>

                      {isExpanded && (
                        <ol className="mt-3 space-y-2 text-xs leading-relaxed text-[#354438]">
                          {idea.steps.map((step, sIdx) => (
                            <li key={step} className="flex gap-2">
                              <span className="font-semibold text-[#8B6B4A] tabular-nums">
                                {sIdx + 1}.
                              </span>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ol>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 7. KUIS SINGKAT */}
        <section id="kuis" className="border-t border-[#E6DEC9] bg-[#EFE9DA]/65 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto mb-10 max-w-2xl text-center">
              <p className="text-sm font-semibold text-[#2F6B3F]">
                Uji Wawasan · 5 Pertanyaan Cepat
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#1F2D22] sm:text-4xl">
                Seberapa Kenal Kamu dengan Gaya Hidup Minim Sampah?
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#4C5B4F]">
                Jawab lima pertanyaan singkat berikut untuk menguji pemahamanmu seputar pilah sampah, 5R, dan kebiasaan harian berkelanjutan.
              </p>
            </div>

            <EcoQuiz />
          </div>
        </section>

        {/* 8. TOKO PRODUK RAMAH LINGKUNGAN */}
        <section id="toko" className="py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold text-[#2F6B3F]">
                  Toko Green Living ID · Pengiriman Bebas Plastik
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold text-[#1F2D22] sm:text-4xl">
                  Produk Ramah Lingkungan Pilihan
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#4C5B4F]">
                  Perlengkapan harian tahan lama karya pengrajin lokal untuk membantumu mengganti barang sekali pakai—praktis, estetik, dan siap dipesan langsung via WhatsApp.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setCartOpen(true)}
                className="inline-flex items-center justify-center gap-2.5 self-start rounded-xl border border-[#2F6B3F] bg-[#FFFDF8] px-5 py-3 text-sm font-semibold text-[#2F6B3F] transition-colors hover:bg-[#2F6B3F] hover:text-white whitespace-nowrap shrink-0 md:self-auto"
              >
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                <span>Keranjang Belanja</span>
                <span className="tabular-nums">({cartCount})</span>
              </button>
            </div>

            {/* Bilah filter kategori & pencarian produk */}
            <div className="mt-8 flex flex-col gap-4 border-y border-[#E4DCC8] py-4 lg:flex-row lg:items-center lg:justify-between">
              <div
                role="tablist"
                aria-label="Filter kategori produk"
                className="flex flex-wrap gap-1.5"
              >
                {PRODUCT_CATEGORIES.map((category) => {
                  const isActive = selectedProductCat === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedProductCat(category)}
                      className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'bg-[#2F6B3F] text-white'
                          : 'bg-[#EFE9DA] text-[#3D4D40] hover:bg-[#E5DCC8] hover:text-[#1F2D22]'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full lg:w-72">
                <label htmlFor="product-search" className="sr-only">
                  Cari produk ramah lingkungan
                </label>
                <Search
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8B6B4A]"
                  aria-hidden="true"
                />
                <input
                  id="product-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari tumbler, sabun, pot..."
                  className="w-full rounded-xl border border-[#D8CEB8] bg-[#FFFDF8] py-2.5 pr-4 pl-10 text-sm text-[#1F2D22] placeholder:text-[#7B867D] focus:border-[#2F6B3F]"
                />
              </div>
            </div>

            {/* Grid produk (8 produk, rasio seragam 4:3) */}
            {filteredProducts.length === 0 ? (
              <div className="mt-10 rounded-2xl border border-[#DFD7C5] bg-[#FFFDF8] p-10 text-center">
                <p className="text-base font-semibold text-[#1F2D22]">
                  Produk yang kamu cari belum ditemukan.
                </p>
                <p className="mt-1 text-sm text-[#4C5B4F]">
                  Coba kata kunci lain atau tampilkan semua kategori produk.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedProductCat('Semua');
                    setSearchQuery('');
                  }}
                  className="mt-4 rounded-xl bg-[#2F6B3F] px-4 py-2 text-xs font-semibold text-white hover:bg-[#235230]"
                >
                  Tampilkan Semua Produk
                </button>
              </div>
            ) : (
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {filteredProducts.map((product) => {
                  const isJustAdded = recentlyAddedId === product.id;
                  return (
                    <article
                      key={product.id}
                      className="group flex flex-col overflow-hidden rounded-2xl border border-[#DFD7C5] bg-[#FFFDF8] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden bg-[#F2ECE0]">
                        <ProductVisual product={product} />
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-5">
                        <div>
                          {/* Label "Ramah Lingkungan" & kategori sebagai metadata bersih tanpa pill */}
                          <div className="flex items-center gap-1.5 text-xs font-medium text-[#2F6B3F]">
                            <Leaf className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{product.ecoLabel}</span>
                            <span aria-hidden="true" className="text-[#8B6B4A]">·</span>
                            <span className="truncate text-[#8B6B4A]">{product.category}</span>
                          </div>

                          <h3 className="mt-2 font-sans text-base font-bold leading-snug text-[#1F2D22]">
                            {product.name}
                          </h3>
                          <p className="mt-1.5 text-xs leading-relaxed text-[#4C5B4F]">
                            {product.description}
                          </p>
                        </div>

                        <div className="mt-5 border-t border-[#EFE8D8] pt-4">
                          <div className="flex items-baseline justify-between gap-2">
                            <p className="text-lg font-bold text-[#1F2D22] tabular-nums">
                              {formatRupiah(product.price)}
                            </p>
                            <span className="text-[11px] text-[#4C5B4F]">
                              {product.impactNote}
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => handleAddToCart(product)}
                            className={`mt-3.5 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                              isJustAdded
                                ? 'bg-[#2F6B3F] text-white'
                                : 'bg-[#C86428] text-white hover:bg-[#AD521C]'
                            }`}
                          >
                            {isJustAdded ? (
                              <>
                                <Check className="h-4 w-4" aria-hidden="true" />
                                Ditambahkan ke Keranjang
                              </>
                            ) : (
                              <>
                                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                                Tambah ke Keranjang
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* 9. TESTIMONI (CAROUSEL 3 PESERTA/PEMBELI) */}
        <section id="testimoni" className="border-t border-[#E6DEC9] bg-[#EFE9DA]/65 py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <div className="text-center">
              <p className="text-sm font-semibold text-[#2F6B3F]">
                Cerita Sahabat Hijau · Peserta &amp; Pembeli
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#1F2D22] sm:text-4xl">
                Langkah Kecil yang Terasa Nyata
              </h2>
            </div>

            <div
              aria-roledescription="carousel"
              aria-label="Testimoni peserta dan pembeli Green Living ID"
              className="mt-10 rounded-3xl border border-[#DFD7C5] bg-[#FFFDF8] p-7 sm:p-10"
            >
              <div className="flex items-center justify-between text-xs font-medium text-[#8B6B4A]">
                <span>{activeTestimonial.outcome}</span>
                <span className="tabular-nums">
                  {testimonialIdx + 1} / {TESTIMONIALS.length}
                </span>
              </div>

              <blockquote className="mt-5 font-display text-xl leading-relaxed text-[#1F2D22] sm:text-2xl">
                “{activeTestimonial.quote}”
              </blockquote>

              <div className="mt-8 flex flex-col justify-between gap-5 border-t border-[#EFE8D8] pt-6 sm:flex-row sm:items-center">
                <div>
                  <p className="text-base font-bold text-[#1F2D22]">{activeTestimonial.name}</p>
                  <p className="text-xs text-[#4C5B4F]">
                    {activeTestimonial.role} · {activeTestimonial.location}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrevTestimonial}
                    aria-label="Testimoni sebelumnya"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D8CEB8] bg-[#FAF6EC] text-[#1F2D22] transition-colors hover:bg-[#2F6B3F] hover:text-white"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <div className="flex items-center gap-1.5 px-2">
                    {TESTIMONIALS.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setTestimonialIdx(idx)}
                        aria-label={`Tampilkan testimoni dari ${item.name}`}
                        aria-current={idx === testimonialIdx ? 'true' : undefined}
                        className={`h-2 rounded-full transition-all ${
                          idx === testimonialIdx
                            ? 'w-7 bg-[#2F6B3F]'
                            : 'w-2 bg-[#D3C9B4] hover:bg-[#8B6B4A]'
                        }`}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={handleNextTestimonial}
                    aria-label="Testimoni berikutnya"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D8CEB8] bg-[#FAF6EC] text-[#1F2D22] transition-colors hover:bg-[#2F6B3F] hover:text-white"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 10. NEWSLETTER */}
        <section id="newsletter" className="py-16 sm:py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="rounded-3xl bg-[#2F6B3F] px-6 py-10 text-[#F7F3E8] sm:px-12 sm:py-14">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <p className="text-xs font-semibold text-[#A8D5A2]">
                    Buletin Mingguan Green Living ID
                  </p>
                  <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
                    Kirim Tips Minim Sampah Langsung ke Kotak Masukmu
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#E2EFE0] sm:text-base">
                    Satu email hangat setiap Minggu pagi berisi ide DIY baru, jadwal bank sampah komunitas, dan promo produk lokal ramah lingkungan. Tanpa spam, bisa berhenti kapan saja.
                  </p>
                </div>

                <div className="lg:col-span-5">
                  {newsletterStatus === 'success' ? (
                    <div className="rounded-2xl bg-white/10 p-5 text-sm text-white">
                      <p className="font-semibold text-[#A8D5A2]">Terima kasih sudah bergabung!</p>
                      <p className="mt-1 text-[#E8F2E6]">
                        Edisi perdana buletin {BRAND_CONFIG.name} siap menemani akhir pekanmu berikutnya.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleNewsletterSubmit} className="space-y-3" noValidate>
                      <label htmlFor="newsletter-email" className="sr-only">
                        Alamat email untuk berlangganan buletin
                      </label>
                      <input
                        id="newsletter-email"
                        type="email"
                        required
                        value={newsletterEmail}
                        onChange={(e) => {
                          setNewsletterEmail(e.target.value);
                          if (newsletterStatus === 'error') setNewsletterStatus('idle');
                        }}
                        placeholder="Masukkan alamat emailmu..."
                        className="w-full rounded-xl border border-white/20 bg-[#FFFDF8] px-4 py-3 text-sm text-[#1F2D22] placeholder:text-[#6E7A70]"
                      />
                      <button
                        type="submit"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#C86428] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#AD521C] whitespace-nowrap"
                      >
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        Langganan Gratis
                      </button>
                      {newsletterStatus === 'error' && (
                        <p role="alert" className="text-xs text-[#FFD4BA]">
                          Mohon masukkan alamat email yang valid (contoh: kamu@email.com).
                        </p>
                      )}
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 11. FOOTER */}
      <footer id="kontak" className="border-t border-[#DFD7C5] bg-[#1F2D22] text-[#E6ECE4]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="grid gap-10 md:grid-cols-12">
            {/* Tentang singkat */}
            <div className="md:col-span-5">
              <a
                href="#beranda"
                className="inline-flex items-center gap-2 font-display text-xl font-bold text-white"
              >
                <Leaf className="h-5 w-5 text-[#A8D5A2]" aria-hidden="true" />
                <span>{BRAND_CONFIG.name}</span>
              </a>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#C8D4C9]">
                Gerakan gaya hidup minim sampah, edukasi keberlanjutan, dan kurasi produk ramah lingkungan untuk rumah tangga Indonesia. {BRAND_CONFIG.slogan}.
              </p>
              <p className="mt-4 text-sm font-semibold text-[#A8D5A2]">
                {BRAND_CONFIG.hashtag}
              </p>
            </div>

            {/* Tautan cepat */}
            <div className="md:col-span-3">
              <h3 className="font-sans text-sm font-semibold text-white">Tautan Cepat</h3>
              <ul className="mt-3 space-y-2.5 text-sm text-[#C8D4C9]">
                <li>
                  <a href="#beranda" className="transition-colors hover:text-[#A8D5A2]">
                    Beranda
                  </a>
                </li>
                <li>
                  <a href="#kampanye" className="transition-colors hover:text-[#A8D5A2]">
                    Tantangan 30 Hari
                  </a>
                </li>
                <li>
                  <a href="#kalkulator" className="transition-colors hover:text-[#A8D5A2]">
                    Kalkulator Sampah
                  </a>
                </li>
                <li>
                  <a href="#edukasi" className="transition-colors hover:text-[#A8D5A2]">
                    Edukasi &amp; Sulap Barang Bekas
                  </a>
                </li>
                <li>
                  <a href="#toko" className="transition-colors hover:text-[#A8D5A2]">
                    Toko Ramah Lingkungan
                  </a>
                </li>
              </ul>
            </div>

            {/* Kontak & Media Sosial */}
            <div className="md:col-span-4">
              <h3 className="font-sans text-sm font-semibold text-white">Hubungi Kami</h3>
              <ul className="mt-3 space-y-2.5 text-sm text-[#C8D4C9]">
                <li className="flex items-center gap-2.5">
                  <Instagram className="h-4 w-4 shrink-0 text-[#A8D5A2]" aria-hidden="true" />
                  <a
                    href={BRAND_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[#A8D5A2]"
                  >
                    Instagram {BRAND_CONFIG.handle}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#A8D5A2]" aria-hidden="true" />
                  <a
                    href={`mailto:${BRAND_CONFIG.email}`}
                    className="transition-colors hover:text-[#A8D5A2]"
                  >
                    {BRAND_CONFIG.email}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#A8D5A2]" aria-hidden="true" />
                  <a
                    href={`https://wa.me/${BRAND_CONFIG.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[#A8D5A2]"
                  >
                    WhatsApp Admin Komunitas
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 shrink-0 text-[#A8D5A2]" aria-hidden="true" />
                  <span>{BRAND_CONFIG.location}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#A5B4A7] sm:flex-row">
            <p>© {new Date().getFullYear()} {BRAND_CONFIG.name} ({BRAND_CONFIG.handle}). Semua hak dilindungi.</p>
            <p>Dibuat dengan semangat bumi yang lebih lestari.</p>
          </div>
        </div>
      </footer>
      </div>

      {/* Tombol keranjang mengambang ringkas (hanya muncul saat ada item di keranjang) */}
      {cartCount > 0 && !cartOpen && !chatOpen && (
        <button
          type="button"
          onClick={() => setCartOpen(true)}
          aria-label={`Buka keranjang belanja, ${cartCount} produk`}
          className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#2F6B3F] px-4 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-105 hover:bg-[#235230]"
        >
          <ShoppingBag className="h-4 w-4" aria-hidden="true" />
          <span className="tabular-nums">Keranjang ({cartCount})</span>
        </button>
      )}

      {/* Chatbot Asisten Green Living ID */}
      <EcoChatbot
        isOpen={chatOpen}
        onOpen={() => setChatOpen(true)}
        onClose={() => setChatOpen(false)}
        hasFloatingCart={cartCount > 0 && !cartOpen}
      />

      {/* Slide Panel Keranjang Belanja */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
      />

      {/* Modal Pendaftaran Tantangan 30 Hari */}
      <ChallengeModal
        isOpen={challengeOpen}
        onClose={() => setChallengeOpen(false)}
        onSuccess={() => setJoinedParticipants((prev) => prev + 1)}
      />

      {/* Modal Ringkasan Artikel Edukasi */}
      <ArticleModal article={activeArticle} onClose={() => setActiveArticle(null)} />
    </div>
  );
}
