import { ReactNode } from 'react';

export type Locale = 'en' | 'id';

const en = {
  nav: {
    home: 'Home',
    about: 'About',
    services: 'Services',
    works: 'Works',
    contactMe: 'Contact Me',
  },
  hero: {
    titleA: 'FULLSTACK DEVELOPER',
    titleB: 'WEB, MOBILE & DESKTOP',
    greeting: (
      <>
        Hi, I&#39;m <strong>Muhammad Mizan Al Mujadid</strong>. I specialize in building end-to-end digital solutions, from robust Web Systems and high-performance Mobile Apps (Flutter) to seamless Desktop Applications.
      </>
    ) as ReactNode,
    startAProject: 'Start A Project',
    viewMyWork: 'View My Work',
  },
  about: {
    label: '/ About Me',
    heading: 'SCALABLE SOLUTIONS ACROSS ALL PLATFORMS',
    paragraph:
      "I am a Fullstack Developer dedicated to creating high-performance applications. Whether it's a complex web system, a cross-platform mobile app, or a native desktop solution, I build with a focus on stability and scalability.",
    contactMe: 'Contact Me',
    card1Title: 'Architected for Growth',
    card1Body:
      'Every line of code is written with scalability in mind, ensuring your application can handle growth from day one.',
    card2Title: 'Cross-Platform Excellence',
    card2Body:
      'Specializing in Flutter for mobile and robust frameworks for web and desktop, I deliver a consistent experience everywhere.',
    card3Title: 'End-to-End Delivery',
    card3Body:
      'From database architecture to the final UI, I handle the entire development lifecycle to ensure a cohesive product.',
  },
  works: {
    label: '/ My Works',
    heading: 'SELECTED WORK, BUILT WITH PURPOSE',
    paragraph:
      "A snapshot of projects I've designed and developed through structured collaboration. Each work reflects real needs, clear goals, and thoughtful execution.",
    viewMyWork: 'View My Work',
    viewCaseStudy: 'View Case Study',
    seeMoreWork: 'See More Work',
    portfolioBrand: 'MIZAN PORTFOLIO',
  },
  services: {
    label: '/ My Services',
    heading: 'FULLSTACK DEVELOPMENT TAILORED TO YOUR NEEDS',
    paragraph:
      'I provide comprehensive development services across web, mobile, and desktop environments.',
    exploreServices: 'Explore My Services',
    card1Title: 'Web Development',
    card1Sub1: 'Advanced Web Systems',
    card1Body1:
      'Building scalable, secure, and maintainable web applications using modern fullstack technologies.',
    card1Sub2: 'API & Backend Architecture',
    card1Body2:
      'Designing robust server-side logic and database structures to power high-traffic applications.',
    card2Title: 'Mobile App Development',
    card2Sub1: 'Flutter Specialist',
    card2Body1:
      'Expertise in creating high-performance, beautiful mobile apps for iOS and Android using a single codebase.',
    card2Sub2: 'Native Performance',
    card2Body2:
      'Ensuring smooth interactions and lightning-fast speeds that feel native to every device.',
    card3Title: 'Desktop & Quality',
    card3Sub1: 'Desktop Applications',
    card3Body1:
      'Extending your reach to Windows, macOS, and Linux with powerful and integrated desktop solutions.',
    card3Sub2: 'QA & Maintenance',
    card3Body2:
      'Rigorous testing and ongoing support to keep your products running flawlessly long after launch.',
  },
  why: {
    label: '/ Why Me',
    heading: 'BUILT AS A LONG-TERM PARTNER, NOT JUST A VENDOR',
    paragraph:
      'I work closely with your team to design and develop digital products that are clear, scalable, and ready to grow with your business.',
    workWithMe: 'Work With Me',
    bento1Tag: 'Primary Value',
    bento1Title: 'End-to-end ownership',
    bento1Body:
      'From early discovery to delivery, I handle the full design and development process. This keeps decisions aligned and reduces handoff friction, ensuring your vision is realized exactly as intended without compromise.',
    bento2Tag: 'Process',
    bento2Title: 'Structured and transparent',
    bento2Body:
      "My workflow is clear at every stage. You always know what's happening, what's next, and why it matters.",
    bento3Tag: 'Culture',
    bento3Title: 'Collaborative',
    bento3Body: 'I work as an extension of your team. Alignment is built-in.',
    bento4Tag: 'Engineering',
    bento4Title: 'Built for maintainability',
    bento4Body:
      'I focus on solutions that are practical to maintain and scale. This helps you move forward without rework.',
    bento5Tag: 'Quality',
    bento5Title: 'Performance First',
    bento5Body: 'Optimized for speed and high-efficiency across all platforms.',
    bento6Tag: 'Philosophy',
    bento6Title: 'Custom-Tailored Solutions',
    bento6Body:
      "I don't believe in one-size-fits-all. Every project is built from the ground up to solve your specific challenges.",
  },
  cta: {
    label: '/ Contact',
    line1: 'DESIGN INFORMS DEVELOPMENT.',
    line2: 'DEVELOPMENT SHARPENS DESIGN.',
    line3: "THAT'S HOW I DELIVER PRODUCTS WITH PURPOSE AND PRECISION.",
  },
  contactForm: {
    fullName: 'Full Name *',
    fullNamePlaceholder: 'John Doe',
    email: 'Email Address *',
    emailPlaceholder: 'john@example.com',
    subject: 'Subject',
    subjectPlaceholder: 'How can I help you?',
    message: 'Message *',
    messagePlaceholder: 'Tell me about your project...',
    send: 'Send Message',
    sending: 'Sending...',
    error: 'Something went wrong. Please try again.',
    successTitle: 'Message Sent!',
    successBody:
      "Thank you for reaching out. I'll get back to you as soon as possible.",
    sendAnother: 'Send Another Message',
  },
  footer: {
    description:
      'I design and build digital products through a structured, collaborative process, helping you turn ideas into reliable, scalable solutions.',
    explore: 'Explore',
    aboutMe: 'About Me',
    myWorks: 'My Works',
    whyMe: 'Why Me',
    myServices: 'My Services',
    services: 'Services',
    webDevelopment: 'Web Development',
    mobileApp: 'Mobile App',
    desktopApplications: 'Desktop Applications',
    apiBackend: 'API & Backend Architecture',
    fullstackSolutions: 'Fullstack Solutions',
    qaMaintenance: 'QA & Maintenance',
    contactMe: 'Contact Me',
    email: 'Email',
    whatsapp: 'WhatsApp',
    previewCV: 'Preview CV',
    cvComingSoon: 'CV coming soon...',
    followMe: 'Follow Me',
    rights: 'All rights reserved.',
  },
  projects: {
    archiveLabel: 'Archive / {count} Projects',
    titlePart1: 'Curated ',
    titleHighlighted1: 'Works',
    titleMiddle: ' & Digital ',
    titleHighlighted2: 'Experiments',
    paragraph:
      'Exploring the intersection of design and technology through full-stack development and creative coding.',
  },
  gallery: {
    all: 'All',
    web: 'Web',
    mobile: 'Mobile',
    uiux: 'UI/UX',
    empty: 'No projects found in this category.',
  },
  card: {
    viewProject: 'View Project',
    noImage: 'No Image Available',
  },
  project: {
    backToArchive: 'Back to Archive',
    background: 'Project Background',
    overview: 'Overview & Goals',
    deepDive: 'Technical Deep-Dive',
    showcase: 'Showcase',
    interfaceExploration: 'Interface Exploration',
    details: 'Project Details',
    timeline: 'Timeline',
    role: 'My Role',
    client: 'Client',
    livePreview: 'Live Preview',
    sourceCode: 'Source Code',
    nextSteps: 'Next Steps',
    continueExploring: 'Continue Exploring',
    viewFullArchive: 'View Full Archive',
  },
  notFound: {
    title: "Oops! You're lost in the void.",
    body: "The page you are looking for doesn't exist, has been moved, or is temporarily unavailable. Let's get you back on track.",
    backHome: 'Back to Home',
  },
  common: {
    previewCV: 'Preview CV',
    openInNewTab: 'Open in new tab',
    close: 'Close',
    ongoing: 'ONGOING',
  },
};

