import React, { useState } from 'react';
import {
  Activity,
  RefreshCw,
  Smartphone,
  ShieldCheck,
  Cpu,
  Layers,
  CheckCircle2,
  ArrowDown,
  X,
} from 'lucide-react';

const content = {
  id: {
    nav: { home: 'Beranda', features: 'Fitur', about: 'Tentang', contact: 'Kontak' },
    brand: 'Smart environment',
    heroBadge: 'CAPSTONE DESIGN • TEKNIK ELEKTRO UNSOED • SMART AQUACULTURE',
    heroTitle: 'Penguras Kolam Lele Otomatis.',
    heroSubtitle:
      'Sistem penguras air kolam lele otomatis berbasis IoT. Memantau kadar amonia dan pH secara real-time, lalu menguras serta mengisi air bersih secara otomatis tanpa pengawasan manual.',
    heroCtaPrimary: 'Cara kerja',
    heroCtaSecondary: 'Spesifikasi alat',
    spotlightBadge: 'FITUR UNGGULAN',
    spotlightLines: ['Semua yang', 'Anda', 'butuhkan', 'dalam satu', 'tempat'],
    spotlightHighlightWords: ['dalam satu', 'tempat'],
    spotlightSubtitle:
      'Teknologi IoT terdepan yang membuat pemantauan dan penggantian air kolam lele terasa mudah dan otomatis.',
    spotlightDetailLabel: 'Detail',
    spotlightItems: [
      {
        num: '01',
        title: 'Deteksi Amonia & pH Real-Time',
        desc: 'Sensor MQ-135 dan pH memantau kualitas air kolam secara berkala untuk mendeteksi peningkatan kadar amonia sejak dini.',
        target: '#about',
        icon: Activity,
      },
      {
        num: '02',
        title: 'Kuras & Isi Air Otomatis',
        desc: 'Saat ambang batas terlampaui, pompa kuras membuang air kolam dan pompa pengisi mengalirkan air bersih dari kolam tandon.',
        target: '#about',
        icon: RefreshCw,
      },
      {
        num: '03',
        title: 'Monitoring via Blynk Cloud',
        desc: 'Pantau pembacaan sensor dan status sistem secara jarak jauh melalui antarmuka Blynk kapan saja.',
        target: '#about',
        icon: Smartphone,
      },
      {
        num: '04',
        title: 'Proteksi Level Air Aman',
        desc: 'Water level sensor menjaga kestabilan ketinggian air selama proses pengurasan dan pengisian berlangsung.',
        target: '#about',
        icon: ShieldCheck,
      },
    ],
    blynkModal: {
      badge: 'DETAIL MONITORING BLYNK CLOUD',
      title: 'Tampilan & Penjelasan Dashboard Kolam Lele',
      subtitle:
        'Antarmuka pemantauan real-time untuk memantau kualitas air, status pompa, grafik riwayat, dan mode operasi sistem.',
      imageSrc: `${import.meta.env.BASE_URL}blynk-dashboard.jpeg`,
      imageAlt: 'Dashboard Monitoring Kolam Lele Sistem Penguras dan Pengisi Otomatis',
      explanations: [
        {
          heading: '1. Header & Status Sistem (Online / Siaga)',
          text: 'Menunjukkan identitas perangkat ("Kolam Lele — Sistem Penguras & Pengisi Otomatis"), status koneksi perangkat ke server (Online), serta kondisi sistem saat ini (Siaga) ketika tidak ada siklus pengurasan atau pengisian yang berjalan.',
        },
        {
          heading: '2. Banner Kondisi Ideal',
          text: 'Memberikan ringkasan cepat bahwa kadar amonia, pH, dan ketinggian air masih berada dalam rentang aman sehingga ikan lele dapat tumbuh optimal.',
        },
        {
          heading: '3. Panel Parameter Sensor Real-Time',
          text: 'Menampilkan Kadar Amonia (misalnya 0,06 ppm dengan batas aman < 0,10 ppm), Ketinggian Air (persentase volume terhadap target penuh dan batas minimum), serta Tingkat pH Air (rentang ideal 6,5–8,5).',
        },
        {
          heading: '4. Status Pompa & Pengaman Ganda',
          text: 'Memperlihatkan kondisi terkini Pompa Kuras dan Pompa Isi (Mati/Aktif) sekaligus menandakan fitur pengaman pompa ganda aktif agar sirkulasi air tetap aman.',
        },
        {
          heading: '5. Grafik Riwayat 24 Jam & Kontrol Operasi',
          text: 'Menyajikan tren data historis (terendah, rata-rata, tertinggi) lengkap dengan garis batas maksimal, serta tombol kontrol Operasi Otomatis atau Manual untuk menguji Pompa Kuras dan Pompa Isi.',
        },
      ],
      closeLabel: 'Tutup',
    },
    featuresTitle: 'Dirancang untuk kualitas air optimal.',
    featuresSubtitle:
      'Otomatisasi penuh dari deteksi kualitas air hingga sirkulasi penggantian air bersih.',
    features: [
      {
        title: 'Deteksi Amonia & pH Real-Time',
        desc: 'Memantau kadar gas amonia (MQ-135), tingkat keasaman (pH), dan ketinggian air kolam secara terus-menerus.',
        icon: Activity,
      },
      {
        title: 'Kuras & Isi Air Otomatis',
        desc: 'Saat kadar amonia melewati ambang batas, pompa penguras membuang air kotor dan pompa pengisi mengalirkan air bersih dari kolam tandon.',
        icon: RefreshCw,
      },
      {
        title: 'Monitoring via Aplikasi Blynk',
        desc: 'Pantau kondisi kolam langsung dari smartphone secara real-time tanpa harus mengecek kolam secara manual setiap jam.',
        icon: Smartphone,
      },
      {
        title: 'Proteksi Level Air Aman',
        desc: 'Sensor ketinggian air memastikan volume kolam tetap terjaga selama siklus pengurasan dan pengisian berlangsung.',
        icon: ShieldCheck,
      },
    ],
    workflowTitle: 'Cara Kerja Sistem',
    steps: [
      {
        step: '01',
        title: 'Pembacaan Sensor',
        desc: 'Sensor MQ-135, pH, dan water level membaca kondisi air kolam secara real-time.',
      },
      {
        step: '02',
        title: 'Analisis ESP32',
        desc: 'Mikrokontroler ESP32 mengevaluasi data terhadap ambang batas aman kualitas air.',
      },
      {
        step: '03',
        title: 'Aksi Pompa Otomatis',
        desc: 'Relay mengaktifkan pompa kuras dan pompa pengisi dari kolam air bersih secara bergantian.',
      },
    ],
    aboutBadge: 'ARSITEKTUR & KOMPONEN',
    aboutTitle: 'Spesifikasi Perangkat Keras',
    aboutDesc:
      'Dikembangkan untuk membantu pembudidaya ikan lele menjaga kesehatan ikan, menekan angka kematian akibat keracunan amonia, dan menghemat waktu perawatan kolam.',
    aboutHighlights: [
      'Otomatisasi berbasis ambang batas amonia',
      'Terintegrasi dengan aplikasi monitoring Blynk',
      'Sistem suplai daya stabil dengan step-down converter',
    ],
    specs: [
      {
        label: 'Mikrokontroler',
        sublabel: 'Unit pemrosesan & konektivitas Wi-Fi',
        value: 'ESP32 Dual-Core Wi-Fi',
      },
      {
        label: 'Sensor Kualitas Air',
        sublabel: 'Deteksi gas amonia & tingkat keasaman',
        value: 'MQ-135 (Amonia) & Sensor pH Air',
      },
      {
        label: 'Sensor Ketinggian',
        sublabel: 'Kontrol batas volume air kolam',
        value: 'Water Level Sensor',
      },
      {
        label: 'Aktuator & Daya',
        sublabel: 'Sirkulasi air kotor & air bersih tandon',
        value: 'Relay 2-Channel, 2x Pompa Mini 12V, Step-Down Buck Converter',
      },
      {
        label: 'Antarmuka IoT',
        sublabel: 'Pemantauan jarak jauh real-time',
        value: 'Blynk Mobile Dashboard',
      },
    ],
    teamBadge: 'TIM',
    teamTitle: 'TIM JOSJIS',
    teamSubtitle:
      'Mahasiswa Teknik Elektro, Fakultas Teknik, Universitas Jenderal Soedirman, angkatan 2023.',
    teamMembers: [
      {
        initials: 'CM',
        name: 'Cholid Muntaha',
        role: 'Integrasi IoT dan Antarmuka Monitoring Blynk Cloud',
        meta: 'H1A023115 • Peminatan',
      },
      {
        initials: 'AG',
        name: 'Anggarda Guma Abdee Damiyant',
        role: 'Sistem Aktuator dan Pengendali Pompa Otomatis',
        meta: 'H1A023045 • Peminatan',
      },
      {
        initials: 'HA',
        name: 'Hanifatul Adwa',
        role: 'Data Sensor dan Rangkaian Elektronik',
        meta: 'H1A023022 • Peminatan',
      },
    ],
    advisors: [
      { label: 'Pembimbing I', name: 'Dr. Mulki Indana Zulfa, ST., MT.' },
      { label: 'Pembimbing II', name: 'Ir. Iwan Setiawan, S.T., M.T.' },
    ],
    contactTitle: 'KELOMPOK B',
    contactDesc: 'Program Studi Teknik Elektro — Universitas Jenderal Soedirman',
  },
  en: {
    nav: { home: 'Home', features: 'Features', about: 'About', contact: 'Contact' },
    brand: 'Smart environment',
    heroBadge: 'CAPSTONE DESIGN • TEKNIK ELEKTRO UNSOED • SMART AQUACULTURE',
    heroTitle: 'Automatic Catfish Pond Draining System.',
    heroSubtitle:
      'IoT-based automatic water-draining system for catfish ponds. Monitors ammonia and pH levels in real time, then drains and refills clean water automatically without constant manual supervision.',
    heroCtaPrimary: 'See how it works',
    heroCtaSecondary: 'Hardware specs',
    spotlightBadge: 'KEY FEATURES',
    spotlightLines: ['Everything', 'You', 'need', 'in one', 'place'],
    spotlightHighlightWords: ['in one', 'place'],
    spotlightSubtitle:
      'Forward-looking IoT technology that makes pond monitoring and water exchange simple and automated.',
    spotlightDetailLabel: 'Detail',
    spotlightItems: [
      {
        num: '01',
        title: 'Real-Time Ammonia & pH Sensing',
        desc: 'MQ-135 and pH sensors monitor pond water continuously to detect rising ammonia levels early.',
        target: '#about',
        icon: Activity,
      },
      {
        num: '02',
        title: 'Automated Drain & Refill Cycle',
        desc: 'When thresholds are exceeded, the drain pump discharges pond water while the refill pump draws clean water from the reservoir.',
        target: '#about',
        icon: RefreshCw,
      },
      {
        num: '03',
        title: 'Blynk Cloud Monitoring',
        desc: 'Monitor sensor readings and system status remotely through the Blynk dashboard anytime.',
        target: '#about',
        icon: Smartphone,
      },
      {
        num: '04',
        title: 'Safe Water Level Protection',
        desc: 'Water level sensing maintains safe pond volume throughout every drainage and refill cycle.',
        target: '#about',
        icon: ShieldCheck,
      },
    ],
    blynkModal: {
      badge: 'BLYNK CLOUD MONITORING DETAIL',
      title: 'Catfish Pond Dashboard & Explanation',
      subtitle:
        'Real-time monitoring view displaying water parameters, pump status, 24-hour trends, and operation controls.',
      imageSrc: `${import.meta.env.BASE_URL}blynk-dashboard.jpeg`,
      imageAlt: 'Catfish Pond Automatic Drain & Refill Monitoring Dashboard',
      explanations: [
        {
          heading: '1. Header & System Status (Online / Standby)',
          text: 'Displays the system title ("Kolam Lele — Sistem Penguras & Pengisi Otomatis"), live connectivity status (Online), and standby state (Siaga) when no drain or refill cycle is running.',
        },
        {
          heading: '2. Ideal Condition Banner',
          text: 'Provides a quick summary confirming ammonia concentration, pH, and water level are within safe ranges for healthy catfish growth.',
        },
        {
          heading: '3. Real-Time Sensor Cards',
          text: 'Shows Ammonia Level (e.g., 0.06 ppm vs. < 0.10 ppm safe limit), Water Level percentage against full target and minimum threshold, and Water pH (ideal range 6.5–8.5).',
        },
        {
          heading: '4. Pump Status & Dual Protection',
          text: 'Indicates current Drain Pump and Refill Pump states while confirming dual-pump safety protection is active.',
        },
        {
          heading: '5. 24-Hour History & Operation Control',
          text: 'Visualizes historical min/average/max values with threshold reference lines, alongside Automatic or Manual controls for testing Drain and Refill pumps.',
        },
      ],
      closeLabel: 'Close',
    },
    featuresTitle: 'Engineered for optimal water quality.',
    featuresSubtitle:
      'End-to-end automation from real-time water sensing to clean water replenishment.',
    features: [
      {
        title: 'Real-Time Ammonia & pH Sensing',
        desc: 'Continuously monitors ammonia concentration (MQ-135), water acidity (pH), and pond water level.',
        icon: Activity,
      },
      {
        title: 'Automated Drain & Refill Cycle',
        desc: 'When ammonia exceeds safe thresholds, the drain pump discharges waste water and the refill pump draws from a clean water reservoir.',
        icon: RefreshCw,
      },
      {
        title: 'Remote Blynk Monitoring',
        desc: 'Track pond parameters live from your smartphone without constant manual inspection.',
        icon: Smartphone,
      },
      {
        title: 'Safe Water Level Protection',
        desc: 'Water level sensing ensures safe pond volume throughout every drainage and refill cycle.',
        icon: ShieldCheck,
      },
    ],
    workflowTitle: 'How It Works',
    steps: [
      {
        step: '01',
        title: 'Sensor Acquisition',
        desc: 'MQ-135, pH, and water level sensors measure pond conditions in real time.',
      },
      {
        step: '02',
        title: 'ESP32 Processing',
        desc: 'The ESP32 microcontroller evaluates readings against safe ammonia thresholds.',
      },
      {
        step: '03',
        title: 'Automated Pumping',
        desc: 'A 2-channel relay triggers the drain pump and clean-water refill pump sequentially.',
      },
    ],
    aboutBadge: 'ARCHITECTURE & COMPONENTS',
    aboutTitle: 'Hardware Specifications',
    aboutDesc:
      'Built to help catfish farmers maintain healthy pond environments, prevent ammonia toxicity, and reduce manual maintenance.',
    aboutHighlights: [
      'Ammonia-threshold automated drainage cycle',
      'Real-time telemetry via Blynk mobile dashboard',
      'Regulated power distribution with buck converter',
    ],
    specs: [
      {
        label: 'Microcontroller',
        sublabel: 'Processing unit & Wi-Fi connectivity',
        value: 'ESP32 Dual-Core Wi-Fi',
      },
      {
        label: 'Water Sensors',
        sublabel: 'Ammonia gas & water acidity detection',
        value: 'MQ-135 (Ammonia) & Water pH Sensor',
      },
      {
        label: 'Level Sensing',
        sublabel: 'Pond water volume protection',
        value: 'Water Level Sensor',
      },
      {
        label: 'Actuators & Power',
        sublabel: 'Waste discharge & clean reservoir refill',
        value: '2-Channel Relay, Dual 12V Mini Pumps, Step-Down Buck Converter',
      },
      {
        label: 'IoT Interface',
        sublabel: 'Real-time remote telemetry',
        value: 'Blynk Mobile Dashboard',
      },
    ],
    teamBadge: 'TEAM',
    teamTitle: 'TIM JOSJIS',
    teamSubtitle:
      'Electrical Engineering students, Faculty of Engineering, Universitas Jenderal Soedirman, Class of 2023.',
    teamMembers: [
      {
        initials: 'CM',
        name: 'Cholid Muntaha',
        role: 'IoT Integration & Blynk Cloud Monitoring Interface',
        meta: 'H1A023115 • Track',
      },
      {
        initials: 'AG',
        name: 'Anggarda Guma Abdee Damiyant',
        role: 'Actuator System & Automated Pump Controller',
        meta: 'H1A023045 • Track',
      },
      {
        initials: 'HA',
        name: 'Hanifatul Adwa',
        role: 'Sensor Data & Electronic Circuitry',
        meta: 'H1A023022 • Track',
      },
    ],
    advisors: [
      { label: 'Advisor I', name: 'Dr. Mulki Indana Zulfa, ST., MT.' },
      { label: 'Advisor II', name: 'Ir. Iwan Setiawan, S.T., M.T.' },
    ],
    contactTitle: 'Group B',
    contactDesc: 'Department of Electrical Engineering — Universitas Jenderal Soedirman',
  },
};

