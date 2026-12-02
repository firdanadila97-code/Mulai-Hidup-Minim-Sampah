/**
 * Pusat data konten Green Living ID (@greenliving.id).
 * Seluruh data kampanye, artikel edukasi, ide DIY, kuis, produk, dan testimoni
 * disimpan di sini agar mudah diedit dan diperbarui kapan saja.
 */

export const BRAND_CONFIG = {
  name: 'Green Living ID',
  handle: '@greenliving.id',
  slogan: 'Minim Sampah, Maksimal Manfaat',
  hashtag: '#MinimSampahMaksimalManfaat',
  whatsappNumber: '6281234567890', // Ganti dengan nomor WhatsApp resmi (format 62...)
  email: 'halo@greenliving.id',
  instagramUrl: 'https://instagram.com/greenliving.id',
  location: 'Jakarta & Komunitas Seluruh Indonesia',
};

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_green_living_1796188927779.jpg',
  alt: 'Meja dapur kayu hangat yang diterangi cahaya pagi dengan tumbler stainless hijau, kantong belanja kain berisi rempah segar, toples kaca bahan pangan, dan tanaman monstera',
};

export const DIY_FEATURE_IMAGE = {
  src: '/src/assets/images/diy_upcycle_workshop_1796188929983.jpg',
  alt: 'Meja kerajinan kayu menampilkan hasil sulap barang bekas seperti lampu hias dari toples kaca, tempat pensil dari kaleng berbalut tali rami, pot tanaman mint dari botol daur ulang, dan pouch denim jahit tangan',
};

export interface ImpactMetric {
  value: string;
  label: string;
  detail: string;
}

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    value: '1.200+ kg',
    label: 'Sampah terselamatkan',
    detail: 'Akumulasi plastik & organik terkelola sejak 2024',
  },
  {
    value: '500+',
    label: 'Peserta tantangan',
    detail: 'Alumni aktif Tantangan 30 Hari di 28 kota',
  },
  {
    value: '40+',
    label: 'Produk lokal hijau',
    detail: 'Kurasi pengrajin Nusantara bebas plastik sekali pakai',
  },
];

export interface CampaignStep {
  number: string;
  week: string;
  title: string;
  description: string;
  focusAction: string;
}

export const CAMPAIGN_WEEKS: CampaignStep[] = [
  {
    number: '01',
    week: 'Minggu 1',
    title: 'Kenali Sampahmu',
    description:
      'Catat semua sampah yang keluar dari rumah selama 7 hari pertama. Kamu akan kaget melihat jenis kemasan apa yang paling sering menumpuk.',
    focusAction: 'Audit tempat sampah dapur & kamar mandi',
  },
  {
    number: '02',
    week: 'Minggu 2',
    title: 'Kurangi Plastik Sekali Pakai',
    description:
      'Mulai dari yang paling mudah: simpan tas lipat di motor atau tas kerja, bawa tumbler minum, dan tolak sedotan plastik saat jajan.',
    focusAction: 'Siapkan kit "BYO" (Bring Your Own) harian',
  },
  {
    number: '03',
    week: 'Minggu 3',
    title: 'Pilah dan Olah',
    description:
      'Pisahkan sisa makanan organik, kemasan bersih siap setor ke bank sampah, serta residu. Coba lubang biopori atau komposter ember di rumah.',
    focusAction: 'Buat 3 wadah pilah sederhana di rumah',
  },
  {
    number: '04',
    week: 'Minggu 4',
    title: 'Jadikan Kebiasaan',
    description:
      'Rayakan progres kecilmu, perbaiki yang masih terasa berat, dan ajak satu anggota keluarga atau teman kantor untuk ikut memulai.',
    focusAction: 'Evaluasi bulanan & bagikan ceritamu',
  },
];

export type ArticleCategory =
  | 'Semua'
  | 'Dasar Zero Waste'
  | 'Pilah Sampah'
  | 'Kompos'
  | 'Gaya Hidup Hijau';

