import { PortalItem, UserMember } from '../types';

export const INITIAL_USERS: UserMember[] = [
  {
    id: 'usr_1',
    email: 'arraazza.id@gmail.com',
    name: 'Arraazza Member',
    role: 'ANGGOTA',
    status: 'Aktif',
    registeredAt: '2026-01-15'
  },
  {
    id: 'usr_2',
    email: 'admin@arradigital.com',
    name: 'ARRA Admin',
    role: 'ADMIN',
    status: 'Aktif',
    registeredAt: '2026-01-01'
  },
  {
    id: 'usr_3',
    email: 'member.premium@gmail.com',
    name: 'Member Premium',
    role: 'VIP',
    status: 'Aktif',
    registeredAt: '2026-02-10'
  }
];

export const INITIAL_ITEMS: PortalItem[] = [
  // Video Tutorials
  {
    id: 'item_1',
    title: 'TUTORIAL MEMBUAT APLIKASI WEB APP GOOGLE APPS SCRIPT',
    description: 'Panduan lengkap langkah demi langkah membuat Web App modern dengan Google Apps Script dan Tailwind CSS.',
    category: 'Video Tutorial',
    type: 'video',
    url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    youtubeId: 'dQw4w9WgXcQ',
    badgeText: 'Terpopuler',
    accessRole: 'ANGGOTA',
    createdAt: '2026-07-20',
    clickCount: 142
  },
  {
    id: 'item_2',
    title: 'TUTORIAL MEMBUAT BUKU TAMU DIGITAL TERINTEGRASI',
    description: 'Cara mudah membuat form buku tamu digital dengan foto dan simpan otomatis ke Google Sheet.',
    category: 'Video Tutorial',
    type: 'video',
    url: 'https://www.youtube.com/watch?v=L_LUpnjgPso',
    youtubeId: 'L_LUpnjgPso',
    badgeText: 'Baru',
    accessRole: 'ANGGOTA',
    createdAt: '2026-07-22',
    clickCount: 89
  },
  {
    id: 'item_3',
    title: 'TUTORIAL MEMBUAT PORTAL UJIAN ONLINE MULTI USER',
    description: 'Sistem portal ujian online gratis berbasis Google Apps Script dengan timer dan penilaian otomatis.',
    category: 'Video Tutorial',
    type: 'video',
    url: 'https://www.youtube.com/watch?v=3JZ_D3ELwOQ',
    youtubeId: '3JZ_D3ELwOQ',
    badgeText: 'Rekomendasi',
    accessRole: 'ANGGOTA',
    createdAt: '2026-07-25',
    clickCount: 210
  },
  {
    id: 'item_4',
    title: 'AUTENTIKASI LOGIN EMAIL TERDAFTAR DI GOOGLE APPS SCRIPT',
    description: 'Teknik validasi email terdaftar dari Google Sheet untuk membatasi hak akses Web App.',
    category: 'Video Tutorial',
    type: 'video',
    url: 'https://www.youtube.com/watch?v=fJ9rUzIMcZQ',
    youtubeId: 'fJ9rUzIMcZQ',
    accessRole: 'ANGGOTA',
    createdAt: '2026-07-26',
    clickCount: 95
  },
  {
    id: 'item_5',
    title: 'CARA MEMBUAT BOT WHATSAPP AUTO RESPONSE VIA GOOGLE SPREADSHEET',
    description: 'Otomatisasi pengiriman notifikasi WhatsApp dari data baru di Google Sheet.',
    category: 'Video Tutorial',
    type: 'video',
    url: 'https://www.youtube.com/watch?v=V-_O7nl0IiU',
    youtubeId: 'V-_O7nl0IiU',
    accessRole: 'ANGGOTA',
    createdAt: '2026-07-27',
    clickCount: 178
  },

  // Tools
  {
    id: 'item_6',
    title: 'TOOL MEMBUAT PROMPT AI APPS SCRIPT',
    description: 'Generator prompt AI siap pakai untuk membantu Anda coding Google Apps Script dengan cepat dan akurat.',
    category: 'Tools',
    type: 'link',
    url: 'https://arradigital.com/tools/prompt-generator',
    badgeText: 'Pro Tool',
    accessRole: 'ANGGOTA',
    createdAt: '2026-07-10',
    clickCount: 320
  },
  {
    id: 'item_7',
    title: '🚀 APPS SCRIPT PROMPT GENERATOR 🚀',
    description: 'Aplikasi pembantu membuat struktur data JSON, HTML template, dan fungsi DoGet DoPost otomatis.',
    category: 'Tools',
    type: 'link',
    url: 'https://arradigital.com/tools/gas-prompt-gen',
    badgeText: 'Update 2026',
    accessRole: 'ANGGOTA',
    createdAt: '2026-07-15',
    clickCount: 280
  },
  {
    id: 'item_8',
    title: '🚀 GAS WEBAPP BUILDER 🚀',
    description: 'Tool visual builder untuk menyusun komponen Web App Apps Script tanpa ribet ketik sintaks CSS.',
    category: 'Tools',
    type: 'link',
    url: 'https://arradigital.com/tools/gas-builder',
    badgeText: 'Hot',
    accessRole: 'ANGGOTA',
    createdAt: '2026-07-18',
    clickCount: 450
  },
  {
    id: 'item_9',
    title: 'AUTO FORM RESPONDER & CERTIFICATE GENERATOR',
    description: 'Alat otomatis pembuat sertifikat PDF dari Google Form dan langsung terkirim ke Email.',
    category: 'Tools',
    type: 'link',
    url: 'https://arradigital.com/tools/cert-gen',
    accessRole: 'ANGGOTA',
    createdAt: '2026-07-21',
    clickCount: 190
  },

  // Bonus
  {
    id: 'item_10',
    title: 'PRODUK DIGITAL SIAP JUAL (PLR & MRR PACKAGE)',
    description: 'Akses kumpulan 100+ file produk digital siap jual lengkap dengan lisensi dan halaman penawaran.',
    category: 'Bonus',
    type: 'link',
    url: 'https://www.digitalprodukne1indonesia.my.id/0813316613',
    badgeText: 'Bonus Eksklusif',
    accessRole: 'ANGGOTA',
    createdAt: '2026-07-01',
    clickCount: 512
  },
  {
    id: 'item_11',
    title: 'ENSIKLOPEDI ISLAMI & KUMPULAN APPS SCRIPT TEMPLATE',
    description: 'Portal referensi lengkap ensiklopedia islami digital plus 20+ template source code Google Apps Script.',
    category: 'Bonus',
    type: 'link',
    url: 'https://sites.google.com/view/produkdigitaltemaislami',
    badgeText: 'Spesial Member',
    accessRole: 'ANGGOTA',
    createdAt: '2026-07-05',
    clickCount: 390
  }
];