export default function App() {
  const [lang, setLang] = useState('id');
  const [isBlynkModalOpen, setIsBlynkModalOpen] = useState(false);
  const t = content[lang];

  return (
    <div className="min-h-screen w-full bg-slate-900 text-slate-100 font-sans selection:bg-sky-500/20">
      {/* Top Navbar */}
      <header className="sticky top-0 z-50 w-full bg-slate-900/90 backdrop-blur-md border-b border-slate-800">
        <div className="w-full px-6 sm:px-10 lg:px-16 h-24 grid grid-cols-2 md:grid-cols-[1fr_auto_1fr] items-center gap-4">
          {/* Kiri: Logo Unsoed + Brand */}
          <a href="#home" className="flex items-center gap-3.5 shrink-0 justify-self-start">
            <img
              src={`${import.meta.env.BASE_URL}logo-unsoed.png`}
              alt="Logo Universitas Jenderal Soedirman"
              className="w-12 h-12 object-contain rounded-full ring-1 ring-slate-700"
            />
            <span className="h-8 w-px bg-slate-700" aria-hidden="true" />
            <span className="flex items-center gap-3 font-semibold text-xl sm:text-2xl tracking-tight text-slate-100">
              <img
                src={`${import.meta.env.BASE_URL}water-quality.png`}
                alt="Ikon Smart environment"
                className="w-12 h-12 object-contain shrink-0"
              />
              <span>{t.brand}</span>
            </span>
          </a>

          {/* Tengah: Navigasi Utama */}
          <nav className="hidden md:flex items-center justify-center gap-10 lg:gap-12 text-base lg:text-lg font-medium text-slate-400 justify-self-center">
            <a href="#home" className="text-slate-100 font-semibold border-b-2 border-sky-400/80 pb-1">
              {t.nav.home}
            </a>
            <a href="#features" className="hover:text-slate-100 transition">
              {t.nav.features}
            </a>
            <a href="#about" className="hover:text-slate-100 transition">
              {t.nav.about}
            </a>
            <a href="#contact" className="hover:text-slate-100 transition">
              {t.nav.contact}
            </a>
          </nav>

          {/* Kanan: Language Toggle */}
          <div className="flex items-center bg-slate-800/90 border border-slate-700/80 rounded-full p-1.5 text-sm font-semibold shrink-0 justify-self-end">
            <button
              onClick={() => setLang('id')}
              className={`px-3.5 py-1.5 rounded-full transition ${lang === 'id' ? 'bg-sky-700 text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
            >
              ID
            </button>
            <button
              onClick={() => setLang('en')}
              className={`px-3.5 py-1.5 rounded-full transition ${lang === 'en' ? 'bg-sky-700 text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
            >
              EN
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="w-full bg-slate-900 px-6 sm:px-10 lg:px-16 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Kolom Kiri */}
          <div className="lg:col-span-6 space-y-7">
            <p className="text-sm sm:text-base font-semibold tracking-[0.14em] uppercase text-sky-300/90">
              {t.heroBadge}
            </p>

            <h1 className="text-5xl sm:text-6xl xl:text-7xl font-bold tracking-tight text-slate-50 leading-[1.05]">
              {t.heroTitle}
            </h1>

            <p className="text-lg sm:text-xl xl:text-2xl text-slate-300 leading-relaxed max-w-2xl">
              {t.heroSubtitle}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#features"
                className="inline-flex items-center justify-center bg-sky-700 hover:bg-sky-600 text-white text-base sm:text-lg font-medium px-7 py-3.5 rounded-full transition"
              >
                {t.heroCtaPrimary}
              </a>
              <a
                href="#about"
                className="inline-flex items-center justify-center bg-slate-800/80 hover:bg-slate-800 text-slate-200 border border-slate-700 text-base sm:text-lg font-medium px-7 py-3.5 rounded-full transition"
              >
                {t.heroCtaSecondary}
              </a>
            </div>
          </div>

          {/* Kolom Kanan: Area Foto Prototipe */}
          <div className="lg:col-span-6">
            <div className="relative w-full aspect-[16/10] rounded-3xl bg-slate-800/60 border border-slate-700/80 overflow-hidden shadow-lg shadow-black/20">
              <img
                src={`${import.meta.env.BASE_URL}prototype.jpeg`}
                alt="Prototipe Sistem Penguras dan Pengisi Air Kolam Lele Otomatis"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="w-full bg-slate-800/40 py-28 border-t border-slate-800">
        <div className="w-full px-6 sm:px-10 lg:px-16 space-y-24">
          {/* Bagian Fitur Unggulan */}
          <div className="bg-slate-900/90 rounded-3xl border border-slate-800 p-8 sm:p-12 lg:p-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Kiri */}
              <div className="lg:col-span-5 space-y-6">
                <div className="inline-flex items-center gap-2 bg-slate-800 border border-slate-700 text-sky-300 text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase px-4 py-1.5 rounded-full">
                  <span className="w-2 h-2 rounded-full bg-sky-400/80" />
                  <span>{t.spotlightBadge}</span>
                </div>

                <h2 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight leading-[1.06]">
                  {t.spotlightLines.map((line, idx) => {
                    const isAccent = t.spotlightHighlightWords.includes(line);
                    return (
                      <span
                        key={idx}
                        className={`block ${isAccent ? 'text-sky-300' : 'text-slate-50'}`}
                      >
                        {line}
                      </span>
                    );
                  })}
                </h2>

                <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-md">
                  {t.spotlightSubtitle}
                </p>
              </div>

              {/* Kanan: Grid 2x2 */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {t.spotlightItems.map((item) => {
                  const Icon = item.icon;
                  const showDetail = item.num === '03';
                  return (
                    <div
                      key={item.num}
                      className="bg-slate-800/70 rounded-3xl border border-slate-700/70 p-7 sm:p-8 flex flex-col justify-between space-y-6 hover:border-slate-600 transition"
                    >
                      <div className="space-y-5">
                        <div className="flex items-center justify-between gap-4">
                          <div className="w-12 h-12 rounded-2xl bg-slate-900/90 border border-slate-700 text-sky-300 flex items-center justify-center shrink-0">
                            <Icon className="w-6 h-6" />
                          </div>
                          <span className="text-4xl sm:text-5xl font-black tracking-tight text-slate-700/70 select-none">
                            {item.num}
                          </span>
                        </div>

                        <div className="space-y-2.5">
                          <h3 className="text-xl sm:text-2xl font-bold text-slate-100 leading-snug">
                            {item.title}
                          </h3>
                          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                            {item.desc}
                          </p>
                        </div>
                      </div>

                      {showDetail && (
                        <div className="pt-1">
                          <button
                            type="button"
                            onClick={() => setIsBlynkModalOpen(true)}
                            className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-300 hover:text-sky-200 transition cursor-pointer"
                          >
                            <span>{t.spotlightDetailLabel}</span>
                            <ArrowDown className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Ringkasan Fitur & Kualitas Air */}
          <div className="space-y-12">
            <div className="max-w-4xl space-y-4">
              <h2 className="text-4xl sm:text-5xl xl:text-6xl font-bold tracking-tight text-slate-50 leading-[1.1]">
                {t.featuresTitle}
              </h2>
              <p className="text-slate-300 text-lg sm:text-xl xl:text-2xl leading-relaxed">
                {t.featuresSubtitle}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">
              {t.features.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="bg-slate-900/90 p-8 sm:p-10 rounded-3xl border border-slate-800 flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-14 h-14 rounded-2xl bg-slate-800 border border-slate-700 text-sky-300 flex items-center justify-center mb-6">
                        <Icon className="w-7 h-7" />
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold text-slate-100 mb-3 leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 3-Step Workflow */}
          <div className="bg-slate-900/90 rounded-3xl border border-slate-800 p-8 sm:p-12">
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-100 mb-10 flex items-center gap-3">
              <Layers className="w-7 h-7 text-sky-300 shrink-0" />
              <span>{t.workflowTitle}</span>
            </h3>
            <div className="grid md:grid-cols-3 gap-10">
              {t.steps.map((s) => (
                <div key={s.step} className="space-y-4">
                  <span className="inline-block text-sm font-semibold tracking-widest text-sky-300 bg-slate-800 border border-slate-700 px-4 py-1.5 rounded-full">
                    STEP {s.step}
                  </span>
                  <h4 className="text-xl sm:text-2xl font-bold text-slate-100 leading-snug">
                    {s.title}
                  </h4>
                  <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About / Hardware Specs + Team Section */}
      <section id="about" className="w-full bg-slate-900 py-24 px-6 sm:px-10 lg:px-16 space-y-24 border-t border-slate-800">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Kolom Kiri */}
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase text-sky-300/90">
              {t.aboutBadge}
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-50 leading-[1.12]">
              {t.aboutTitle}
            </h2>
            <p className="text-slate-300 text-lg leading-relaxed">
              {t.aboutDesc}
            </p>

            <ul className="space-y-3 pt-2">
              {t.aboutHighlights.map((point, i) => (
                <li key={i} className="flex items-center gap-3 text-base font-medium text-slate-200">
                  <CheckCircle2 className="w-5 h-5 text-sky-300/90 shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Kolom Kanan: Kartu Spesifikasi */}
          <div className="lg:col-span-7 bg-slate-800/60 rounded-3xl border border-slate-700/80 overflow-hidden divide-y divide-slate-800">
            {t.specs.map((spec, idx) => (
              <div
                key={idx}
                className="p-6 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-800 transition"
              >
                <div>
                  <p className="text-base font-semibold text-slate-100">{spec.label}</p>
                  <p className="text-sm text-slate-400">{spec.sublabel}</p>
                </div>

                <span className="text-sm sm:text-base font-medium text-slate-200 bg-slate-900/90 border border-slate-700 px-4 py-2 rounded-xl sm:text-right">
                  {spec.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Bagian Tim */}
        <div className="pt-8 border-t border-slate-800 space-y-10">
          <div className="space-y-3">
            <p className="text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase text-sky-300/90">
              {t.teamBadge}
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-50 leading-[1.12]">
              {t.teamTitle}
            </h2>
            <p className="text-slate-300 text-lg max-w-3xl leading-relaxed">
              {t.teamSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.teamMembers.map((member, idx) => (
              <div
                key={idx}
                className="bg-slate-800/60 rounded-3xl border border-slate-700/80 p-8 flex flex-col justify-between space-y-6"
              >
                <div className="w-12 h-12 rounded-full bg-slate-900 border border-slate-700 text-sky-300 font-semibold text-sm flex items-center justify-center">
                  {member.initials}
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-xl font-bold text-slate-100">{member.name}</h3>
                  <p className="text-base text-slate-300">{member.role}</p>
                  <p className="text-xs sm:text-sm text-slate-400 pt-1">{member.meta}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Dosen Pembimbing */}
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 pt-2 text-sm sm:text-base text-slate-300">
            {t.advisors.map((adv, idx) => (
              <p key={idx}>
                <span className="font-semibold text-slate-100">{adv.label}:</span> {adv.name}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Footer / Contact */}
      <footer id="contact" className="w-full border-t border-slate-800 bg-slate-900 py-14">
        <div className="w-full px-6 sm:px-10 lg:px-16 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="font-bold text-lg text-slate-100">{t.contactTitle}</p>
            <p className="text-sm text-slate-400">{t.contactDesc}</p>
          </div>
          <p className="text-xs text-slate-500">© {new Date().getFullYear()} {t.brand}</p>
        </div>
      </footer>

      {/* Modal Gambar Ke-2 + Penjelasan saat Detail pada No. 03 Diklik */}
      {isBlynkModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          onClick={() => setIsBlynkModalOpen(false)}
        >
          <div
            className="w-full max-w-5xl bg-slate-900 border border-slate-700/80 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl my-auto space-y-6 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-5">
              <div className="space-y-1.5">
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-sky-300">
                  {t.blynkModal.badge}
                </p>
                <h3 className="text-2xl sm:text-3xl font-bold text-slate-50">
                  {t.blynkModal.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-300">
                  {t.blynkModal.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsBlynkModalOpen(false)}
                aria-label={t.blynkModal.closeLabel}
                className="w-10 h-10 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center shrink-0 transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Gambar Kedua */}
              <div className="lg:col-span-5 bg-slate-950/70 border border-slate-800 rounded-2xl p-3 flex items-center justify-center">
                <img
                  src={t.blynkModal.imageSrc}
                  alt={t.blynkModal.imageAlt}
                  className="w-full max-h-[62vh] object-contain rounded-xl"
                />
              </div>

              {/* Penjelasan */}
              <div className="lg:col-span-7 space-y-4">
                {t.blynkModal.explanations.map((exp, idx) => (
                  <div
                    key={idx}
                    className="bg-slate-800/60 border border-slate-700/70 rounded-2xl p-4 sm:p-5 space-y-1.5"
                  >
                    <h4 className="text-base sm:text-lg font-semibold text-sky-200">
                      {exp.heading}
                    </h4>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {exp.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end pt-2 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setIsBlynkModalOpen(false)}
                className="bg-sky-700 hover:bg-sky-600 text-white text-sm font-medium px-6 py-2.5 rounded-full transition cursor-pointer"
              >
                {t.blynkModal.closeLabel}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}