export interface Article {
  id: string;
  title: string;
  category: Exclude<ArticleCategory, 'Semua'>;
  readTime: string;
  date: string;
  excerpt: string;
  summary: string[];
  keyTakeaways: string[];
  firstStep: string;
  motif: 'leaf' | 'sort' | 'compost' | 'lifestyle' | 'water' | 'market';
}

export const ARTICLE_CATEGORIES: ArticleCategory[] = [
  'Semua',
  'Dasar Zero Waste',
  'Pilah Sampah',
  'Kompos',
  'Gaya Hidup Hijau',
];

export const ARTICLES: Article[] = [
  {
    id: 'mulai-5r-tanpa-stres',
    title: 'Memahami Prinsip 5R Zero Waste Tanpa Harus Sempurna',
    category: 'Dasar Zero Waste',
    readTime: '4 menit baca',
    date: 'Nov 2026',
    excerpt:
      'Zero waste bukan soal memasukkan sampah setahun ke dalam satu toples kaca, melainkan mengurangi kebocoran sampah dari kebiasaan harian.',
    summary: [
      'Banyak pemula merasa minder sebelum memulai karena mengira gaya hidup minim sampah harus serba estetis dan mahal. Padahal, prinsip 5R (Refuse, Reduce, Reuse, Recycle, Rot) dirancang berurutan dari langkah paling hemat biaya.',
      'Langkah pertama adalah Refuse (menolak) barang gratis yang tidak perlu seperti sendok plastik pesan-antar atau brosur. Setelah itu, Reduce (mengurangi) dengan membeli sesuai kebutuhan, bukan keinginan sesaat.',
      'Daur ulang (Recycle) justru berada di urutan keempat karena energi untuk mengolah ulang plastik tetap besar. Fokuslah memaksimalkan barang yang sudah kamu miliki di rumah hari ini.',
    ],
    keyTakeaways: [
      'Gunakan barang yang sudah ada sampai habis masa pakainya sebelum membeli versi "eco-friendly".',
      'Menolak 1 kantong plastik per hari menyelamatkan 365 kantong dalam setahun.',
      'Konsistensi kecil jauh lebih berdampak dibanding semangat besar yang hanya bertahan seminggu.',
    ],
    firstStep: 'Tulis catatan "Tanpa sendok & sedotan plastik" di kolom catatan aplikasi pesan makanmu hari ini.',
    motif: 'leaf',
  },
  {
    id: 'panduan-pilah-sampah-rumah',
    title: 'Cara Praktis Memilah Sampah di Rumah Kos dan Keluarga',
    category: 'Pilah Sampah',
    readTime: '5 menit baca',
    date: 'Nov 2026',
    excerpt:
      'Tidak perlu 7 tempat sampah warna-warni. Cukup 3 kategori dasar agar sampahmu punya peluang besar terserap bank sampah lokal.',
    summary: [
      'Alasan utama sampah rumah tangga berakhir di TPA adalah tercampurnya sisa makanan basah dengan kertas atau plastik kering. Begitu plastik atau kardus terkena kuah makanan, nilai daur ulangnya turun drastis.',
      'Mulailah dengan membagi menjadi tiga alur: Organik (sisa sayur, kulit buah, ampas kopi), Anorganik Bersih (botol PET, kardus, kaleng, kaca yang sudah dibilas dan dikeringkan), serta Residu (tisu bekas, popok, kemasan multilayer kotor).',
      'Untuk anak kos, cukup gunakan satu kardus bekas di sudut kamar untuk menampung anorganik kering, lalu setor dua minggu sekali ke bank sampah atau dropbox terdekat.',
    ],
    keyTakeaways: [
      'Bilas cepat dan tiriskan wadah bekas sebelum masuk kotak anorganik agar tidak mengundang semut atau bau.',
      'Remas botol plastik dan lipat kardus supaya hemat ruang penyimpanan.',
      'Kenali jenis kode plastik #1 (PET) dan #2 (HDPE) yang paling mudah diterima pengepul lokal.',
    ],
    firstStep: 'Siapkan satu kardus kosong khusus kertas dan botol bersih di sebelah meja kerjamu.',
    motif: 'sort',
  },
  {
    id: 'kompos-ember-tanpa-bau',
    title: 'Mengompos di Lahan Sempit: Metode Ember Tumpuk Anti Bau',
    category: 'Kompos',
    readTime: '6 menit baca',
    date: 'Okt 2026',
    excerpt:
      'Hampir 50% sampah rumah tangga Indonesia adalah sisa organik. Ubah kulit buah dan potongan sayur menjadi pupuk cair subur di balkon.',
    summary: [
      'Saat sampah organik ditimbun tertutup di TPA tanpa oksigen, ia menghasilkan gas metana yang memicu pemanasan global jauh lebih kuat daripada karbon dioksida. Mengompos di rumah memutus rantai masalah ini langsung dari dapur.',
      'Kunci kompos tanpa bau adalah keseimbangan unsur Hijau (sisa sayur, buah, ampas teh yang kaya nitrogen) dan unsur Cokelat (daun kering, serbuk kayu, atau sobekan kardus polos yang kaya karbon) dengan perbandingan sekitar 1:2.',
      'Dengan dua ember cat bekas berukuran 20 kg yang dilubangi dasarnya, kamu bisa memanen pupuk organik cair (POC) dalam 2–3 minggu dan kompos padat dalam 6–8 minggu.',
    ],
    keyTakeaways: [
      'Cacah kecil sisa sayur dan kulit buah agar proses penguraian dua kali lebih cepat.',
      'Hindari memasukkan daging, tulang besar, atau minyak goreng pada tahap awal mengompos.',
      'Jika mulai berbau asam, tambahkan daun kering atau sobekan kertas cokelat lalu aduk perlahan.',
    ],
    firstStep: 'Kumpulkan ampas kopi dan kulit pisang hari ini untuk ditaburkan di pot tanaman hiasmu.',
    motif: 'compost',
  },
  {
    id: 'belanja-pasar-minim-kresek',
    title: 'Strategi Belanja ke Pasar Tradisional Tanpa Membawa Pulang Kresek',
    category: 'Gaya Hidup Hijau',
    readTime: '4 menit baca',
    date: 'Okt 2026',
    excerpt:
      'Belanja di pasar lokal lebih segar dan hemat—dan dengan sedikit persiapan wadah, kamu bisa pulang tanpa satu pun kantong kresek.',
    summary: [
      'Belanja mingguan sering kali menjadi penyumbang 10 sampai 15 kantong kresek tipis yang langsung dibuang begitu sampai rumah. Padahal pedagang pasar tradisional umumnya sangat ramah ketika kita membawa wadah sendiri.',
      'Bawalah tas belanja kanvas utama, 3–4 kantong kain jaring (mesh bag) untuk sayur dan buah kering, serta 2 kotak makan kedap untuk tahu, tempe, atau lauk basah.',
      'Sampaikan dengan senyum sejak awal memesan: "Bu, langsung masukkan ke kotak ini ya, nggak usah pakai plastik." Biasanya justru memicu obrolan hangat dengan pedagang!',
    ],
    keyTakeaways: [
      'Simpan selalu 1 tas kain lipat di bagasi motor, jok mobil, atau saku ransel.',
      'Pilih bahan pangan lokal musiman untuk mengurangi jejak karbon transportasi.',
      'Buat daftar belanja sebelum berangkat agar tidak ada makanan yang terbuang basi (food waste).',
    ],
    firstStep: 'Gantung tas belanja kain di dekat gagang pintu keluar rumah agar tidak pernah terlupa.',
    motif: 'market',
  },
  {
    id: 'eco-enzyme-kulit-buah',
    title: 'Mengenal Eco-Enzyme: Cairan Serbaguna dari Kulit Buah Dapur',
    category: 'Kompos',
    readTime: '5 menit baca',
    date: 'Sep 2026',
    excerpt:
      'Jangan buru-buru buang kulit jeruk, nanas, atau apel. Fermentasikan dengan gula merah dan air menjadi pembersih lantai alami.',
    summary: [
      'Eco-enzyme adalah larutan hasil fermentasi bahan organik segar, gula merah/molase, dan air dengan rasio klasik 3 : 1 : 10 selama tiga bulan di wadah plastik bertutup rapat.',
      'Cairan beraroma segar asam ini mengandung enzim alami yang ampuh membersihkan minyak di kompor, mengepel lantai tanpa bahan kimia keras, hingga membantu menjernihkan saluran air rumah tangga.',
      'Sisa ampas kulit buah setelah panen pun tidak terbuang—kamu bisa mengeringkannya untuk pengharum lemari atau memasukkannya kembali ke dalam ember kompos.',
    ],
    keyTakeaways: [
      'Gunakan wadah plastik bermulut lebar (bukan kaca) agar aman saat gas fermentasi keluar.',
      'Buka tutup wadah sebentar setiap hari pada minggu pertama untuk melepaskan gas.',
      'Gunakan kulit buah segar yang belum busuk atau berjamur untuk aroma paling harum.',
    ],
    firstStep: 'Simpan toples plastik bekas selai dan mulai kumpulkan kulit jeruk manis minggu ini.',
    motif: 'water',
  },
  {
    id: 'kamar-mandi-minim-plastik',
    title: '5 Pertukaran Sederhana Menuju Kamar Mandi Minim Plastik',
    category: 'Dasar Zero Waste',
    readTime: '3 menit baca',
    date: 'Sep 2026',
    excerpt:
      'Botol sampo, sikat gigi plastik, dan sabun cair kemasan sachet menyumbang tumpukan sampah tersembunyi. Ini alternatif tahan lamanya.',
    summary: [
      'Kamar mandi sering luput dari perhatian saat kita mulai hidup minim sampah. Padahal dalam setahun, satu orang bisa membuang 4 sikat gigi plastik dan belasan botol perawatan tubuh.',
      'Transisi paling nyaman adalah mengganti satu per satu saat produk lama habis. Mulai dari beralih ke sabun batang alami tanpa kemasan plastik, sikat gigi bergagang bambu, dan loofah alami pengganti spons plastik.',
      'Selain memangkas sampah kemasan, produk perawatan berbasis bahan alami biasanya jauh lebih lembut untuk kulit sensitif dan tidak mencemari saluran air dengan mikroplastik.',
    ],
    keyTakeaways: [
      'Habiskan stok sabun cairmu terlebih dahulu—membuang produk belum habis bukan prinsip zero waste.',
      'Letakkan sabun batang di tatakan berongga agar kering sempurna dan awet hingga 2 bulan.',
      'Gagang sikat gigi bambu bisa dikomposkan setelah bulu sikatnya dicabut.',
    ],
    firstStep: 'Cek stok sabun mandimu hari ini dan rencanakan mencoba sabun batang alami saat habis nanti.',
    motif: 'lifestyle',
  },
];

