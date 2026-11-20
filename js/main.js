/**
 * Gabriel Vivaldi Panjaitan — Engineering Portfolio
 * Plain, natural scripts: Theme, Language, Simple Interaction Tracking
 */

(function() {
  'use strict';

  // -------------------------------------------------------------------------
  // 1. Translations (EN & ID) - Natural, direct wording without buzzwords
  // -------------------------------------------------------------------------
  const i18n = {
    en: {
      metaTitle: "Gabriel Vivaldi Panjaitan — Backend-focused Software Engineer",
      metaDesc: "Portfolio of Gabriel Vivaldi Panjaitan, Software Engineering student at Politeknik Negeri Batam.",
      ogDesc: "Backend-focused Software Engineer. Systems, database design, and web infrastructure.",

      navFocus: "Skills",
      navRentrac: "RenTrac",
      navProjects: "Projects",
      navJourney: "Notes",
      navEducation: "Education",
      navContact: "Contact",

      heroMeta: "Batam, Indonesia · Politeknik Negeri Batam",
      heroRole: "Backend-focused Software Engineer",
      heroQuote: "\"I build reliable backend systems, design application architectures, and turn operational problems into practical software solutions.\"",
      heroIntro: "Software Engineering student at Politeknik Negeri Batam, focusing on backend development, databases, and practical web applications.",
      heroCtaPrimary: "View Featured Project",
      heroCtaSecondary: "Contact Me",

      secFocusHeading: "Technical Focus",
      secFocusDesc: "Technologies and tools I use in projects and actively work with.",
      focusCat1Title: "Backend Development",
      focusCat1Text: "Building APIs, handling business logic, and structuring modular server-side applications.",
      focusCat2Title: "Database Engineering",
      focusCat2Text: "Designing relational schemas, ensuring data integrity, managing transactions, and indexing.",
      focusCat3Title: "Infrastructure & Deployment",
      focusCat3Text: "Deploying applications with Docker, managing Linux VPS servers, setting up Nginx, and automating deployments with GitHub Actions.",
      focusCat4Title: "Other Technologies",
      focusCat4Text: "Supporting technologies used for user interfaces, mobile apps, and scripts.",

      secCaseHeading: "Featured Project: RenTrac",
      caseSubtitle: "Rental management and marketplace platform",
      caseLiveLink: "Visit rentrac.my.id ↗",
      casePrivateTag: "Private repository",
      caseRoleLabel: "Role",
      caseRoleVal: "Backend & Deployment",
      caseStackLabel: "Tech Stack",
      caseStackVal: "Laravel, Inertia.js, React, TypeScript, PostgreSQL, Docker",
      caseHostLabel: "Hosting",
      caseHostVal: "Ubuntu VPS, Nginx, GitHub Actions",

      caseProblemHeading: "Problem",
      caseProblemText: "Rental providers often track their inventory and reservations with manual spreadsheets. This leads to double bookings during busy periods, confusion with pickup and drop-off times across different timezones, and delayed confirmations.",
      caseArchHeading: "Architecture",
      caseArchText: "Built with Laravel for the backend and Inertia.js with React and TypeScript on the frontend. This setup provides the responsiveness of a single-page application while keeping routing, validation, and database queries cleanly handled on the server.",

      caseDecisionsHeading: "Engineering Details",
      caseDec1Title: "Preventing Booking Conflicts",
      caseDec1Text: "Used PostgreSQL date range comparisons and row locking (SELECT ... FOR UPDATE) during the checkout process to prevent simultaneous bookings for the same item.",
      caseDec2Title: "Timezone Handling",
      caseDec2Text: "All rental dates and audit logs are stored in UTC in the database, then converted to the rental location's local time when displayed to customers and staff.",
      caseDec3Title: "Docker VPS Deployment",
      caseDec3Text: "Configured Docker Compose with Nginx, PHP-FPM, and PostgreSQL on an Ubuntu VPS. Set up SSL certificates, automated volume backups, and basic process monitoring.",
      caseDec4Title: "Automated Testing & CI/CD",
      caseDec4Text: "Set up GitHub Actions to run test suites on new commits before deploying updates to the VPS via SSH.",

      caseCurrentFeatures: "Current Features",
      casePlannedFeatures: "Planned Features",
      caseF1: "Inventory and availability tracking",
      caseF2: "Conflict-free reservation booking",
      caseF3: "Admin dashboard for rental providers",
      caseF4: "Docker deployment with automated backups",
      caseP1: "Payment gateway integration",
      caseP2: "Automated WhatsApp notifications",
      caseP3: "Mobile barcode scanner for check-in/out",

      secProjectsHeading: "Other Projects",
      secProjectsDesc: "Selected projects built for academic and practical work.",
      p1Title: "Warehouse Inventory System",
      p1Role: "Backend Developer",
      p1Desc: "A backend system for managing warehouse inventory. Logs all stock movements and uses database transactions to keep counts accurate during simultaneous transactions.",
      p1NoteLabel: "Technical Note:",
      p1Note: "Focused on data consistency and concurrency control in Laravel and PostgreSQL.",

      p2Title: "Airport Complaint Management",
      p2Role: "Backend & Routing Logic",
      p2Desc: "A web platform that accepts facility complaints and routes them to the appropriate maintenance teams based on complaint type and staff on duty.",
      p2NoteLabel: "Technical Note:",
      p2Note: "Implemented automated ticket assignment and status tracking in Laravel.",

      p3Title: "EcoZyne",
      p3Role: "Backend & API Developer",
      p3Desc: "A mobile application and backend service for organic waste recycling, tracking eco-enzyme fermentation batches, and managing a points-based reward system.",
      p3NoteLabel: "Technical Note:",
      p3Note: "Built the REST API and reward point transaction ledger in Laravel.",

      p4Title: "Smart Breeding",
      p4Role: "Backend & IoT Integration",
      p4Desc: "Combines environmental sensor data with a Random Forest machine learning model to help provide data-driven sheep breeding recommendations.",
      p4NoteLabel: "Technical Note:",
      p4Note: "Handled sensor telemetry ingestion and connected the model to an inference API.",

      secJourneyHeading: "Engineering Notes",
      secJourneyDesc: "Technical topics and concepts I am currently exploring.",
      j1Topic: "Go",
      j1Title: "Go & Concurrency",
      j1Text: "Learning Go's goroutines, channels, and context packages to build lightweight, fast backend services.",
      j2Topic: "Databases",
      j2Title: "PostgreSQL & Query Optimization",
      j2Text: "Studying index structures (B-Tree, GIN), understanding query execution with EXPLAIN, and working with transaction isolation levels.",
      j3Topic: "Infrastructure",
      j3Title: "Linux & Docker",
      j3Text: "Managing Ubuntu VPS servers, setting up multi-container Docker environments, configuring Nginx, and automating deployments.",
      j4Topic: "Software Design",
      j4Title: "Application Architecture",
      j4Text: "Writing maintainable code by keeping business logic separate from framework details and adding automated tests for core workflows.",

      secEduHeading: "Education",
      eduInstitution: "Politeknik Negeri Batam",
      eduMajor: "Teknologi Rekayasa Perangkat Lunak (Software Engineering)",
      eduSummary: "Undergraduate study focusing on software engineering, database design, computer networks, and algorithms.",
      eduYears: "2024 — Present",

      secContactHeading: "Let's discuss a project or collaboration.",
      contactText: "Feel free to reach out for questions, discussions, or opportunities.",
      emailLabel: "Email",
      githubLabel: "GitHub",
      linkedinLabel: "LinkedIn",
      copyEmail: "Copy",
      copiedEmail: "Copied",
      openLink: "Open ↗",

      footerText: "Gabriel Vivaldi Panjaitan",
      themeToggleAria: "Toggle theme",
      langSwitchAria: "Select language"
    },

    id: {
      metaTitle: "Gabriel Vivaldi Panjaitan — Backend-focused Software Engineer",
      metaDesc: "Portofolio Gabriel Vivaldi Panjaitan, mahasiswa Teknologi Rekayasa Perangkat Lunak Politeknik Negeri Batam.",
      ogDesc: "Backend-focused Software Engineer. Sistem, perancangan basis data, dan infrastruktur web.",

      navFocus: "Keahlian",
      navRentrac: "RenTrac",
      navProjects: "Proyek",
      navJourney: "Catatan",
      navEducation: "Pendidikan",
      navContact: "Kontak",

      heroMeta: "Batam, Indonesia · Politeknik Negeri Batam",
      heroRole: "Backend-focused Software Engineer",
      heroQuote: "\"Saya membangun sistem backend yang andal, merancang arsitektur aplikasi, dan mengubah masalah operasional menjadi solusi perangkat lunak yang praktis.\"",
      heroIntro: "Mahasiswa Teknologi Rekayasa Perangkat Lunak di Politeknik Negeri Batam, berfokus pada pengembangan backend, basis data, dan aplikasi web praktis.",
      heroCtaPrimary: "Lihat Proyek Utama",
      heroCtaSecondary: "Hubungi Saya",

      secFocusHeading: "Fokus Teknis",
      secFocusDesc: "Teknologi dan alat yang saya gunakan dalam proyek dan eksplorasi aktif.",
      focusCat1Title: "Pengembangan Backend",
      focusCat1Text: "Membangun API, mengelola logika bisnis, dan menyusun aplikasi backend modular.",
      focusCat2Title: "Rekayasa Basis Data",
      focusCat2Text: "Merancang skema relasional, menjaga integritas data, mengelola transaksi, dan pengindeksan.",
      focusCat3Title: "Infrastruktur & Deployment",
      focusCat3Text: "Deploy aplikasi dengan Docker, mengelola server Linux VPS, konfigurasi Nginx, dan otomatisasi deployment dengan GitHub Actions.",
      focusCat4Title: "Teknologi Lainnya",
      focusCat4Text: "Teknologi pendukung yang digunakan untuk antarmuka pengguna, aplikasi mobile, dan skrip.",

      secCaseHeading: "Proyek Utama: RenTrac",
      caseSubtitle: "Platform manajemen dan marketplace rental",
      caseLiveLink: "Kunjungi rentrac.my.id ↗",
      casePrivateTag: "Repositori privat",
      caseRoleLabel: "Peran",
      caseRoleVal: "Backend & Deployment",
      caseStackLabel: "Teknologi",
      caseStackVal: "Laravel, Inertia.js, React, TypeScript, PostgreSQL, Docker",
      caseHostLabel: "Hosting",
      caseHostVal: "Ubuntu VPS, Nginx, GitHub Actions",

      caseProblemHeading: "Permasalahan",
      caseProblemText: "Penyedia rental sering mengelola inventaris dan pesanan secara manual menggunakan spreadsheet. Hal ini rawan memicu pemesanan ganda saat jadwal padat, kekeliruan waktu ambil-kembali antar zona waktu, dan lambatnya konfirmasi.",
      caseArchHeading: "Arsitektur",
      caseArchText: "Dibangun dengan Laravel di backend dan Inertia.js bersama React dan TypeScript di frontend. Struktur ini memberikan kelancaran aplikasi SPA tanpa mengorbankan keamanan routing, validasi, dan akses basis data di sisi server.",

      caseDecisionsHeading: "Rincian Teknis",
      caseDec1Title: "Mencegah Konflik Pemesanan",
      caseDec1Text: "Menggunakan perbandingan rentang tanggal PostgreSQL dan penguncian baris (SELECT ... FOR UPDATE) saat checkout agar dua pengguna tidak bisa memesan barang yang sama di waktu bersamaan.",
      caseDec2Title: "Pengelolaan Zona Waktu",
      caseDec2Text: "Semua tanggal sewa dan riwayat sistem disimpan dalam UTC di basis data, kemudian dikonversi ke waktu lokal lokasi rental saat ditampilkan.",
      caseDec3Title: "Deployment Docker di VPS",
      caseDec3Text: "Mengonfigurasi Docker Compose (Nginx, PHP-FPM, PostgreSQL) di Ubuntu VPS, lengkap dengan sertifikat SSL otomatis dan backup berkala untuk volume data.",
      caseDec4Title: "Pengujian Otomatis & CI/CD",
      caseDec4Text: "Menyiapkan GitHub Actions untuk menjalankan serangkaian tes sebelum men-deploy perubahan ke VPS secara otomatis via SSH.",

      caseCurrentFeatures: "Fitur yang Sudah Berjalan",
      casePlannedFeatures: "Rencana Selanjutnya",
      caseF1: "Manajemen inventaris dan pelacakan ketersediaan",
      caseF2: "Alur pemesanan tanpa konflik jadwal",
      caseF3: "Dashboard admin untuk pengelola rental",
      caseF4: "Deployment Docker dengan backup otomatis",
      caseP1: "Integrasi payment gateway",
      caseP2: "Notifikasi pengingat via WhatsApp",
      caseP3: "Pemindai barcode mobile untuk serah terima barang",

      secProjectsHeading: "Proyek Lainnya",
      secProjectsDesc: "Koleksi proyek yang dibangun untuk keperluan akademik dan kebutuhan praktis.",
      p1Title: "Sistem Pengelolaan Stok Gudang",
      p1Role: "Pengembang Backend",
      p1Desc: "Sistem backend untuk mengelola stok gudang. Mencatat setiap mutasi barang masuk dan keluar, serta menggunakan transaksi basis data untuk menjaga akurasi stok saat pembaruan bersamaan.",
      p1NoteLabel: "Catatan Teknis:",
      p1Note: "Fokus pada konsistensi data dan kontrol konkurensi di Laravel dan PostgreSQL.",

      p2Title: "Sistem Penanganan Komplain Bandara",
      p2Role: "Backend & Logika Rute",
      p2Desc: "Platform web untuk menerima keluhan fasilitas dan meneruskannya ke tim lapangan yang sesuai berdasarkan jenis laporan dan jadwal shift kerja.",
      p2NoteLabel: "Catatan Teknis:",
      p2Note: "Mengembangkan alokasi tiket otomatis dan pelacakan status penanganan di Laravel.",

      p3Title: "EcoZyne",
      p3Role: "Pengembang Backend & API",
      p3Desc: "Aplikasi mobile dan backend untuk pengumpulan sampah organik, pemantauan fermentasi eco-enzyme, dan sistem poin reward.",
      p3NoteLabel: "Catatan Teknis:",
      p3Note: "Membangun REST API dan buku besar transaksi poin di Laravel.",

      p4Title: "Smart Breeding",
      p4Role: "Backend & Integrasi IoT",
      p4Desc: "Memadukan data sensor lingkungan dengan model machine learning Random Forest untuk memberikan rekomendasi pasangan perkawinan domba.",
      p4NoteLabel: "Catatan Teknis:",
      p4Note: "Menangani penyerapan data sensor dan menghubungkan model ke API backend.",

      secJourneyHeading: "Catatan Belajar",
      secJourneyDesc: "Topik dan konsep teknis yang sedang saya pelajari secara mendalam.",
      j1Topic: "Go",
      j1Title: "Go & Konkurensi",
      j1Text: "Mempelajari goroutine, channel, dan context pada Go untuk membangun layanan backend yang cepat dan hemat memori.",
      j2Topic: "Basis Data",
      j2Title: "PostgreSQL & Optimalisasi Kueri",
      j2Text: "Mempelajari struktur indeks (B-Tree, GIN), membaca hasil EXPLAIN kueri, dan memahami tingkat isolasi transaksi.",
      j3Topic: "Infrastruktur",
      j3Title: "Linux & Docker",
      j3Text: "Mengelola server Ubuntu VPS, konfigurasi lingkungan Docker Compose, pengaturan Nginx, dan otomatisasi deployment.",
      j4Topic: "Desain Perangkat Lunak",
      j4Title: "Arsitektur Aplikasi",
      j4Text: "Menulis kode yang terstruktur dengan memisahkan logika bisnis dari kerangka kerja dan menyertakan tes otomatis.",

      secEduHeading: "Pendidikan",
      eduInstitution: "Politeknik Negeri Batam",
      eduMajor: "Teknologi Rekayasa Perangkat Lunak",
      eduSummary: "Program Sarjana Terapan berfokus pada rekayasa perangkat lunak, perancangan basis data, jaringan komputer, dan algoritma.",
      eduYears: "2024 — Sekarang",

      secContactHeading: "Mari berdiskusi untuk proyek atau kolaborasi.",
      contactText: "Silakan hubungi saya untuk pertanyaan, diskusi teknis, atau peluang kerja sama.",
      emailLabel: "Email",
      githubLabel: "GitHub",
      linkedinLabel: "LinkedIn",
      copyEmail: "Salin",
      copiedEmail: "Disalin",
      openLink: "Buka ↗",

      footerText: "Gabriel Vivaldi Panjaitan",
      themeToggleAria: "Ganti tema",
      langSwitchAria: "Pilih bahasa"
    }
  };

  // -------------------------------------------------------------------------
  // 2. Theme Management (Default: Light Mode)
  // -------------------------------------------------------------------------
  const themeToggle = document.getElementById('themeToggle');
  const storedTheme = localStorage.getItem('portfolio_theme');

  function applyTheme(isDark) {
    if (isDark) {
      document.body.classList.add('dark');
      localStorage.setItem('portfolio_theme', 'dark');
    } else {
      document.body.classList.remove('dark');
      localStorage.setItem('portfolio_theme', 'light');
    }
  }

  if (storedTheme === 'dark') {
    applyTheme(true);
  } else {
    applyTheme(false);
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', function() {
      const willBeDark = !document.body.classList.contains('dark');
      applyTheme(willBeDark);
      trackEvent('theme_toggle', { to: willBeDark ? 'dark' : 'light' });
    });
  }

  // -------------------------------------------------------------------------
  // 3. Language Switcher (i18n)
  // -------------------------------------------------------------------------
  const langButtons = document.querySelectorAll('[data-lang-choice]');
  const textNodes = document.querySelectorAll('[data-i18n]');
  const ariaNodes = document.querySelectorAll('[data-i18n-aria]');

  const metaTitleEl = document.getElementById('metaTitle');
  const metaDescEl = document.getElementById('metaDescription');
  const ogTitleEl = document.getElementById('ogTitle');
  const ogDescEl = document.getElementById('ogDescription');
  const twitterTitleEl = document.getElementById('twitterTitle');
  const twitterDescEl = document.getElementById('twitterDescription');

  function applyLanguage(lang) {
    const selectedLang = (lang === 'id') ? 'id' : 'en';
    const dict = i18n[selectedLang];

    textNodes.forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    ariaNodes.forEach(el => {
      const key = el.getAttribute('data-i18n-aria');
      if (dict[key] !== undefined) {
        el.setAttribute('aria-label', dict[key]);
      }
    });

    langButtons.forEach(btn => {
      const choice = btn.getAttribute('data-lang-choice');
      btn.setAttribute('aria-pressed', choice === selectedLang ? 'true' : 'false');
    });

    document.documentElement.lang = selectedLang;

    if (metaTitleEl) metaTitleEl.textContent = dict.metaTitle;
    if (metaDescEl) metaDescEl.setAttribute('content', dict.metaDesc);
    if (ogTitleEl) ogTitleEl.setAttribute('content', dict.metaTitle);
    if (ogDescEl) ogDescEl.setAttribute('content', dict.ogDesc);
    if (twitterTitleEl) twitterTitleEl.setAttribute('content', dict.metaTitle);
    if (twitterDescEl) twitterDescEl.setAttribute('content', dict.ogDesc);

    localStorage.setItem('portfolio_lang', selectedLang);
  }

  const storedLang = localStorage.getItem('portfolio_lang') || 'en';
  applyLanguage(storedLang);

  langButtons.forEach(btn => {
    btn.addEventListener('click', function() {
      const chosenLang = this.getAttribute('data-lang-choice');
      applyLanguage(chosenLang);
      trackEvent('lang_switch', { to: chosenLang });
    });
  });

  // -------------------------------------------------------------------------
  // 4. Mobile Navigation Toggle
  // -------------------------------------------------------------------------
  const navToggle = document.getElementById('mobileNavToggle');
  const siteNav = document.getElementById('siteNav');
  const navLinks = document.querySelectorAll('.nav-link');

  if (navToggle && siteNav) {
    navToggle.addEventListener('click', function() {
      const isOpen = siteNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    navLinks.forEach(link => {
      link.addEventListener('click', function() {
        siteNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && siteNav.classList.contains('open')) {
        siteNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // -------------------------------------------------------------------------
  // 5. Active Nav Spy
  // -------------------------------------------------------------------------
  const observedSections = document.querySelectorAll('section[id], header[id]');
  if ('IntersectionObserver' in window && observedSections.length > 0) {
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const currentId = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href === '#' + currentId) {
              link.classList.add('active');
            } else {
              link.classList.remove('active');
            }
          });
        }
      });
    }, {
      rootMargin: '-30% 0px -60% 0px',
      threshold: 0
    });

    observedSections.forEach(section => navObserver.observe(section));
  }

  // -------------------------------------------------------------------------
  // 6. Interaction Tracking
  // -------------------------------------------------------------------------
  function trackEvent(eventName, payload) {
    if (window.console && typeof window.console.info === 'function') {
      window.console.info('[Interaction]', eventName, payload || {});
    }
  }

  document.addEventListener('click', function(e) {
    const target = e.target.closest('[data-track]');
    if (!target) return;

    const eventName = target.getAttribute('data-track');
    const label = target.getAttribute('data-track-label') || target.textContent.trim();
    const href = target.getAttribute('href');

    trackEvent(eventName, {
      label: label,
      href: href || null
    });
  });

  // -------------------------------------------------------------------------
  // 7. Email Copy Helper
  // -------------------------------------------------------------------------
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', function(e) {
      e.preventDefault();
      const email = 'gabrielvivaldi07@email.com';
      const originalText = copyEmailBtn.textContent;
      const currentLang = document.documentElement.lang || 'en';
      const copiedText = i18n[currentLang] ? i18n[currentLang].copiedEmail : 'Copied';

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(() => {
          copyEmailBtn.textContent = copiedText;
          setTimeout(() => {
            copyEmailBtn.textContent = originalText;
          }, 2000);
        }).catch(() => {
          window.location.href = 'mailto:' + email;
        });
      } else {
        window.location.href = 'mailto:' + email;
      }
      trackEvent('copy_email', { email: email });
    });
  }

})();