export type Dictionary = typeof en;

const id: Dictionary = {
  nav: {
    home: 'Beranda',
    about: 'Tentang',
    services: 'Layanan',
    works: 'Karya',
    contactMe: 'Hubungi Saya',
  },
  hero: {
    titleA: 'FULLSTACK DEVELOPER',
    titleB: 'WEB, MOBILE & DESKTOP',
    greeting: (
      <>
        Halo, saya <strong>Muhammad Mizan Al Mujadid</strong>. Saya berfokus membangun solusi digital end-to-end, mulai dari Web System yang tangguh, Mobile App (Flutter) berperforma tinggi, hingga Desktop Application yang mulus.
      </>
    ) as ReactNode,
    startAProject: 'Mulai Proyek',
    viewMyWork: 'Lihat Karya Saya',
  },
  about: {
    label: '/ Tentang Saya',
    heading: 'SOLUSI SKALABEL DI SEMUA PLATFORM',
    paragraph:
      'Saya adalah Fullstack Developer yang berdedikasi menciptakan aplikasi berperforma tinggi. Baik itu sistem web yang kompleks, aplikasi mobile lintas platform, maupun solusi desktop native, saya membangun dengan fokus pada stabilitas dan skalabilitas.',
    contactMe: 'Hubungi Saya',
    card1Title: 'Dirancang untuk Bertumbuh',
    card1Body:
      'Setiap baris kode ditulis dengan mempertimbangkan skalabilitas, memastikan aplikasi Anda siap menghadapi pertumbuhan sejak hari pertama.',
    card2Title: 'Keunggulan Lintas Platform',
    card2Body:
      'Berfokus pada Flutter untuk mobile dan framework tangguh untuk web serta desktop, saya memberikan pengalaman yang konsisten di semua tempat.',
    card3Title: 'Pengerjaan End-to-End',
    card3Body:
      'Dari arsitektur database hingga UI final, saya menangani seluruh siklus pengembangan untuk memastikan produk yang utuh dan konsisten.',
  },
  works: {
    label: '/ Karya Saya',
    heading: 'KARYA TERPILIH, DIBANGUN DENGAN TUJUAN',
    paragraph:
      'Gambaran singkat proyek-proyek yang saya desain dan kembangkan melalui kolaborasi terstruktur. Setiap karya mencerminkan kebutuhan nyata, tujuan yang jelas, dan eksekusi yang matang.',
    viewMyWork: 'Lihat Karya Saya',
    viewCaseStudy: 'Lihat Studi Kasus',
    seeMoreWork: 'Lihat Karya Lainnya',
    portfolioBrand: 'MIZAN PORTFOLIO',
  },
  services: {
    label: '/ Layanan Saya',
    heading: 'PENGEMBANGAN FULLSTACK SESUAI KEBUTUHAN ANDA',
    paragraph:
      'Saya menyediakan layanan pengembangan yang lengkap untuk lingkungan web, mobile, dan desktop.',
    exploreServices: 'Jelajahi Layanan Saya',
    card1Title: 'Pengembangan Web',
    card1Sub1: 'Sistem Web Tingkat Lanjut',
    card1Body1:
      'Membangun aplikasi web yang skalabel, aman, dan mudah dirawat dengan teknologi fullstack modern.',
    card1Sub2: 'Arsitektur API & Backend',
    card1Body2:
      'Merancang logika server-side dan struktur database yang tangguh untuk aplikasi dengan trafik tinggi.',
    card2Title: 'Pengembangan Mobile App',
    card2Sub1: 'Spesialis Flutter',
    card2Body1:
      'Keahlian menciptakan mobile app berperforma tinggi dan menawan untuk iOS dan Android dengan satu codebase.',
    card2Sub2: 'Performa Native',
    card2Body2:
      'Memastikan interaksi yang halus dan kecepatan secepat kilat yang terasa native di setiap perangkat.',
    card3Title: 'Desktop & Kualitas',
    card3Sub1: 'Aplikasi Desktop',
    card3Body1:
      'Memperluas jangkauan Anda ke Windows, macOS, dan Linux dengan solusi desktop yang powerful dan terintegrasi.',
    card3Sub2: 'QA & Pemeliharaan',
    card3Body2:
      'Pengujian yang ketat dan dukungan berkelanjutan agar produk Anda tetap berjalan sempurna lama setelah diluncurkan.',
  },
  why: {
    label: '/ Kenapa Saya',
    heading: 'DIBANGUN SEBAGAI MITRA JANGKA PANJANG, BUKAN SEKADAR VENDOR',
    paragraph:
      'Saya bekerja erat dengan tim Anda untuk merancang dan mengembangkan produk digital yang jelas, skalabel, dan siap tumbuh bersama bisnis Anda.',
    workWithMe: 'Bekerja Bersama Saya',
    bento1Tag: 'Nilai Utama',
    bento1Title: 'Kepemilikan end-to-end',
    bento1Body:
      'Dari discovery awal hingga delivery, saya menangani seluruh proses desain dan pengembangan. Ini menjaga keputusan tetap selaras dan mengurangi friksi serah terima, memastikan visi Anda terwujud persis seperti yang diharapkan tanpa kompromi.',
    bento2Tag: 'Proses',
    bento2Title: 'Terstruktur dan transparan',
    bento2Body:
      'Alur kerja saya jelas di setiap tahap. Anda selalu tahu apa yang terjadi, apa langkah selanjutnya, dan mengapa itu penting.',
    bento3Tag: 'Budaya',
    bento3Title: 'Kolaboratif',
    bento3Body: 'Saya bekerja sebagai perpanjangan tim Anda. Keselarasan sudah menjadi bawaan.',
    bento4Tag: 'Rekayasa',
    bento4Title: 'Dibangun untuk mudah dirawat',
    bento4Body:
      'Saya fokus pada solusi yang praktis untuk dirawat dan dikembangkan. Ini membantu Anda maju tanpa pekerjaan ulang.',
    bento5Tag: 'Kualitas',
    bento5Title: 'Performa Utama',
    bento5Body: 'Dioptimalkan untuk kecepatan dan efisiensi tinggi di semua platform.',
    bento6Tag: 'Filosofi',
    bento6Title: 'Solusi yang Disesuaikan',
    bento6Body:
      'Saya tidak percaya pada solusi seragam untuk semua orang. Setiap proyek dibangun dari nol untuk menyelesaikan tantangan spesifik Anda.',
  },
  cta: {
    label: '/ Kontak',
    line1: 'DESAIN MENJADI DASAR PENGEMBANGAN.',
    line2: 'PENGEMBANGAN MEMPERTAJAM DESAIN.',
    line3: 'DENGAN CARA ITULAH SAYA MENGHASILKAN PRODUK DENGAN TUJUAN DAN PRESISI.',
  },
  contactForm: {
    fullName: 'Nama Lengkap *',
    fullNamePlaceholder: 'Budi Santoso',
    email: 'Alamat Email *',
    emailPlaceholder: 'budi@contoh.com',
    subject: 'Subjek',
    subjectPlaceholder: 'Ada yang bisa saya bantu?',
    message: 'Pesan *',
    messagePlaceholder: 'Ceritakan tentang proyek Anda...',
    send: 'Kirim Pesan',
    sending: 'Mengirim...',
    error: 'Terjadi kesalahan. Silakan coba lagi.',
    successTitle: 'Pesan Terkirim!',
    successBody: 'Terima kasih sudah menghubungi. Saya akan membalas pesan Anda secepatnya.',
    sendAnother: 'Kirim Pesan Lain',
  },
  footer: {
    description:
      'Saya merancang dan membangun produk digital melalui proses yang terstruktur dan kolaboratif, membantu Anda mengubah ide menjadi solusi yang andal dan skalabel.',
    explore: 'Jelajahi',
    aboutMe: 'Tentang Saya',
    myWorks: 'Karya Saya',
    whyMe: 'Kenapa Saya',
    myServices: 'Layanan Saya',
    services: 'Layanan',
    webDevelopment: 'Pengembangan Web',
    mobileApp: 'Aplikasi Mobile',
    desktopApplications: 'Aplikasi Desktop',
    apiBackend: 'Arsitektur API & Backend',
    fullstackSolutions: 'Solusi Fullstack',
    qaMaintenance: 'QA & Pemeliharaan',
    contactMe: 'Hubungi Saya',
    email: 'Email',
    whatsapp: 'WhatsApp',
    previewCV: 'Pratinjau CV',
    cvComingSoon: 'CV segera hadir...',
    followMe: 'Ikuti Saya',
    rights: 'Seluruh hak cipta dilindungi.',
  },
  projects: {
    archiveLabel: 'Arsip / {count} Proyek',
    titlePart1: 'Karya ',
    titleHighlighted1: 'Terpilih',
    titleMiddle: ' & Eksperimen ',
    titleHighlighted2: 'Digital',
    paragraph:
      'Menjelajahi titik temu antara desain dan teknologi melalui full-stack development dan creative coding.',
  },
  gallery: {
    all: 'Semua',
    web: 'Web',
    mobile: 'Mobile',
    uiux: 'UI/UX',
    empty: 'Tidak ada proyek di kategori ini.',
  },
  card: {
    viewProject: 'Lihat Proyek',
    noImage: 'Tidak Ada Gambar',
  },
  project: {
    backToArchive: 'Kembali ke Arsip',
    background: 'Latar Belakang Proyek',
    overview: 'Gambaran Umum & Tujuan',
    deepDive: 'Detail Teknis',
    showcase: 'Galeri',
    interfaceExploration: 'Eksplorasi Antarmuka',
    details: 'Detail Proyek',
    timeline: 'Linimasa',
    role: 'Peran Saya',
    client: 'Klien',
    livePreview: 'Pratinjau Langsung',
    sourceCode: 'Kode Sumber',
    nextSteps: 'Langkah Selanjutnya',
    continueExploring: 'Lanjutkan Menjelajah',
    viewFullArchive: 'Lihat Arsip Lengkap',
  },
  notFound: {
    title: 'Ups! Anda tersesat di kehampaan.',
    body: 'Halaman yang Anda cari tidak ada, sudah dipindah, atau sedang tidak tersedia. Mari kembali ke jalur yang benar.',
    backHome: 'Kembali ke Beranda',
  },
  common: {
    previewCV: 'Pratinjau CV',
    openInNewTab: 'Buka di tab baru',
    close: 'Tutup',
    ongoing: 'BERJALAN',
  },
};

export const dictionaries: Record<Locale, Dictionary> = { en, id };