export interface DiyIdea {
  id: string;
  title: string;
  sourceMaterial: string;
  resultItem: string;
  difficulty: 'Mudah' | 'Menengah';
  duration: string;
  materials: string[];
  steps: string[];
  illustration: 'bottle' | 'can' | 'tshirt' | 'cardboard' | 'jeans' | 'jar';
}

export const DIY_IDEAS: DiyIdea[] = [
  {
    id: 'botol-pot-tanaman',
    title: 'Botol Plastik Jadi Pot Tanaman Self-Watering',
    sourceMaterial: 'Botol plastik 1,5L',
    resultItem: 'Pot hidroponik mini',
    difficulty: 'Mudah',
    duration: '15 menit',
    materials: ['Botol plastik bekas 1,5L', 'Tali katun / kain flanel 15 cm', 'Cutter & gunting', 'Cat akrilik ramah air (opsional)'],
    steps: [
      'Cuci bersih botol lalu potong melintang menjadi dua bagian (bagian atas 40%, bawah 60%).',
      'Lubangi tutup botol secukupnya dan masukkan tali katun sebagai sumbu penyerap air.',
      'Isi bagian bawah dengan air, balikkan bagian atas berisi tanah & bibit mint atau daun bawang di atasnya.',
    ],
    illustration: 'bottle',
  },
  {
    id: 'kaleng-tempat-pensil',
    title: 'Kaleng Bekas Jadi Tempat Pensil Meja Estetik',
    sourceMaterial: 'Kaleng susu / sarden',
    resultItem: 'Wadah alat tulis',
    difficulty: 'Mudah',
    duration: '20 menit',
    materials: ['Kaleng bekas bersih', 'Tali rami (jute rope) 3 meter', 'Lem tembak / lem putih kuat', 'Amplas halus untuk bibir kaleng'],
    steps: [
      'Pastikan tepi dalam kaleng sudah diratakan atau diamplas agar aman di tangan.',
      'Oleskan lem tipis mulai dari dasar kaleng, lalu lilitkan tali rami secara rapat ke atas.',
      'Tambahkan label kertas daur ulang atau pita kain perca agar tampilan meja kerja makin hangat.',
    ],
    illustration: 'can',
  },
  {
    id: 'kaos-tote-bag',
    title: 'Kaos Bekas Jadi Tote Bag Belanja Tanpa Jahit',
    sourceMaterial: 'Kaos katun lama',
    resultItem: 'Tas belanja lipat',
    difficulty: 'Mudah',
    duration: '15 menit',
    materials: ['Kaos katun bekas yang tidak melar', 'Gunting kain tajam', 'Penggaris & kapur jahit'],
    steps: [
      'Potong kedua lengan kaos dan lebarkan sedikit bagian kerah leher untuk pegangan tas.',
      'Balik kaos dari dalam ke luar, lalu gunting bagian bawah kaos menjadi rumbai selebar 2 cm setinggi 7 cm.',
      'Ikat mati setiap pasangan rumbai depan dan belakang dua kali dengan kencang, lalu balik kembali tasnya.',
    ],
    illustration: 'tshirt',
  },
  {
    id: 'kardus-organizer',
    title: 'Kardus Paket Jadi Organizer Laci & Dokumen',
    sourceMaterial: 'Kardus paket tebal',
    resultItem: 'Kotak sekat rapi',
    difficulty: 'Menengah',
    duration: '30 menit',
    materials: ['Kardus bekas paket (minimal 2 ukuran)', 'Kertas kraft atau kain perca', 'Cutter, penggaris besi, lem putih'],
    steps: [
      'Ukur panjang dan lebar laci meja, lalu potong kardus utama sesuai dimensi yang diinginkan.',
      'Buat potongan sekat dalam dengan celah silang (interlocking) agar kokoh tanpa banyak lem.',
      'Lapisi sisi luar dengan kertas kraft polos atau kain perca agar rapi dan tahan lama.',
    ],
    illustration: 'cardboard',
  },
  {
    id: 'jeans-dompet-pouch',
    title: 'Jeans Bekas Jadi Dompet & Pouch Serbaguna',
    sourceMaterial: 'Celana denim usang',
    resultItem: 'Pouch koin & kartu',
    difficulty: 'Menengah',
    duration: '35 menit',
    materials: ['Bagian saku belakang jeans bekas', 'Jarum & benang tebal', 'Kancing jepret atau resleting bekas'],
    steps: [
      'Gunting bagian saku belakang celana jeans lengkap dengan kain penyangganya (sisakan 1,5 cm di pinggir).',
      'Potong selembar kain denim tambahan sebagai penutup lipat (flap) di sisi atas.',
      'Jahit keliling bagian pinggir dengan tusuk feston atau mesin jahit, lalu pasang kancing jepret di tengah.',
    ],
    illustration: 'jeans',
  },
  {
    id: 'toples-lampu-hias',
    title: 'Toples Kaca Selai Jadi Lampu Hias Hangat',
    sourceMaterial: 'Toples kaca bekas',
    resultItem: 'Lampu tidur estetik',
    difficulty: 'Mudah',
    duration: '10 menit',
    materials: ['Toples kaca bekas bersih tanpa label', 'Lampu LED kawat (fairy light) baterai isi ulang', 'Tali goni & daun kering'],
    steps: [
      'Rendam toples dalam air hangat bersabun untuk melepas sisa lem label hingga bening sempurna.',
      'Gulung lampu LED kawat secara acak ke dalam toples dan rekatkan kotak baterainya di balik tutup.',
      'Ikat leher toples dengan tali goni sebagai pemanis—siap menerangi sudut baca malam hari.',
    ],
    illustration: 'jar',
  },
];

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: 'Dalam prinsip 5R gaya hidup minim sampah, langkah pertama yang paling diutamakan adalah…',
    options: [
      'Recycle (Mendaur ulang semua kemasan)',
      'Refuse (Menolak barang sekali pakai yang tidak perlu)',
      'Membeli seluruh peralatan makan baru berbahan bambu',
      'Membakar sampah kering di halaman rumah',
    ],
    correctIndex: 1,
    explanation:
      'Tepat! Refuse (menolak) mencegah sampah tercipta sejak awal, sehingga jauh lebih efektif daripada mendaur ulang setelah sampah terlanjur menumpuk.',
  },
  {
    id: 2,
    question: 'Berapa kisaran persentase sampah organik (sisa makanan & dedaunan) dari total sampah rumah tangga di Indonesia?',
    options: [
      'Sekitar 10% – 15%',
      'Sekitar 20% – 25%',
      'Sekitar 45% – 60%',
      'Kurang dari 5%',
    ],
    correctIndex: 2,
    explanation:
      'Benar! Data KLHK menunjukkan sekitar 45%–60% timbulan sampah nasional berasal dari sisa makanan dan organik. Mengompos di rumah langsung memangkas separuh sampahmu.',
  },
  {
    id: 3,
    question: 'Apa syarat utama agar sampah anorganik (botol, kardus, kaleng) bisa diterima dengan baik oleh bank sampah?',
    options: [
      'Harus masih utuh tanpa diremas',
      'Dicampur jadi satu dengan sisa makanan basah',
      'Dalam kondisi bersih, kering, dan terpilah dari sisa makanan',
      'Harus dibungkus ulang dengan kantong plastik baru',
    ],
    correctIndex: 2,
    explanation:
      'Keren! Sampah anorganik yang bersih dan kering menjaga kualitas bahan daur ulang dan memudahkan kerja para pejuang pilah sampah.',
  },
  {
    id: 4,
    question: 'Mengapa minyak jelantah tidak boleh dibuang langsung ke wastafel atau selokan?',
    options: [
      'Karena bisa menyumbat pipa dan mencemari ekosistem air tanah',
      'Karena membuat saluran air menjadi terlalu harum',
      'Karena minyak jelantah langsung menguap dalam 5 menit',
      'Tidak masalah selama dibilas air dingin',
    ],
    correctIndex: 0,
    explanation:
      'Betul sekali! Satu liter minyak jelantah dapat mencemari ribuan liter air bersih. Lebih baik kumpulkan untuk disetor atau diolah menjadi lilin aromaterapi.',
  },
  {
    id: 5,
    question: 'Manakah kebiasaan kecil berikut yang paling konsisten mengurangi sampah kemasan setiap minggu?',
    options: [
      'Membeli air mineral botol baru setiap berangkat kerja',
      'Membawa tumbler, tas kain lipat, dan kotak makan saat bepergian',
      'Meminta dua lapis kantong kresek agar tidak sobek',
      'Mengganti sikat gigi setiap minggu sekali',
    ],
    correctIndex: 1,
    explanation:
      'Mantap! Membawa kit guna ulang pribadi bisa memangkas puluhan botol, kantong plastik, dan wadah styrofoam setiap bulannya.',
  },
];

