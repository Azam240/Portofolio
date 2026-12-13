export type SocialKey = 'github' | 'linkedin' | 'instagram' | 'email' | 'whatsapp'
export type Social = { label: string; icon: SocialKey; url: string }
export type Project = {
  id: string
  number: string
  title: string
  description: string
  categories: string[]
  tools: string[]
  demoUrl: string
  githubUrl: string
  image?: string
  visual: 'presensi' | 'kkn' | 'scantura' | 'bookshelf'
}

// Semua informasi pribadi dan tautan disimpan di sini agar mudah diperbarui.
// Isi string URL yang kosong ketika tautan asli sudah tersedia.
export const portfolioData = {
  personal: {
    name: 'Muhammad Azam Muttaqin',
    firstName: 'Azam',
    role: 'Mahasiswa Informatika',
    headline: 'System Analysis, Web Development & IT Infrastructure',
    location: 'Yogyakarta, Indonesia',
    availability: 'Portofolio',
    profileImage: '/images/Profile.png',
    about:
      'Saya adalah mahasiswa Informatika yang tertarik pada bagaimana teknologi dapat menyelesaikan kebutuhan nyata. Saya senang menjembatani ide dan implementasi melalui analisis kebutuhan sistem, perancangan solusi, serta pengembangan web yang fungsional.',
    aboutSecond:
      'Di luar pengembangan, saya terus memperdalam dasar infrastruktur dan keamanan jaringan. Pengalaman di organisasi juga membentuk cara saya bekerja: terstruktur dalam administrasi, terbuka dalam komunikasi, dan nyaman berkoordinasi bersama tim.',
  },
socials: [
    { label: 'GitHub', icon: 'github', url: 'https://github.com/Azam240' },
    {
      label: 'Instagram',
      icon: 'instagram',
      url: 'https://www.instagram.com/azmmuttaqin?fqnt=MWM0dWV4ODRveG5mdg==',
    },
    {
      label: 'Email',
      icon: 'email',
      url: 'https://mail.google.com/mail/?view=cm&fs=1&to=azammuttaqin172@gmail.com',
    },
    { label: 'WhatsApp', icon: 'whatsapp', url: 'https://wa.me/6287761080886' },
  ] as Social[],
  languages: [
    { name: 'Indonesia', level: 'Native', percentage: 100 },
    { name: 'Arab', level: 'Lancar', percentage: 84 },
    { name: 'Inggris', level: 'Pemahaman Pasif / Dasar Lisan', percentage: 52 },
  ],
  skills: [
    {
      number: '01',
      icon: 'workflow',
      title: 'Analisis & Perancangan Sistem',
      description: 'Mengurai kebutuhan menjadi rancangan sistem yang jelas dan terstruktur.',
      items: [
        'Use Case',
        'DFD',
        'ERD',
        'Flowchart',
        'Draw.io',
        'PlantUML',
        'Agile',
        'Dokumentasi Sistem',
      ],
    },
    {
      number: '02',
      icon: 'code',
      title: 'Pengembangan Web & Tools',
      description: 'Membangun pengalaman digital yang fungsional dan mudah digunakan.',
      items: ['React.js', 'Laravel', 'Node.js', 'Git / GitHub', 'VS Code', 'Lighthouse'],
    },
    {
      number: '03',
      icon: 'network',
      title: 'Jaringan & Keamanan Dasar',
      description: 'Memahami fondasi infrastruktur dan pendekatan keamanan digital.',
      items: [
        'Dasar Jaringan Komputer',
        'Troubleshooting Hardware / Software',
        'Analisis Keamanan Siber',
      ],
    },
    {
      number: '04',
      icon: 'users',
      title: 'Administrasi & Kolaborasi',
      description: 'Menjaga proses kerja tim tetap tertata dan berjalan efektif.',
      items: ['Microsoft Word / Excel', 'Mendeley', 'Administrasi Kesekretariatan'],
    },
  ],
  projectFilters: ['Semua', 'System Analysis', 'Web Dev', 'Mobile Dev', 'Web Audit', 'Performance'],
  projects: [
    {
      id: 'presensi',
      number: '01',
      title: 'Sistem Informasi Presensi & Manajemen Pemuda KKN',
      description:
        'Sistem presensi digital berbasis QR Code dan web yang dikembangkan untuk mendukung pencatatan kehadiran serta manajemen kegiatan pemuda Karang Taruna di Padukuhan Ngaliyan.',
      categories: ['System Analysis', 'Web Dev'],
      tools: ['React.js', 'QR Code', 'Agile', 'Karang Taruna Ngaliyan'],
      demoUrl: 'https://www.absensikartarngaliyan.my.id/',
      githubUrl: 'https://github.com/Azam240/absensi-karangtaruna-frontend',
      image: '/images/project-presensi.jpeg',
      visual: 'presensi',
    },
    {
      id: 'scantura',
      number: '02',
      title: 'Scantura – Web Auditing Tool',
      description:
        'Alat bantu audit website untuk mengevaluasi performa dan menemukan ruang perbaikan pengalaman web.',
      categories: ['Web Audit', 'Performance'],
      tools: ['Lighthouse'],
      demoUrl: 'https://github.com/Azam240/Scantura-UAS',
      githubUrl: 'https://github.com/Azam240/Scantura-UAS',
      image: '/images/project-scantura.jpeg',
      visual: 'scantura',
    },
    {
      id: 'bookshelf',
      number: '03',
      title: 'Bookshelf App – Manajemen Koleksi Buku Android',
      description:
        'Aplikasi mobile Android untuk mencatat, mengelompokkan, dan memantau progres bacaan buku secara terstruktur dengan penyimpanan lokal.',
      categories: ['Mobile Dev', 'System Analysis'],
      tools: ['Kotlin', 'Android Studio', 'SQLite / Room'],
      demoUrl: 'https://github.com/Azam240/BookshelfApp',
      githubUrl: 'https://github.com/Azam240/BookshelfApp',
      image: '/images/project-bookshelf.jpeg',
      visual: 'bookshelf',
    },
  ] as Project[],
  experiences: [
    {
      period: '2024 — 2026',
      title: 'Sekretaris HIMATIKA',
      organization: 'Himpunan Mahasiswa Informatika',
      description:
        'Mengelola administrasi kesekretariatan, surat-menyurat, notulensi, dan pengarsipan; sekaligus mendukung koordinasi berbagai program kerja.',
      tags: ['Administrasi', 'Koordinasi'],
    },
    {
      period: 'KKN',
      title: 'Koordinator Desa',
      organization: 'Padukuhan Ngaliyan',
      description:
        'Mengoordinasikan kerja lintas divisi, mempresentasikan program dalam Musrenbang, dan membangun komunikasi bersama RW 1–3.',
      tags: ['Kepemimpinan', 'Komunikasi'],
    },
    {
      period: 'Organisasi',
      title: 'Panitia Open Recruitment',
      organization: 'Himpunan Mahasiswa',
      description:
        'Mendukung alur seleksi dan pemetaan kandidat lintas angkatan untuk proses rekrutmen yang lebih tertata.',
      tags: ['Seleksi', 'Kolaborasi'],
    },
  ],
}