export type ProductCategory =
  | 'Semua'
  | 'Dapur & Makan'
  | 'Belanja & Harian'
  | 'Perawatan Diri'
  | 'Rumah & Kebun';

export interface Product {
  id: string;
  name: string;
  price: number; // dalam Rupiah
  category: Exclude<ProductCategory, 'Semua'>;
  description: string;
  ecoLabel: string;
  imageSrc?: string; // Menggunakan foto hasil generate_image bila tersedia
  svgVariant?: 'straw' | 'toothbrush' | 'candle' | 'pot'; // Ilustrasi studio konsisten
  imageAlt: string;
  impactNote: string;
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  'Semua',
  'Dapur & Makan',
  'Belanja & Harian',
  'Perawatan Diri',
  'Rumah & Kebun',
];

export const PRODUCTS: Product[] = [
  {
    id: 'tumbler-stainless',
    name: 'Tumbler Stainless Vacuum 600ml',
    price: 135000,
    category: 'Belanja & Harian',
    description:
      'Dinding ganda anti-embun dengan tutup bambu alami. Menjaga minuman dingin 18 jam & hangat 10 jam, bebas BPA.',
    ecoLabel: 'Ramah Lingkungan',
    imageSrc: '/src/assets/images/product_tumbler_stainless_1796188930901.jpg',
    imageAlt: 'Tumbler stainless steel matte hijau daun dengan tutup bambu alami di atas batu travertine hangat',
    impactNote: 'Gantikan 150+ botol plastik/tahun',
  },
  {
    id: 'tas-belanja-kanvas',
    name: 'Tas Belanja Kain Kanvas Organik',
    price: 55000,
    category: 'Belanja & Harian',
    description:
      'Kanvas katun tebal tanpa pemutih kimia, jahitan ganda kuat menampung hingga 12 kg belanjaan pasar dan harian.',
    ecoLabel: 'Ramah Lingkungan',
    imageSrc: '/src/assets/images/product_canvas_tote_1796188931521.jpg',
    imageAlt: 'Tas belanja kain kanvas organik warna krem alami dengan tali pegangan hijau zaitun di atas meja batu',
    impactNote: 'Gantikan 300+ kresek sekali pakai',
  },
  {
    id: 'kotak-bekal-stainless',
    name: 'Kotak Bekal Stainless Tutup Bambu',
    price: 118000,
    category: 'Dapur & Makan',
    description:
      'Wadah makanan food-grade 850ml anti karat lengkap dengan tutup bambu dan sabuk elastis cokelat tanah.',
    ecoLabel: 'Ramah Lingkungan',
    imageSrc: '/src/assets/images/product_bento_lunchbox_1796188932805.jpg',
    imageAlt: 'Kotak bekal stainless steel modern dengan tutup bambu alami dan tali elastis cokelat di atas batu travertine',
    impactNote: 'Bebas kemasan styrofoam & mika',
  },
  {
    id: 'sabun-batang-alami',
    name: 'Sabun Batang Alami Rempah & Zaitun',
    price: 42000,
    category: 'Perawatan Diri',
    description:
      'Dibuat metode cold-process dari minyak zaitun, oat, dan daun kelor. Kemasan tali rami tanpa botol plastik.',
    ecoLabel: 'Ramah Lingkungan',
    imageSrc: '/src/assets/images/product_artisan_soap_1796188933013.jpg',
    imageAlt: 'Dua potong sabun batang alami warna hijau sage dan oatmeal yang diikat tali rami di atas tatakan batu',
    impactNote: '100% biodegradable & lembut di kulit',
  },
  {
    id: 'sedotan-stainless-bambu',
    name: 'Set Sedotan Stainless & Bambu (4 pcs)',
    price: 38000,
    category: 'Dapur & Makan',
    description:
      'Berisi 2 sedotan stainless 304 (lurus & bengkok), 2 sedotan bambu lokal, sikat pembersih, dan pouch katun.',
    ecoLabel: 'Ramah Lingkungan',
    svgVariant: 'straw',
    imageAlt: 'Ilustrasi studio set sedotan stainless steel, sedotan bambu, sikat pembersih, dan kantong kain katun',
    impactNote: 'Ringkas disimpan di saku tas harian',
  },
  {
    id: 'sikat-gigi-bambu',
    name: 'Sikat Gigi Bambu Biodegradable (Isi 2)',
    price: 32000,
    category: 'Perawatan Diri',
    description:
      'Gagang bambu moso ergonomis anti jamur dengan bulu sikat lembut berbasis nabati. Kemasan dus kertas daur ulang.',
    ecoLabel: 'Ramah Lingkungan',
    svgVariant: 'toothbrush',
    imageAlt: 'Ilustrasi studio dua sikat gigi bergagang bambu alami dengan bulu sikat lembut berwarna krem dan arang',
    impactNote: 'Gagang terurai alami di tanah',
  },
  {
    id: 'lilin-minyak-jelantah',
    name: 'Lilin Aromaterapi Minyak Jelantah',
    price: 65000,
    category: 'Rumah & Kebun',
    description:
      'Diolah dari minyak jelantah tersaring murni dengan aroma sereh & jeruk nipis, dituang ke toples kaca guna ulang.',
    ecoLabel: 'Ramah Lingkungan',
    svgVariant: 'candle',
    imageAlt: 'Ilustrasi studio lilin aromaterapi dari minyak jelantah olahan dalam toples kaca amber dengan sumbu katun',
    impactNote: 'Upcycling 150ml jelantah per toples',
  },
  {
    id: 'pot-serat-alami',
    name: 'Pot Tanaman Serat Sabut Kelapa',
    price: 48000,
    category: 'Rumah & Kebun',
    description:
      'Pot anyaman sabut kelapa (coco coir) berpori alami yang menjaga sirkulasi akar tanaman hias dan bumbu dapur.',
    ecoLabel: 'Ramah Lingkungan',
    svgVariant: 'pot',
    imageAlt: 'Ilustrasi studio pot tanaman dari serat sabut kelapa alami berisi tanaman herba hijau segar',
    impactNote: 'Pengganti pot plastik hitam polybag',
  },
];

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  quote: string;
  outcome: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'testi-1',
    name: 'Nadia Kusuma',
    role: 'Peserta Tantangan 30 Hari · Desainer Grafis',
    location: 'Bandung',
    quote:
      'Dulu tempat sampah kosku selalu penuh setiap dua hari sekali karena bungkus kopi dan makanan pesan antar. Setelah ikut Tantangan 30 Hari bareng Green Living ID, ritme mingguannya terasa ringan banget dan nggak bikin stres.',
    outcome: 'Sampah plastik mingguan turun 70% dalam 1 bulan',
  },
  {
    id: 'testi-2',
    name: 'Dimas Pratama',
    role: 'Pembeli Produk & Pegiat Kompos Rumahan',
    location: 'Yogyakarta',
    quote:
      'Kotak bekal stainless tutup bambu dan tumbler-nya kokoh dipakai harian ke kantor. Bonusnya, panduan kompos ember di halaman edukasi berhasil bikin sisa dapur keluarga kami jadi pupuk subur buat cabai di teras.',
    outcome: 'Rutin kompos 6 kg sisa dapur per bulan',
  },
  {
    id: 'testi-3',
    name: 'Siti Rahmawati',
    role: 'Ibu Rumah Tangga & Penggerak Bank Sampah',
    location: 'Surabaya',
    quote:
      'Anak-anak jadi semangat banget waktu kami praktik ide Sulap Barang Bekas bikin pot self-watering dan tempat pensil dari kaleng susu. Sabun batangnya juga wangi rempah lembut dan bikin kulit nggak kering.',
    outcome: 'Menularkan kebiasaan pilah sampah ke 12 tetangga',
  },
];

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}
