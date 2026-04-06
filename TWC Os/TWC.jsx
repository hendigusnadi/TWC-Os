import React, { useState, useEffect, useReducer } from 'react';
import {
  ChevronDown, Menu, X, Bell, Settings, BarChart3, Wallet, CheckSquare,
  Calendar, Users, Target, TrendingUp, TrendingDown, AlertCircle, Eye,
  Plus, Filter, Download, Send, FileText, Repeat2, Clock, Circle,
  DollarSign, ArrowRight, ArrowUpRight, ArrowDownRight, Home, LogOut,
  Search, Database, Package, BookOpen, MapPin, QrCode, Clipboard, FolderOpen,
  Video, Image, File, Globe, Award, Flag, Milestone as MilestoneIcon, ChevronLeft, ChevronRight,
  Lock, Briefcase, Wifi, Zap, Droplets, ShoppingCart, CreditCard, Receipt, Building2, UserCheck,
  ClipboardList, ArrowUp, ArrowDown, Banknote, PackagePlus, RotateCcw, ThumbsUp, ThumbsDown, MessageSquare, Paperclip
} from 'lucide-react';
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis,
  CartesianGrid, Tooltip, Legend, ResponsiveContainer, StackedBarChart
} from 'recharts';

// Mock Data
const BRANDS = [
  { id: 'all', name: 'All Brands', color: '#6366f1' },
  { id: 'twc', name: 'TWC HQ', color: '#3b82f6' },
  { id: 'kelana', name: 'Kelana Discover', color: '#10b981' },
  { id: 'akar', name: 'Akar Jawi Kolektif', color: '#f59e0b' },
  { id: 'kids', name: 'WanderKids', color: '#ec4899' },
  { id: 'insan', name: 'Insan Kelana Tour & Travel', color: '#8b5cf6' },
  { id: 'lab', name: 'TWC Idea Lab', color: '#14b8a6' },
  { id: 'imanify', name: 'Imanify Club', color: '#f97316' },
];

const TEAM_MEMBERS = [
  { id: 1, name: 'Hendi Gusnadi', role: 'CEO', avatar: 'HG', color: '#3b82f6' },
  { id: 2, name: 'Reda Hidayatullah', role: 'CFO', avatar: 'RH', color: '#10b981' },
  { id: 3, name: 'Tian Prasetyawan', role: 'Creative Director', avatar: 'TP', color: '#f59e0b' },
  { id: 4, name: 'Gusti Ramadhan', role: 'Project Manager', avatar: 'GR', color: '#8b5cf6' },
  { id: 5, name: 'Bg Billy', role: 'Content Manager', avatar: 'BB', color: '#ec4899' },
  { id: 6, name: 'Maulana Ahmad', role: 'Designer', avatar: 'MA', color: '#14b8a6' },
  { id: 7, name: 'Kia Putri', role: 'Developer', avatar: 'KP', color: '#f97316' },
  { id: 8, name: 'Pandi Kusuma', role: 'Analyst', avatar: 'PK', color: '#ef4444' },
];

const mockFinanceData = {
  budgets: [
    { id: 1, name: 'Marketing Q2', period: 'Apr - Jun 2026', planned: 450000000, actual: 420000000, remaining: 30000000 },
    { id: 2, name: 'Event Travel', period: 'Apr 2026', planned: 80000000, actual: 82500000, remaining: -2500000 },
    { id: 3, name: 'Content Production', period: 'Q2 2026', planned: 200000000, actual: 145000000, remaining: 55000000 },
    { id: 4, name: 'Team Expansion', period: 'Q2 2026', planned: 150000000, actual: 75000000, remaining: 75000000 },
  ],
  bankAccounts: [
    { id: 1, code: '1101', name: 'Kas Utama', balance: -15466050 },
    { id: 2, code: '1102', name: 'Kas', balance: 0 },
    { id: 3, code: '1103', name: 'Bank BCA', balance: 0 },
    { id: 4, code: '1104', name: 'Bank Mandiri', balance: 0 },
    { id: 5, code: '1105', name: 'Bank BSI', balance: 0 },
  ],
  transactions: [
    { id: 1, date: '2025-11-18', description: '[Pop up Donut] Registrasi', consumer: 'Kenzie Rezvan', supplier: '', amount: 55000, type: 'income', category: 'Pop up Class', account: 'Kas Utama' },
    { id: 2, date: '2025-11-18', description: '[Pop up Donut] Registrasi', consumer: 'Daryna Ayu Humaira', supplier: '', amount: 55000, type: 'income', category: 'Pop up Class', account: 'Kas Utama' },
    { id: 3, date: '2025-11-18', description: '[Pop up Donut] Registrasi', consumer: 'Azka Athar', supplier: '', amount: 55000, type: 'income', category: 'Pop up Class', account: 'Kas Utama' },
    { id: 4, date: '2026-01-06', description: 'Registrasi TK-A Haikal', consumer: 'Bu Marleni', supplier: '', amount: 2500000, type: 'income', category: 'Registrasi', account: 'Kas Utama' },
    { id: 5, date: '2026-01-15', description: 'Seragam TK-A', consumer: 'Bu Marleni', supplier: '', amount: 300000, type: 'income', category: 'Biaya Seragam', account: 'Kas Utama' },
    { id: 6, date: '2025-08-11', description: 'Meeting w/ Fitri, Mau, Agus (School!)', consumer: '', supplier: '', amount: 103000, type: 'expense', category: 'Meeting', account: 'Kas Utama' },
    { id: 7, date: '2025-08-14', description: 'Beli Kurikulum & Bahan Pembelajaran', consumer: '', supplier: '', amount: 249000, type: 'expense', category: 'Media Pembelajaran', account: 'Kas Utama' },
    { id: 8, date: '2025-09-05', description: 'Gaji Bulanan September', consumer: '', supplier: 'Staf WanderKids', amount: 4075000, type: 'expense', category: 'Gaji Bulanan', account: 'Kas Utama' },
    { id: 9, date: '2025-10-10', description: 'Renovasi Ruang Kelas', consumer: '', supplier: 'Tukang', amount: 7249500, type: 'expense', category: 'Sarana Prasana Sekolah', account: 'Kas Utama' },
    { id: 10, date: '2025-11-01', description: 'Biaya Operasional November', consumer: '', supplier: '', amount: 3304400, type: 'expense', category: 'Biaya Operasional', account: 'Kas Utama' },
  ]
};

const chartOfAccounts = {
  neraca: [
    { code: '1101', name: 'Kas Utama', saldoDebit: 0, saldoKredit: 0 },
    { code: '1102', name: 'Kas', saldoDebit: 0, saldoKredit: 0 },
    { code: '1103', name: 'Bank BCA', saldoDebit: 0, saldoKredit: 0 },
    { code: '1104', name: 'Bank Mandiri', saldoDebit: 0, saldoKredit: 0 },
    { code: '1105', name: 'Bank BSI', saldoDebit: 0, saldoKredit: 0 },
    { code: '1106', name: 'Bank', saldoDebit: 0, saldoKredit: 0 },
  ],
  pendapatan: [
    { code: '4101', name: 'Pop up Class' },
    { code: '4102', name: 'Registrasi' },
    { code: '4103', name: 'Biaya Seragam' },
    { code: '4104', name: 'SPP' },
  ],
  biaya: [
    { code: '5101', name: 'Media Pembelajaran' },
    { code: '5102', name: 'Gaji Bulanan' },
    { code: '5103', name: 'Insentif/Bonus' },
    { code: '5104', name: 'Meeting' },
    { code: '5105', name: 'Sarana Prasana Sekolah' },
    { code: '5106', name: 'Biaya Operasional' },
    { code: '5107', name: 'Biaya Marketing Offline' },
    { code: '5108', name: 'Biaya Admin & Umum' },
    { code: '5109', name: 'Biaya Marketing Online' },
    { code: '5110', name: 'Biaya Perlengkapan' },
    { code: '5111', name: 'Penyusutan' },
  ]
};

const labaRugiData = {
  periode: '01 Januari 2026 - 31 Januari 2026',
  pendapatan: [
    { name: 'Pop up Class', amount: 1420000 },
    { name: 'Registrasi', amount: 5550000 },
    { name: 'Biaya Seragam', amount: 300000 },
    { name: 'SPP', amount: 0 },
  ],
  hpp: [
    { name: 'Media Pembelajaran', amount: 186000 },
    { name: 'Gaji Bulanan', amount: 1425000 },
    { name: 'Insentif/Bonus', amount: 0 },
    { name: 'Meeting', amount: 0 },
    { name: 'Sarana Prasana Sekolah', amount: 3132500 },
    { name: 'Biaya Operasional', amount: 0 },
    { name: 'Biaya Marketing Offline', amount: 0 },
    { name: 'Biaya Admin & Umum', amount: 843000 },
    { name: 'Biaya Marketing Online', amount: 0 },
    { name: 'Biaya Perlengkapan', amount: 0 },
    { name: 'Penyusutan', amount: 0 },
  ],
};

const neracaData = {
  periode: '01 Januari 2026 - 31 Januari 2026',
  aset: {
    lancar: [
      { name: 'Kas', amount: -15466050 },
      { name: 'Bank', amount: 0 },
      { name: 'Piutang Usaha', amount: 0 },
      { name: 'Piutang Karyawan', amount: 0 },
      { name: 'Perlengkapan', amount: 0 },
    ],
    tetap: [
      { name: 'Peralatan', amount: 0 },
      { name: 'Ak. Penyusutan Peralatan', amount: 0 },
      { name: 'Kendaraan', amount: 0 },
      { name: 'Ak. Penyusutan Kendaraan', amount: 0 },
    ]
  },
  kewajiban: {
    lancar: [
      { name: 'Hutang Usaha', amount: 0 },
      { name: 'Hutang Pajak', amount: 0 },
      { name: 'Pendapatan diterima dimuka', amount: 0 },
    ],
    ekuitas: [
      { name: 'Modal Disetor', amount: 0 },
      { name: 'Laba Ditahan', amount: 0 },
      { name: 'Laba Bersih Berjalan', amount: -10172000 },
      { name: 'Prive', amount: 0 },
    ]
  }
};

const laporanBulananData = [
  { bulan: 'Agustus', tahun: 2025, pendapatan: 0, pengeluaran: 5294050, laba: -5294050 },
  { bulan: 'September', tahun: 2025, pendapatan: 0, pengeluaran: 7075000, laba: -7075000 },
  { bulan: 'Oktober', tahun: 2025, pendapatan: 0, pengeluaran: 5188000, laba: -5188000 },
  { bulan: 'November', tahun: 2025, pendapatan: 2135000, pengeluaran: 2400000, laba: -265000 },
  { bulan: 'Desember', tahun: 2025, pendapatan: 4800000, pengeluaran: 3900000, laba: 900000 },
  { bulan: 'Januari', tahun: 2026, pendapatan: 7270000, pengeluaran: 5586500, laba: 1683500 },
  { bulan: 'Februari', tahun: 2026, pendapatan: 8500000, pengeluaran: 6200000, laba: 2300000 },
  { bulan: 'Maret', tahun: 2026, pendapatan: 9785000, pengeluaran: 7100000, laba: 2685000 },
];

const mockBrandMetrics = [
  { id: 'twc', name: 'TWC HQ', revenue: 125000000, expenses: 85000000, tasks: 12, activeContent: 8, budgetUsage: 72 },
  { id: 'kelana', name: 'Kelana Discover', revenue: 95000000, expenses: 62000000, tasks: 18, activeContent: 12, budgetUsage: 85 },
  { id: 'akar', name: 'Akar Jawi Kolektif', revenue: 75000000, expenses: 48000000, tasks: 14, activeContent: 9, budgetUsage: 78 },
  { id: 'kids', name: 'WanderKids', revenue: 65000000, expenses: 42000000, tasks: 10, activeContent: 6, budgetUsage: 68 },
  { id: 'insan', name: 'Insan Kelana Tour & Travel', revenue: 105000000, expenses: 72000000, tasks: 16, activeContent: 11, budgetUsage: 92 },
  { id: 'lab', name: 'TWC Idea Lab', revenue: 55000000, expenses: 38000000, tasks: 8, activeContent: 5, budgetUsage: 62 },
  { id: 'imanify', name: 'Imanify Club', revenue: 85000000, expenses: 58000000, tasks: 12, activeContent: 8, budgetUsage: 88 },
];

const monthLabels = {
  'Agustus': 'Ags', 'September': 'Sep', 'Oktober': 'Okt', 'November': 'Nov',
  'Desember': 'Des', 'Januari': 'Jan', 'Februari': 'Feb', 'Maret': 'Mar',
  'April': 'Apr', 'Mei': 'Mei', 'Juni': 'Jun', 'Juli': 'Jul'
};

const mockChartData = laporanBulananData.map(item => ({
  month: monthLabels[item.bulan],
  revenue: item.pendapatan / 1000000,
  expenses: item.pengeluaran / 1000000,
  laba: item.laba / 1000000
}));

const mockTaskData = [
  { id: 1, title: 'Design Logo Kelana Discover', brand: 'kelana', assignee: 6, priority: 'High', dueDate: '2026-04-05', status: 'Design', recurring: false },
  { id: 2, title: 'Edit Video: Travel Vlog #45', brand: 'kids', assignee: 5, priority: 'High', dueDate: '2026-04-06', status: 'Editing', recurring: false },
  { id: 3, title: 'Script Writing: Campaign Brief', brand: 'akar', assignee: 3, priority: 'Medium', dueDate: '2026-04-08', status: 'Script', recurring: false },
  { id: 4, title: 'Approve Reels Content Pack', brand: 'twc', assignee: 1, priority: 'Medium', dueDate: '2026-04-07', status: 'Design', recurring: false },
  { id: 5, title: 'Monthly Report Review', brand: 'insan', assignee: 2, priority: 'Low', dueDate: '2026-04-10', status: 'Not Started', recurring: true },
  { id: 6, title: 'Update Social Media Calendar', brand: 'imanify', assignee: 5, priority: 'Medium', dueDate: '2026-04-09', status: 'Not Started', recurring: false },
  { id: 7, title: 'Client Call: Budget Review', brand: 'kelana', assignee: 1, priority: 'High', dueDate: '2026-04-04', status: 'Done', recurring: false },
];

const notionContentData = [
  // Desain (Kia) board
  { id: 1, title: 'Open & Private Trip Pulau Lemukutan [Desain Baru]', board: 'Desain (Kia)', status: 'Ready to Post', kategori: 'Carousel', prioritas: 'High', uploadDate: '2026-04-05', project: 'Insan Kelana', done: false, catatan: '', driveLink: true, metrics: { reach: 0, impression: 0, like: 0, comment: 0, share: 0, save: 0 } },
  { id: 2, title: 'Wishlist sebelum 2026 selesai', board: 'Desain (Kia)', status: 'Ready to Post', kategori: 'Carousel', prioritas: 'High', uploadDate: '2026-04-04', project: 'Insan Kelana', done: true, catatan: '', driveLink: true, metrics: { reach: 0, impression: 0, like: 0, comment: 0, share: 0, save: 0 } },
  { id: 3, title: '[Promo] Sebutkan Bahase Budak Pontianak...', board: 'Desain (Kia)', status: 'Design', kategori: 'Reels / TikTok / Shorts', prioritas: 'High', uploadDate: '2026-04-07', project: 'Insan Kelana', done: false, catatan: '', driveLink: false, metrics: {} },
  { id: 4, title: 'Di umur segini sakit kepala terus...', board: 'Desain (Kia)', status: 'Design', kategori: 'Carousel', prioritas: 'Medium', uploadDate: '2026-04-08', project: 'Insan Kelana', done: false, catatan: '', driveLink: false, metrics: {} },
  { id: 5, title: 'Membuat Desain Profil WanderKids', board: 'Desain (Kia)', status: 'Post', kategori: 'Single Image', prioritas: 'High', uploadDate: '2026-01-31', project: 'WanderKids', done: true, catatan: '', driveLink: false, metrics: { reach: 1250, impression: 3400, like: 87, comment: 12, share: 5, save: 23 } },
  { id: 6, title: 'Membuat desain baru + Foto Nametag WanderKids', board: 'Desain (Kia)', status: 'Post', kategori: 'Branding', prioritas: 'High', uploadDate: '2026-02-15', project: 'WanderKids', done: true, catatan: '', driveLink: false, metrics: { reach: 800, impression: 2100, like: 45, comment: 6, share: 3, save: 12 } },

  // STIKARA board
  { id: 7, title: 'At Least — STIKARA', board: 'STIKARA', status: 'Not started', kategori: 'Carousel', prioritas: 'Low', uploadDate: '2026-04-10', project: 'STIKARA', done: false, catatan: '', driveLink: false, metrics: {} },
  { id: 8, title: 'Mengejar Pendaftaran Mahasiswa Baru STIKARA Sintang', board: 'STIKARA', status: 'Not started', kategori: 'Reels / TikTok / Shorts', prioritas: 'High', uploadDate: '2026-04-12', project: 'STIKARA', done: false, catatan: '', driveLink: false, metrics: {} },
  { id: 9, title: 'Desain Masa Depanmu di STIKARA', board: 'STIKARA', status: 'Not started', kategori: 'Carousel', prioritas: 'Medium', uploadDate: '2026-04-11', project: 'STIKARA', done: false, catatan: '', driveLink: false, metrics: {} },
  { id: 10, title: 'Jabatannya di Kampus Cukup Serem..', board: 'STIKARA', status: 'Script', kategori: 'Reels / TikTok / Shorts', prioritas: 'Medium', uploadDate: '2026-04-09', project: 'STIKARA', done: false, catatan: '', driveLink: false, metrics: {} },
  { id: 11, title: 'Tunggu aku Masuk STIKARA Nanti', board: 'STIKARA', status: 'Script', kategori: 'Reels / TikTok / Shorts', prioritas: 'Low', uploadDate: '2026-04-15', project: 'STIKARA', done: false, catatan: '', driveLink: false, metrics: {} },
  { id: 12, title: 'Satu-satunya di Kalimantan Barat!', board: 'STIKARA', status: 'Not started', kategori: 'Carousel', prioritas: 'Medium', uploadDate: '2026-04-14', project: 'STIKARA', done: false, catatan: '', driveLink: false, metrics: {} },
  { id: 13, title: 'Pengumuman Libur Idul Fitri', board: 'STIKARA', status: 'Post', kategori: 'Single Image', prioritas: 'High', uploadDate: '2026-03-25', project: 'STIKARA', done: true, catatan: '', driveLink: false, metrics: { reach: 2800, impression: 5600, like: 120, comment: 15, share: 34, save: 8 } },
  { id: 14, title: 'Selamat Menempuh UAS', board: 'STIKARA', status: 'Not started', kategori: 'Single Image', prioritas: 'Low', uploadDate: '2026-04-20', project: 'STIKARA', done: false, catatan: '', driveLink: false, metrics: {} },
  { id: 15, title: 'Hari Kartini', board: 'STIKARA', status: 'Script', kategori: 'Carousel', prioritas: 'Medium', uploadDate: '2026-04-21', project: 'STIKARA', done: false, catatan: '', driveLink: false, metrics: {} },

  // Konten (Pandi) board
  { id: 16, title: '"Seandainya engkau sadar…"', board: 'Konten (Pandi)', status: 'Design', kategori: 'Single Image', prioritas: 'Medium', uploadDate: '2026-02-15', project: 'Imanify Club', done: false, catatan: 'Jenis: Konten Desain (1 Slide)', driveLink: false, metrics: {} },
  { id: 17, title: '"Yang sholat aja celaka, apalagi yang gak sholat."', board: 'Konten (Pandi)', status: 'Editing', kategori: 'Carousel', prioritas: 'High', uploadDate: '2026-02-12', project: 'Imanify Club', done: false, catatan: 'Jenis: Konten Desain (Carousel Edukatif)', driveLink: false, metrics: {} },
  { id: 18, title: '"Dunia terlalu ramai, duduk di pangkuan sajadah dulu."', board: 'Konten (Pandi)', status: 'Ready to Post', kategori: 'Carousel', prioritas: 'High', uploadDate: '2026-02-22', project: 'Imanify Club', done: false, catatan: 'Jenis: Konten Desain (Carousel 7 Slide)', driveLink: false, metrics: {} },
  { id: 19, title: 'Remake Konten: "Child Grooming"', board: 'Konten (Pandi)', status: 'Post', kategori: 'Carousel', prioritas: 'High', uploadDate: '2026-02-10', project: 'Imanify Club', done: true, catatan: '', driveLink: false, metrics: { reach: 4500, impression: 9800, like: 234, comment: 45, share: 78, save: 56 } },
  { id: 20, title: 'Ternyata Takdir bisa di Nego loh!', board: 'Konten (Pandi)', status: 'Script', kategori: 'Carousel', prioritas: 'Medium', uploadDate: '2026-02-18', project: 'Imanify Club', done: false, catatan: '', driveLink: false, metrics: {} },
  { id: 21, title: '"Semakin hari semakin dekat. Aku kira kamu, ternyata Ramadan."', board: 'Konten (Pandi)', status: 'Design', kategori: 'Carousel', prioritas: 'Low', uploadDate: '2026-02-20', project: 'Imanify Club', done: false, catatan: 'Jenis: Konten Desain (2 Slide)', driveLink: false, metrics: {} },

  // Kultur Kelana board
  { id: 22, title: '3 hal menarik di kota kuching pada bulan ramadhan', board: 'Kultur Kelana', status: 'Script', kategori: 'Reels / TikTok / Shorts', prioritas: 'High', uploadDate: '2026-03-10', project: 'Kultur Kelana', done: false, catatan: '', driveLink: false, metrics: {} },
  { id: 23, title: 'Hari raya imlek', board: 'Kultur Kelana', status: 'Design', kategori: 'Carousel', prioritas: 'Medium', uploadDate: '2026-02-20', project: 'Kultur Kelana', done: false, catatan: '', driveLink: false, metrics: {} },
  { id: 24, title: 'Dibulan ramadhan, gimana respon si kecil?', board: 'Kultur Kelana', status: 'Not started', kategori: 'Reels / TikTok / Shorts', prioritas: 'Medium', uploadDate: '2026-03-05', project: 'WanderKids', done: false, catatan: '', driveLink: false, metrics: {} },

  // General board
  { id: 25, title: 'Open Call UMKM yang mau dikunjungi Kelana Rasa', board: 'General', status: 'Design', kategori: 'Single Image', prioritas: 'Medium', uploadDate: '2026-02-25', project: 'Kelana Borneo', done: false, catatan: '', driveLink: false, metrics: {} },
  { id: 26, title: 'Catat Tanggal Penting ini', board: 'General', status: 'Post', kategori: 'Carousel', prioritas: 'Low', uploadDate: '2026-02-16', project: 'Imanify Club', done: true, catatan: 'Jenis: Konten Desain (Carousel 2 Slide)', driveLink: false, metrics: { reach: 1800, impression: 4200, like: 98, comment: 22, share: 15, save: 30 } },
  { id: 27, title: '"Ingat sholat. Ingat sholat. Ingat sholat."', board: 'General', status: 'Ready to Post', kategori: 'Single Image', prioritas: 'Medium', uploadDate: '2026-02-24', project: 'Imanify Club', done: false, catatan: 'Jenis: Konten Desain (Single Slide)', driveLink: false, metrics: {} },
  { id: 28, title: 'Ucapan Isra\' Mi\'raj', board: 'General', status: 'Post', kategori: 'Single Image', prioritas: 'High', uploadDate: '2026-02-08', project: 'Imanify Club', done: true, catatan: '', driveLink: false, metrics: { reach: 3200, impression: 7100, like: 156, comment: 28, share: 42, save: 18 } },
  // New STIKARA items from latest Notion
  { id: 29, title: 'Dicari!!!', board: 'STIKARA', status: 'Not started', kategori: 'Single Image', prioritas: 'Low', uploadDate: '2026-04-11', project: 'STIKARA', done: false, catatan: 'https://www.instagram.com/p/DUZslyOEQ_Q/', driveLink: false, metrics: {} },
  { id: 30, title: 'Desain Masa Depanmu di STIKARA', board: 'STIKARA', status: 'Not started', kategori: 'Single Image', prioritas: 'Low', uploadDate: '2026-04-12', project: 'STIKARA', done: false, catatan: 'https://www.instagram.com/p/DOOAPfWAT-M/', driveLink: false, metrics: {} },
  { id: 31, title: 'Tunggu aku Masuk STIKARA Nanti', board: 'STIKARA', status: 'Not started', kategori: 'Single Image', prioritas: 'Medium', uploadDate: '2026-04-18', project: 'STIKARA', done: false, catatan: '', driveLink: false, metrics: {} },
  // New Konten (Pandi) - Imanify items
  { id: 32, title: 'Selamat datang bulan Al Quran', board: 'Konten (Pandi)', status: 'Not started', kategori: 'Carousel', prioritas: 'Medium', uploadDate: '2026-02-21', project: 'Imanify Club', done: false, catatan: '', driveLink: false, metrics: {} },
  { id: 33, title: 'Ramadhan yang (Masih) Terasa Hampa', board: 'Konten (Pandi)', status: 'Not started', kategori: 'Carousel', prioritas: 'Medium', uploadDate: '2026-02-22', project: 'Imanify Club', done: false, catatan: '', driveLink: false, metrics: {} },
  // New General board - Insan Kelana items
  { id: 34, title: 'Lemukutan Itu Dekat, Tapi Serasa Maldives', board: 'General', status: 'Not started', kategori: 'Carousel', prioritas: 'High', uploadDate: '2026-04-10', project: 'Insan Kelana', done: false, catatan: '', driveLink: false, metrics: {} },
  { id: 35, title: 'Kenapa Rame Lebih Seru', board: 'General', status: 'Not started', kategori: 'Carousel', prioritas: 'Medium', uploadDate: '2026-04-12', project: 'Insan Kelana', done: false, catatan: '', driveLink: false, metrics: {} },
  { id: 36, title: 'Jangan Lupa Bawa Ini', board: 'General', status: 'Not started', kategori: 'Carousel', prioritas: 'Medium', uploadDate: '2026-04-14', project: 'Insan Kelana', done: false, catatan: '', driveLink: false, metrics: {} },
  { id: 37, title: 'Tips Liburan ke Lemukutan', board: 'General', status: 'Not started', kategori: 'Carousel', prioritas: 'Medium', uploadDate: '2026-04-16', project: 'Insan Kelana', done: false, catatan: '', driveLink: false, metrics: {} },
  { id: 38, title: 'Gak Bisa Renang? Tenang.', board: 'General', status: 'Not started', kategori: 'Single Image', prioritas: 'Low', uploadDate: '2026-04-18', project: 'Insan Kelana', done: false, catatan: '', driveLink: false, metrics: {} },
  { id: 39, title: '1 Hari di Lemukutan Ngapain Aja?', board: 'General', status: 'Not started', kategori: 'Reels / TikTok / Shorts', prioritas: 'High', uploadDate: '2026-04-20', project: 'Insan Kelana', done: false, catatan: '', driveLink: false, metrics: {} },
  { id: 40, title: 'Kata Mereka yang Sudah Pernah Ikut (Testi)', board: 'General', status: 'Not started', kategori: 'Reels / TikTok / Shorts', prioritas: 'High', uploadDate: '2026-04-22', project: 'Insan Kelana', done: false, catatan: '', driveLink: false, metrics: {} },
  { id: 41, title: 'Harga Segini Dapat Apa?', board: 'General', status: 'Not started', kategori: 'Reels / TikTok / Shorts', prioritas: 'Medium', uploadDate: '2026-04-24', project: 'Insan Kelana', done: false, catatan: '', driveLink: false, metrics: {} },
  // Di umur segini item (Desain Kia)
  { id: 42, title: 'Di umur segini sakit kepala terus... Ternyata kurang liburan', board: 'Desain (Kia)', status: 'Not started', kategori: 'Carousel', prioritas: 'Medium', uploadDate: '2026-04-25', project: 'Insan Kelana', done: false, catatan: '', driveLink: false, metrics: {} },
  { id: 43, title: '[Promo] Sebutkan Bahase Budak Pontianak...', board: 'Desain (Kia)', status: 'Not started', kategori: 'Reels / TikTok / Shorts', prioritas: 'High', uploadDate: '2026-04-26', project: 'Insan Kelana', done: false, catatan: '', driveLink: false, metrics: {} },
];

const projectData = [
  { id: 1, name: 'Insan Kelana', status: 'In progress', contentCount: 4, doneCount: 1, periode: 'Jan - Jun 2026' },
  { id: 2, name: 'Kelana Borneo', status: 'In progress', contentCount: 1, doneCount: 0, periode: 'Jan - Jun 2026' },
  { id: 3, name: 'WanderKids', status: 'In progress', contentCount: 3, doneCount: 2, periode: 'Jan - Jun 2026' },
  { id: 4, name: 'Imanify Club', status: 'In progress', contentCount: 8, doneCount: 3, periode: 'Jan - Jun 2026' },
  { id: 5, name: 'STIKARA', status: 'In progress', contentCount: 9, doneCount: 1, periode: 'Mar - Jun 2026' },
  { id: 6, name: 'Kultur Kelana', status: 'In progress', contentCount: 3, doneCount: 0, periode: 'Feb - Jun 2026' },
  { id: 7, name: 'Kelana Discover', status: 'Not started', contentCount: 0, doneCount: 0, periode: 'Apr - Jun 2026' },
  { id: 8, name: 'Starlink Kalbar', status: 'Not started', contentCount: 0, doneCount: 0, periode: 'Apr - Jun 2026' },
  { id: 9, name: 'Akar Jawi', status: 'Not started', contentCount: 0, doneCount: 0, periode: 'Apr - Jun 2026' },
  { id: 10, name: 'WanderPlay', status: 'Not started', contentCount: 0, doneCount: 0, periode: 'Apr - Jun 2026' },
  { id: 11, name: 'Starlink Kalbar', status: 'Not started', contentCount: 0, doneCount: 0, periode: 'Apr - Jun 2026' },
  { id: 12, name: 'Borneo Embassy', status: 'Not started', contentCount: 0, doneCount: 0, periode: 'Apr - Jun 2026' },
  { id: 13, name: 'Jaring Muda', status: 'Not started', contentCount: 0, doneCount: 0, periode: 'Apr - Jun 2026' },
];

const mockNotifications = [
  { id: 1, message: "Budget 'Marketing Q2' at 92% - approaching limit", type: 'warning', timestamp: '2 jam' },
  { id: 2, message: "Budget 'Event Travel' EXCEEDED 100%!", type: 'danger', timestamp: '4 jam' },
  { id: 3, message: "Task 'Design Logo' due tomorrow", type: 'info', timestamp: '1 hari' },
  { id: 4, message: "Content 'Reels #45' moved to Ready to Post", type: 'success', timestamp: '1 hari' },
  { id: 5, message: "New invoice from Kelana Discover received", type: 'info', timestamp: '2 hari' },
];

const mockMilestones = [
  { id: 1, title: 'Bangun Tim Internal', progress: 65, targetDate: '2026-06-30', brand: 'twc', description: 'Rekrutmen dan onboarding 5 anggota tim baru', tasks: ['Posting lowongan', 'Interview 10 kandidat', 'Onboarding 2 orang', 'Training SOP'], completedTasks: 2 },
  { id: 2, title: 'Punya Mobil Operasional', progress: 30, targetDate: '2026-08-31', brand: 'twc', description: 'Procurement kendaraan untuk operasional lapangan', tasks: ['Riset kendaraan', 'Pengajuan budget', 'Survey dealer', 'Pembelian'], completedTasks: 1 },
  { id: 3, title: 'Ekspansi 3 Kota Baru', progress: 10, targetDate: '2026-12-31', brand: 'insan', description: 'Pembukaan rute ke Yogyakarta, Bandung, Surabaya', tasks: ['Riset pasar', 'Cari partner lokal', 'Setup operasional', 'Soft launch'], completedTasks: 0 },
  { id: 4, title: 'WanderKids Full Capacity', progress: 40, targetDate: '2026-09-30', brand: 'kids', description: 'Mencapai 30 murid aktif dengan 3 kelas parallel', tasks: ['Renovasi ruang kelas 2', 'Rekrut 2 guru baru', 'Marketing campaign', 'Open house event', 'Capai 30 murid'], completedTasks: 1 },
  { id: 5, title: 'Imanify Club Monetisasi', progress: 20, targetDate: '2026-10-31', brand: 'imanify', description: 'Mulai generate revenue dari merchandise & event', tasks: ['Desain merchandise', 'Setup toko online', 'Event pertama', 'Revenue Rp 5jt/bulan'], completedTasks: 0 },
  { id: 6, title: 'TWC OS v1.0 Launch', progress: 50, targetDate: '2026-07-31', brand: 'twc', description: 'Sistem manajemen terpadu untuk semua brand', tasks: ['UI/UX design', 'Backend development', 'Data migration', 'Testing & QA', 'Training tim', 'Go live'], completedTasks: 2 },
  { id: 7, title: 'Kelana Rasa Season 1 Complete', progress: 33, targetDate: '2026-06-30', brand: 'kelana', description: '12 episode konten kuliner lokal Kalimantan Barat', tasks: ['Episode 1-4 shot', 'Episode 5-8 shot', 'Episode 9-12 shot', 'Post-production', 'Distribution'], completedTasks: 1 },
  { id: 8, title: 'STIKARA Digital Marketing', progress: 15, targetDate: '2026-05-31', brand: 'lab', description: 'Campaign digital untuk pendaftaran mahasiswa baru', tasks: ['Setup ad accounts', 'Content creation', 'Run ads', 'Lead nurturing', 'Konversi 50 mahasiswa'], completedTasks: 0 },
];

const calendarEvents = [
  { id: 1, title: 'Rapat Kelana Rasa', date: '2025-08-08', type: 'meeting', brand: 'kelana', pic: 'Hendi Gusnadi', participants: ['Hendi', 'Reda', 'Tian'], output: 'Notulensi rapat, action items', lokasi: 'offline', tempat: 'Kantor TWC HQ, Pontianak', time: '10:00 - 12:00', notes: 'Diskusi produk kuliner lokal', status: 'completed' },
  { id: 2, title: 'Rapat Take Konten Kelana Rasa', date: '2025-08-11', type: 'meeting', brand: 'kelana', pic: 'Tian Prasetyawan', participants: ['Hendi', 'Tian', 'Pandi'], output: 'Jadwal shooting, shot list', lokasi: 'offline', tempat: 'Pasar Flamboyan, Pontianak', time: '08:00 - 11:00', notes: 'Koordinasi shooting konten episode pertama', status: 'completed' },
  { id: 3, title: 'Lagramma Meeting Kolaborasi', date: '2025-09-02', type: 'meeting', brand: 'akar', pic: 'Hendi Gusnadi', participants: ['Hendi', 'Gusti'], output: 'Draft MoU, timeline event', lokasi: 'offline', tempat: 'Cafe Lagramma, Pontianak', time: '14:00 - 16:00', notes: 'Partnership discussion produk kerajinan lokal', status: 'completed' },
  { id: 4, title: 'Sharing di ToKam', date: '2025-09-25', type: 'meeting', brand: 'twc', pic: 'Bg Billy', participants: ['Hendi', 'Bg Billy'], output: 'Dokumentasi sharing, rekaman', lokasi: 'offline', tempat: 'ToKam Coffee, Pontianak', time: '16:00 - 18:00', notes: 'Knowledge sharing session tentang content strategy', status: 'completed' },
  { id: 5, title: 'Kultur Kelana x Elsana', date: '2025-10-06', type: 'meeting', brand: 'kelana', pic: 'Tian Prasetyawan', participants: ['Hendi', 'Tian', 'Kia'], output: 'Kontrak kerjasama, content calendar', lokasi: 'online', link: 'https://meet.google.com/abc-defg-hij', time: '13:00 - 14:30', notes: 'Kolaborasi konten budaya Dayak dan Melayu — series 6 episode', status: 'completed' },
  { id: 6, title: 'Insan Kelana x Sampoerna', date: '2025-10-08', type: 'meeting', brand: 'insan', pic: 'Hendi Gusnadi', participants: ['Hendi', 'Reda'], output: 'Proposal sponsorship, quotation', lokasi: 'online', link: 'https://zoom.us/j/123456789', time: '10:00 - 11:00', notes: 'Sponsorship discussion — co-branding di 3 destinasi', status: 'completed' },
  { id: 7, title: 'Hi!Pontianak x KulturKelana', date: '2025-10-10', type: 'meeting', brand: 'kelana', pic: 'Gusti Ramadhan', participants: ['Hendi', 'Gusti', 'Pandi'], output: 'Media plan, partnership agreement', lokasi: 'offline', tempat: 'Redaksi Hi!Pontianak', time: '14:00 - 15:30', notes: 'Media partnership untuk coverage konten budaya', status: 'completed' },
  { id: 8, title: 'Bisnis Baru Ngopi di Rentjana', date: '2025-10-22', type: 'meeting', brand: 'lab', pic: 'Hendi Gusnadi', participants: ['Hendi'], output: 'Feasibility study, survei lokasi', lokasi: 'offline', tempat: 'Rentjana Space, Pontianak', time: '09:00 - 11:00', notes: 'Eksplorasi peluang bisnis F&B — konsep coffee shop adventure', status: 'in_progress' },
  { id: 9, title: 'Produk Digital UpzSpace', date: '2025-10-22', type: 'meeting', brand: 'lab', pic: 'Kia Putri', participants: ['Hendi', 'Kia'], output: 'Product roadmap, wireframe', lokasi: 'online', link: 'https://meet.google.com/xyz-uvwx-yz', time: '14:00 - 16:00', notes: 'Digital product development — MVP planning', status: 'in_progress' },
  { id: 10, title: 'ToKam Bg Billy', date: '2025-11-04', type: 'meeting', brand: 'twc', pic: 'Bg Billy', participants: ['Hendi', 'Bg Billy'], output: 'Content strategy update, analytics review', lokasi: 'offline', tempat: 'ToKam Coffee, Pontianak', time: '16:00 - 18:00', notes: 'Content strategy review — evaluasi performa Q3', status: 'completed' },
  { id: 11, title: 'Kopken GM', date: '2025-11-11', type: 'meeting', brand: 'twc', pic: 'Hendi Gusnadi', participants: ['Hendi', 'Reda', 'Gusti'], output: 'Notulensi GM, keputusan strategis', lokasi: 'offline', tempat: 'Kantor TWC HQ, Pontianak', time: '09:00 - 12:00', notes: 'General meeting — evaluasi dan planning', status: 'completed' },
  { id: 12, title: 'Stikara #1 Upz', date: '2025-12-29', type: 'meeting', brand: 'lab', pic: 'Maulana Ahmad', participants: ['Hendi', 'Maulana'], output: 'Project plan, timeline, deliverables', lokasi: 'online', link: 'https://meet.google.com/stk-proj-001', time: '10:00 - 12:00', notes: 'STIKARA project kickoff — digital marketing kampus', status: 'in_progress' },
  { id: 13, title: 'Meeting General Operasional', date: '2026-01-11', type: 'meeting', brand: 'twc', pic: 'Hendi Gusnadi', participants: ['Hendi', 'Reda', 'Tian', 'Gusti'], output: 'Laporan evaluasi Q4, action plan Q1', lokasi: 'offline', tempat: 'Kantor TWC HQ, Pontianak', time: '09:00 - 12:00', notes: 'Evaluasi operasional Q4 2025 — revenue naik 25% MoM', status: 'completed' },
  { id: 14, title: 'Brief Meeting Kelana Discover', date: '2026-01-11', type: 'meeting', brand: 'kelana', pic: 'Tian Prasetyawan', participants: ['Hendi', 'Tian'], output: 'Brand guidelines 2026, content pillars', lokasi: 'offline', tempat: 'Kantor TWC HQ, Pontianak', time: '14:00 - 15:30', notes: 'Brand direction 2026 — sustainable tourism focus', status: 'in_progress' },
  { id: 15, title: 'Meeting di ToKam', date: '2026-01-19', type: 'meeting', brand: 'twc', pic: 'Hendi Gusnadi', participants: ['Hendi', 'Bg Billy', 'Pandi'], output: 'Weekly report, task updates', lokasi: 'offline', tempat: 'ToKam Coffee, Pontianak', time: '10:00 - 11:30', notes: 'Weekly sync — progress update semua project', status: 'completed' },
  { id: 16, title: 'Manajemen GDrive', date: '2026-01-20', type: 'meeting', brand: 'twc', pic: 'Kia Putri', participants: ['Hendi', 'Kia'], output: 'Folder structure baru, migration plan', lokasi: 'online', link: 'https://meet.google.com/gdv-mgmt-01', time: '13:00 - 15:00', notes: 'Reorganisasi Google Drive — unified folder structure', status: 'in_progress' },
  { id: 17, title: 'Deadline Laporan Keuangan Q1', date: '2026-04-15', type: 'deadline', brand: 'twc', pic: 'Reda Hidayatullah', participants: ['Reda'], output: 'Laporan keuangan konsolidasi Q1 2026', lokasi: 'offline', tempat: 'Kantor TWC HQ', time: 'End of Day', notes: 'Consolidation semua brand — wajib selesai', status: 'pending' },
  { id: 18, title: 'Deadline Konten Ramadhan', date: '2026-03-25', type: 'deadline', brand: 'imanify', pic: 'Pandi Kusuma', participants: ['Pandi', 'Kia'], output: '30 konten Ramadhan siap publish', lokasi: 'online', link: 'https://drive.google.com/imanify-ramadhan', time: 'End of Day', notes: 'Semua konten harus ready sebelum Ramadhan', status: 'completed' },
  { id: 19, title: 'Deadline Registrasi STIKARA', date: '2026-04-30', type: 'deadline', brand: 'lab', pic: 'Maulana Ahmad', participants: ['Maulana'], output: 'Laporan pendaftaran mahasiswa baru', lokasi: 'online', link: 'https://stikara.ac.id/register', time: 'End of Day', notes: 'Batas akhir pendaftaran — target 200 pendaftar', status: 'pending' },
  { id: 20, title: 'Deadline Content Plan Q2', date: '2026-04-10', type: 'deadline', brand: 'twc', pic: 'Bg Billy', participants: ['Bg Billy', 'Tian'], output: 'Content calendar Q2 final', lokasi: 'online', link: 'https://docs.google.com/spreadsheets/content-q2', time: 'End of Day', notes: 'Finalisasi kalender konten semua brand', status: 'pending' },
  { id: 21, title: 'Weekly Sync All Hands', date: '2026-04-06', type: 'schedule', brand: 'twc', pic: 'Hendi Gusnadi', participants: ['All Team'], output: 'Weekly report, blockers list', lokasi: 'online', link: 'https://meet.google.com/twc-weekly', time: '09:00 - 10:00', notes: 'Senin pagi — update progress semua divisi', recurring: 'Setiap Senin', status: 'pending' },
  { id: 22, title: 'Content Review Session', date: '2026-04-08', type: 'schedule', brand: 'twc', pic: 'Tian Prasetyawan', participants: ['Tian', 'Bg Billy', 'Pandi'], output: 'Approved content batch', lokasi: 'online', link: 'https://meet.google.com/twc-content', time: '13:00 - 14:30', notes: 'Rabu siang — review & approve konten minggu ini', recurring: 'Setiap Rabu', status: 'pending' },
  { id: 23, title: 'Finance Check-in', date: '2026-04-10', type: 'schedule', brand: 'twc', pic: 'Reda Hidayatullah', participants: ['Hendi', 'Reda'], output: 'Cash flow update, expense report', lokasi: 'offline', tempat: 'Kantor TWC HQ, Pontianak', time: '08:00 - 09:00', notes: 'Jumat pagi — cek cash flow & outstanding payments', recurring: 'Setiap Jumat', status: 'pending' },
  { id: 24, title: 'Trip Pulau Lemukutan', date: '2026-04-18', type: 'schedule', brand: 'insan', pic: 'Gusti Ramadhan', participants: ['Hendi', 'Gusti', 'Tian'], output: 'Konten trip, review destinasi, foto/video', lokasi: 'offline', tempat: 'Pulau Lemukutan, Kab. Bengkayang', time: '06:00 - 18:00', notes: 'Open trip + shooting konten — berangkat dari Pelabuhan Teluk Suak', status: 'pending' },
  { id: 25, title: 'Workshop WanderKids Parents Day', date: '2026-04-25', type: 'schedule', brand: 'kids', pic: 'Kia Putri', participants: ['Hendi', 'Kia'], output: 'Dokumentasi event, feedback parents', lokasi: 'offline', tempat: 'WanderKids Center, Pontianak', time: '09:00 - 12:00', notes: 'Event bulanan — tema: Creative Learning Through Play', status: 'pending' },
  { id: 26, title: 'Shooting Kelana Rasa Ep. 5', date: '2026-04-12', type: 'schedule', brand: 'kelana', pic: 'Tian Prasetyawan', participants: ['Tian', 'Pandi'], output: 'Raw footage ep.5, behind the scenes', lokasi: 'offline', tempat: 'Pasar Flamboyan, Pontianak', time: '07:00 - 14:00', notes: 'Shooting episode kuliner — Bubur Pedas & Chai Kwe', status: 'pending' },
  { id: 27, title: 'Dak Budak (Konten Anak)', date: '2026-04-14', type: 'schedule', brand: 'kids', pic: 'Kia Putri', participants: ['Kia', 'Pandi'], output: 'Konten edukasi anak, reels', lokasi: 'offline', tempat: 'WanderKids Center, Pontianak', time: '09:00 - 12:00', notes: 'Shooting konten edukasi anak — seri mingguan', recurring: 'Setiap Selasa', status: 'pending' },
  { id: 28, title: 'Begalor (Brand Gathering)', date: '2026-04-20', type: 'schedule', brand: 'twc', pic: 'Hendi Gusnadi', participants: ['All Team'], output: 'Dokumentasi event, team bonding', lokasi: 'offline', tempat: 'Taman Alun Kapuas, Pontianak', time: '16:00 - 20:00', notes: 'Monthly team gathering — games & sharing session', status: 'pending' },
  { id: 29, title: 'Preview Kulu Kile (Konten Budaya)', date: '2026-04-09', type: 'schedule', brand: 'kelana', pic: 'Tian Prasetyawan', participants: ['Hendi', 'Tian', 'Gusti'], output: 'Preview cut video, feedback notes', lokasi: 'online', link: 'https://meet.google.com/klk-preview', time: '15:00 - 16:00', notes: 'Review preview episode terbaru Kulu Kile', status: 'pending' },
  { id: 30, title: 'Baru Konten Planning', date: '2026-04-09', type: 'meeting', brand: 'twc', pic: 'Bg Billy', participants: ['Bg Billy', 'Tian', 'Pandi'], output: 'Content brief minggu depan', lokasi: 'offline', tempat: 'Kantor TWC HQ, Pontianak', time: '10:00 - 11:30', notes: 'Planning konten untuk semua platform minggu depan', status: 'pending' },
  { id: 31, title: 'Pengetahuan Wilayah (Riset)', date: '2026-04-13', type: 'schedule', brand: 'kelana', pic: 'Gusti Ramadhan', participants: ['Gusti', 'Pandi'], output: 'Riset destinasi baru, database lokasi', lokasi: 'offline', tempat: 'Perpustakaan Kota Pontianak', time: '09:00 - 15:00', notes: 'Riset sejarah dan potensi wisata daerah pedalaman', status: 'pending' },
  { id: 32, title: 'Di Pontianak Kite (Podcast)', date: '2026-04-16', type: 'schedule', brand: 'kelana', pic: 'Hendi Gusnadi', participants: ['Hendi', 'Tian'], output: 'Episode podcast, audio master', lokasi: 'offline', tempat: 'Studio TWC, Pontianak', time: '14:00 - 17:00', notes: 'Rekaman podcast ep. baru — tema: hidden gems Pontianak', status: 'pending' },
  { id: 33, title: 'Kelana Rasa Food Review', date: '2026-04-19', type: 'schedule', brand: 'kelana', pic: 'Tian Prasetyawan', participants: ['Tian', 'Pandi'], output: 'Review video, foto makanan', lokasi: 'offline', tempat: 'Warung Soto Sambas, Pontianak', time: '11:00 - 14:00', notes: 'Food review untuk konten Kelana Rasa — Soto Sambas', status: 'pending' },
];

const kpiOkrData = [
  {
    id: 1, brand: 'twc', objective: 'Membangun Sistem Operasional Terpadu',
    period: 'Q2 2026', progress: 45,
    keyResults: [
      { id: 1, title: 'Implementasi TWC OS untuk semua brand', target: 100, current: 45, unit: '%' },
      { id: 2, title: 'SOP terdokumentasi untuk 7 brand', target: 7, current: 3, unit: 'brand' },
      { id: 3, title: 'Onboarding 5 anggota tim baru', target: 5, current: 2, unit: 'orang' },
    ]
  },
  {
    id: 2, brand: 'insan', objective: 'Scale Revenue Insan Kelana 2x',
    period: 'Q2 2026', progress: 62,
    keyResults: [
      { id: 4, title: 'Revenue bulanan Rp 50jt', target: 50, current: 31, unit: 'jt' },
      { id: 5, title: 'Menambah 3 destinasi baru', target: 3, current: 2, unit: 'destinasi' },
      { id: 6, title: 'Rating Google 4.8+', target: 4.8, current: 4.6, unit: 'rating' },
    ]
  },
  {
    id: 3, brand: 'kids', objective: 'WanderKids Capai 30 Murid Aktif',
    period: 'Q2 2026', progress: 40,
    keyResults: [
      { id: 7, title: 'Jumlah murid aktif', target: 30, current: 12, unit: 'murid' },
      { id: 8, title: 'Revenue bulanan Rp 15jt', target: 15, current: 7.27, unit: 'jt' },
      { id: 9, title: 'Parent satisfaction 90%+', target: 90, current: 85, unit: '%' },
    ]
  },
  {
    id: 4, brand: 'imanify', objective: 'Imanify Club 10K Followers',
    period: 'Q2 2026', progress: 55,
    keyResults: [
      { id: 10, title: 'Instagram followers', target: 10000, current: 5500, unit: 'followers' },
      { id: 11, title: 'Engagement rate 5%+', target: 5, current: 4.2, unit: '%' },
      { id: 12, title: 'Konten viral (10K+ reach) per bulan', target: 4, current: 2, unit: 'konten' },
    ]
  },
  {
    id: 5, brand: 'kelana', objective: 'Kelana Discover Brand Awareness',
    period: 'Q2 2026', progress: 35,
    keyResults: [
      { id: 13, title: 'Kolaborasi dengan 5 brand lokal', target: 5, current: 2, unit: 'brand' },
      { id: 14, title: 'Publish 12 episode Kelana Rasa', target: 12, current: 4, unit: 'episode' },
      { id: 15, title: 'Media coverage 3 outlet', target: 3, current: 1, unit: 'outlet' },
    ]
  },
  {
    id: 6, brand: 'lab', objective: 'TWC Idea Lab 2 Produk Digital Launch',
    period: 'Q2 2026', progress: 25,
    keyResults: [
      { id: 16, title: 'MVP produk digital selesai', target: 2, current: 0, unit: 'produk' },
      { id: 17, title: 'Beta users 100 orang', target: 100, current: 15, unit: 'users' },
      { id: 18, title: 'Partnership dengan 2 kampus', target: 2, current: 1, unit: 'kampus' },
    ]
  },
];

const crmData = {
  mitraStrategis: [
    { id: 1, name: 'Harry Setiawan', nickname: 'Wawan', address: 'Merimbang Jaya', location: 'Merimbang Jaya - Randau Jekak', joinDate: 'September 2024', phone: '+62 857-5245-8023', kerjasama: 'Aset Perusahaan', status: 'Mitra Strategis', pembinaan: '2x', payment: 'SUDAH BAYAR', piutang: 0, saldo: 0 },
    { id: 2, name: 'Jevi Sandri', nickname: 'Bg Jevi', address: 'Sandai', location: 'Divisi 2 PT. LAB (Bg Jojon)', joinDate: 'September 2024', phone: '+62 822-1320-1336', kerjasama: 'Aset Perusahaan', status: 'Mitra Strategis', pembinaan: '2x', payment: 'BELUM BAYAR', piutang: 0, saldo: 0 },
    { id: 3, name: 'Ikke Pebriyanti Peni', nickname: 'Kak Peni', address: 'Riam Dadap', location: 'Riam Dadap, Hulu Sungai', joinDate: 'September 2024', phone: '+62 878-8820-4916', kerjasama: 'Aset Perusahaan', status: 'Mitra', pembinaan: '2x', payment: 'SUDAH BAYAR', piutang: 0, saldo: 0 },
    { id: 4, name: 'Yemi Maikuri', nickname: 'Kak Yemi', address: 'Pulau Lemukutan', location: 'Melda Homestay, Lemukutan', joinDate: 'Agustus 2024', phone: '+62 821-5388-2708', kerjasama: 'Aset Perusahaan', status: 'Mitra', pembinaan: '2x', payment: 'SUDAH BAYAR', piutang: 0, saldo: 0 },
    { id: 5, name: 'Bang Day', nickname: 'Bang Day', address: 'Pulau Lemukutan', location: 'Villa Melda, Lemukutan', joinDate: '', phone: '', kerjasama: 'Aset Perusahaan', status: 'Mitra', pembinaan: '', payment: 'SUDAH BAYAR', piutang: 0, saldo: 0 },
    { id: 6, name: 'Rhyma Alza', nickname: 'Ibu', address: 'Mempawah', location: 'Pulau Temajo, Mempawah', joinDate: 'Agustus 2024', phone: '+62 815-2113-230', kerjasama: 'Aset Perusahaan', status: 'Profesionalitas', pembinaan: '1x', payment: 'SUDAH BAYAR', piutang: 0, saldo: 0 },
  ],
  mitraBersama: [
    { id: 7, name: 'Selvia', nickname: 'Selvia', address: 'Panggung', location: 'Panggung, Ng. Dangkan, Silat Hulu', joinDate: 'September 2024', phone: '+62 821-5437-1971', kerjasama: 'Aset Bersama 60/40', status: 'Loyal', pembinaan: '2x', payment: 'SUDAH BAYAR', piutang: 0, saldo: 0 },
    { id: 8, name: 'Mujahidun Arrosyid', nickname: 'Pak Mujahid', address: 'Dsn. Landau Garong', location: 'Landau Garong, Pinoh, Melawi', joinDate: 'Desember 2024', phone: '+62 813-4514-1661', kerjasama: 'Aset Bersama 50/50', status: 'Catatan', pembinaan: '1x', payment: 'BERMASALAH', piutang: 0, saldo: 0 },
    { id: 9, name: 'Feryanda Tontiandiazta', nickname: 'Bang/Ka', address: 'Marau', location: 'Marau', joinDate: 'Desember 2024', phone: '+62 858-2065-5989', kerjasama: 'Aset Bersama 50/50', status: 'Pasif', pembinaan: '1x', payment: 'BERMASALAH', piutang: 0, saldo: 0 },
    { id: 10, name: 'Yhulie', nickname: 'Kak', address: 'Sejiram', location: 'Dermaga Sejiram', joinDate: 'Agustus 2025', phone: '+62 858-2178-9990', kerjasama: 'Aset Bersama 50/50', status: 'Normal', pembinaan: '1x', payment: 'SUDAH BAYAR', piutang: 0, saldo: 0 },
  ],
  summary: { totalPiutang: 27600000, totalSaldo: 16866000, grandTotal: 44466000 }
};

const assetData = [
  { id: 1, name: 'Lemari Meja Kerja', qty: 1, category: 'Furniture', owner: 'TWC', location: 'Ruangan Office', condition: 'Baik', function: 'Penyimpanan', code: 'TWC-FRN-001' },
  { id: 2, name: 'Meja Kantor', qty: 1, category: 'Furniture', owner: 'TWC', location: 'Ruangan Office', condition: 'Baik', function: 'Kerja', code: 'TWC-FRN-002' },
  { id: 3, name: 'Kursi Kantor', qty: 6, category: 'Furniture', owner: 'TWC', location: 'Ruangan Office', condition: 'Baik', function: 'Kerja', code: 'TWC-FRN-003' },
  { id: 4, name: 'Rak Besi Putih', qty: 1, category: 'Furniture', owner: 'TWC', location: 'Ruangan Office', condition: 'Baik', function: 'Penyimpanan', code: 'TWC-FRN-004' },
  { id: 5, name: 'Sofa Set (2 panjang, 2 single, 5 bantal + Meja Kaca)', qty: 1, category: 'Furniture', owner: 'TWC', location: 'R. Tunggu Sekolah', condition: 'Baik', function: 'Tamu', code: 'TWC-FRN-005' },
  { id: 6, name: 'TV Xiaomi + Remote', qty: 1, category: 'Elektronik', owner: 'TWC', location: 'Ruangan Office', condition: 'Baik', function: 'Presentasi', code: 'TWC-ELK-001' },
  { id: 7, name: 'HT (Handy Talky)', qty: 6, category: 'Elektronik', owner: 'TWC', location: 'Ruangan Office', condition: 'Baik', function: 'Komunikasi', code: 'TWC-ELK-002' },
  { id: 8, name: 'AC Gree 2pk', qty: 1, category: 'Elektronik', owner: 'TWC', location: 'Ruangan Office', condition: 'Baik', function: 'Pendingin', code: 'TWC-ELK-003' },
  { id: 9, name: 'Drone DJI Mini 3 Fullset', qty: 1, category: 'Elektronik', owner: 'TWC', location: 'Ruangan Office', condition: 'Baik', function: 'Produksi Konten', code: 'TWC-ELK-004' },
  { id: 10, name: 'Kamera Insta360 One X2', qty: 1, category: 'Elektronik', owner: 'TWC', location: 'Ruangan Office', condition: 'Baik', function: 'Produksi Konten', code: 'TWC-ELK-005' },
  { id: 11, name: 'Tongsis Insta360', qty: 1, category: 'Elektronik', owner: 'TWC', location: 'Ruangan Office', condition: 'Baik', function: 'Produksi Konten', code: 'TWC-ELK-006' },
  { id: 12, name: 'Kipas Dinding Cosmos', qty: 1, category: 'Elektronik', owner: 'TWC', location: 'Ruangan Sekolah', condition: 'Baik', function: 'Pendingin', code: 'TWC-ELK-007' },
  { id: 13, name: 'Mesin Pompa Air Shimizu 120W', qty: 1, category: 'Elektronik', owner: 'TWC', location: 'R. Pantry', condition: 'Baik', function: 'Utilitas', code: 'TWC-ELK-008' },
  { id: 14, name: 'Dispenser', qty: 1, category: 'Elektronik', owner: 'TWC', location: 'Ruangan Office', condition: 'Baik', function: 'Pantry', code: 'TWC-ELK-009' },
  { id: 15, name: 'Perosotan', qty: 1, category: 'Mainan', owner: 'WanderKids', location: 'Ruang Bermain', condition: 'Baik', function: 'Bermain', code: 'WK-TOY-001' },
  { id: 16, name: 'Lego 1 Tas', qty: 1, category: 'Mainan', owner: 'WanderKids', location: 'Ruang Bermain', condition: 'Baik', function: 'Edukasi', code: 'WK-TOY-002' },
  { id: 17, name: 'Mainan Terowongan', qty: 2, category: 'Mainan', owner: 'WanderKids', location: 'Ruang Bermain', condition: 'Baik', function: 'Bermain', code: 'WK-TOY-003' },
  { id: 18, name: 'Puzzle Set (Sapi, Excavator, Roket, dll)', qty: 10, category: 'Mainan', owner: 'WanderKids', location: 'Ruang Bermain', condition: 'Baik', function: 'Edukasi', code: 'WK-TOY-004' },
  { id: 19, name: 'Bola Kecil (2 Karung)', qty: 2, category: 'Mainan', owner: 'WanderKids', location: 'Ruang Bermain', condition: 'Baik', function: 'Bermain', code: 'WK-TOY-005' },
  { id: 20, name: 'Meja Belajar Anak (Biru & Merah)', qty: 2, category: 'Furniture', owner: 'WanderKids', location: 'Ruang Kelas', condition: 'Baik', function: 'Belajar', code: 'WK-FRN-001' },
  { id: 21, name: 'Kursi Anak', qty: 10, category: 'Furniture', owner: 'WanderKids', location: 'Ruang Kelas', condition: 'Baik', function: 'Belajar', code: 'WK-FRN-002' },
  { id: 22, name: 'Papan Tulis', qty: 1, category: 'Furniture', owner: 'WanderKids', location: 'Ruang Kelas', condition: 'Baik', function: 'Mengajar', code: 'WK-FRN-003' },
  { id: 23, name: 'Karpet Playmate', qty: 2, category: 'Peralatan', owner: 'WanderKids', location: 'Ruang Bermain', condition: 'Baik', function: 'Bermain', code: 'WK-PRL-001' },
  { id: 24, name: 'Keset Kaki Karet', qty: 1, category: 'Peralatan', owner: 'WanderKids', location: 'Lobby', condition: 'Baik', function: 'Kebersihan', code: 'WK-PRL-002' },
];

const meetingNotesData = [
  { id: 1, title: 'Rapat Tentang Kelana Rasa', date: '2025-08-08', participants: ['Hendi', 'Reda', 'Tian'], brand: 'kelana', summary: 'Diskusi konsep dan nama brand untuk konten kuliner. Disepakati nama "Kelana Rasa" dengan fokus kuliner tradisional Kalimantan Barat.', actionItems: ['Buat logo Kelana Rasa', 'Riset 10 kuliner lokal', 'Siapkan equipment shooting'], status: 'completed' },
  { id: 2, title: 'Rapat Take Konten Kelana Rasa', date: '2025-08-11', participants: ['Hendi', 'Tian', 'Pandi'], brand: 'kelana', summary: 'Koordinasi jadwal dan lokasi shooting episode pertama. Lokasi: Pasar Flamboyan dan warung-warung legendaris.', actionItems: ['Booking lokasi', 'Siapkan script ep.1', 'Cek availability talent'], status: 'completed' },
  { id: 3, title: 'Lagramma Meeting Kolaborasi', date: '2025-09-02', participants: ['Hendi', 'Gusti'], brand: 'akar', summary: 'Pembahasan kolaborasi dengan Lagramma untuk produk kerajinan lokal. Potensi joint event di akhir tahun.', actionItems: ['Draft MoU', 'Tentukan produk kolaborasi', 'Buat timeline event'], status: 'completed' },
  { id: 4, title: 'Kultur Kelana x Elsana', date: '2025-10-06', participants: ['Hendi', 'Tian', 'Kia'], brand: 'kelana', summary: 'Partnership dengan Elsana untuk konten budaya. Sepakat untuk series 6 episode tentang budaya Dayak dan Melayu.', actionItems: ['Sign kontrak', 'Buat content calendar', 'Riset budaya lokal'], status: 'completed' },
  { id: 5, title: 'Insan Kelana x Sampoerna', date: '2025-10-08', participants: ['Hendi', 'Reda'], brand: 'insan', summary: 'Proposal sponsorship untuk trip Pulau Lemukutan. Sampoerna tertarik untuk co-branding di 3 destinasi.', actionItems: ['Revisi proposal', 'Kirim quotation', 'Follow up minggu depan'], status: 'completed' },
  { id: 6, title: 'Bisnis Baru Ngopi di Rentjana', date: '2025-10-22', participants: ['Hendi'], brand: 'lab', summary: 'Eksplorasi peluang bisnis F&B di area Rentjana. Konsep: coffee shop dengan nuansa travel & adventure.', actionItems: ['Feasibility study', 'Survei lokasi', 'Hitung modal awal'], status: 'in_progress' },
  { id: 7, title: 'Stikara #1 Upz', date: '2025-12-29', participants: ['Hendi', 'Maulana'], brand: 'lab', summary: 'Kickoff project digital marketing untuk STIKARA Sintang. Target: meningkatkan pendaftaran mahasiswa baru 2x lipat.', actionItems: ['Setup Google Ads', 'Buat landing page', 'Desain materi promosi', 'Konten testimonial'], status: 'in_progress' },
  { id: 8, title: 'Meeting General Operasional', date: '2026-01-11', participants: ['Hendi', 'Reda', 'Tian', 'Gusti'], brand: 'twc', summary: 'Evaluasi operasional Q4 2025. Revenue naik 25% MoM. Perlu perbaikan di area: dokumentasi SOP, manajemen aset, dan koordinasi antar brand.', actionItems: ['Buat SOP template', 'Audit aset semua brand', 'Setup weekly sync meeting', 'Implementasi TWC OS'], status: 'in_progress' },
  { id: 9, title: 'Brief Meeting Kelana Discover', date: '2026-01-11', participants: ['Hendi', 'Tian'], brand: 'kelana', summary: 'Penentuan arah brand Kelana Discover untuk 2026. Fokus: travel content yang edukatif dan sustainable tourism.', actionItems: ['Buat brand guidelines', 'Content pillar 2026', 'Partnership list'], status: 'in_progress' },
  { id: 10, title: 'Manajemen GDrive', date: '2026-01-20', participants: ['Hendi', 'Kia'], brand: 'twc', summary: 'Reorganisasi Google Drive yang saat ini berantakan di berbagai email. Perlu unified folder structure dan access management.', actionItems: ['Audit semua akun GDrive', 'Buat folder structure', 'Migrasi file penting', 'Set permission per brand'], status: 'in_progress' },
];

const documentData = [
  { id: 1, name: 'SOP Operasional TWC HQ', type: 'document', brand: 'twc', owner: 'hendigusnadi@gmail.com', lastModified: '2026-03-15', size: '2.4 MB', folder: 'SOP & Kebijakan', status: 'active' },
  { id: 2, name: 'Laporan Keuangan WanderKids Q1', type: 'spreadsheet', brand: 'kids', owner: 'hendigusnadi@gmail.com', lastModified: '2026-03-30', size: '1.8 MB', folder: 'Keuangan', status: 'active' },
  { id: 3, name: 'Brand Guidelines Kelana Discover', type: 'document', brand: 'kelana', owner: 'twcgroupid@gmail.com', lastModified: '2026-02-20', size: '15.2 MB', folder: 'Branding', status: 'active' },
  { id: 4, name: 'Proposal Sponsorship Sampoerna', type: 'document', brand: 'insan', owner: 'hendigusnadi@gmail.com', lastModified: '2025-10-10', size: '3.1 MB', folder: 'Proposal & Kontrak', status: 'archived' },
  { id: 5, name: 'Content Calendar Q2 2026', type: 'spreadsheet', brand: 'twc', owner: 'twcgroupid@gmail.com', lastModified: '2026-04-01', size: '890 KB', folder: 'Konten', status: 'active' },
  { id: 6, name: 'MoU Lagramma x Akar Jawi', type: 'document', brand: 'akar', owner: 'hendigusnadi@gmail.com', lastModified: '2025-09-15', size: '420 KB', folder: 'Proposal & Kontrak', status: 'active' },
  { id: 7, name: 'Data Inventaris TWC Group', type: 'spreadsheet', brand: 'twc', owner: 'hendigusnadi@gmail.com', lastModified: '2026-03-25', size: '1.2 MB', folder: 'Aset & Inventaris', status: 'active' },
  { id: 8, name: 'Foto & Video Trip Lemukutan', type: 'media', brand: 'insan', owner: 'twcgroupid@gmail.com', lastModified: '2026-03-18', size: '2.3 GB', folder: 'Media Library', status: 'active' },
  { id: 9, name: 'Kurikulum WanderKids 2026', type: 'document', brand: 'kids', owner: 'hendigusnadi@gmail.com', lastModified: '2026-01-05', size: '5.6 MB', folder: 'Akademik', status: 'active' },
  { id: 10, name: 'Materi Promosi STIKARA', type: 'presentation', brand: 'lab', owner: 'twcgroupid@gmail.com', lastModified: '2026-01-15', size: '28.4 MB', folder: 'Marketing', status: 'active' },
  { id: 11, name: 'Script Kelana Rasa Ep.1-4', type: 'document', brand: 'kelana', owner: 'hendigusnadi@gmail.com', lastModified: '2025-11-20', size: '1.5 MB', folder: 'Konten', status: 'active' },
  { id: 12, name: 'Daftar Mitra Insan Kelana', type: 'spreadsheet', brand: 'insan', owner: 'hendigusnadi@gmail.com', lastModified: '2026-04-02', size: '650 KB', folder: 'CRM', status: 'active' },
];

// Link Documents - grouped by brand with clickable Google Drive links
const linkDocuments = {
  'The Wander Corp': {
    color: '#3b82f6',
    icon: 'Building2',
    links: [
      { name: 'Content Plan All Project & Brand', url: 'https://www.notion.so/Content-Plan-3004b789325c81239e81ff90959005fa', type: 'notion' },
      { name: 'Data Social Media All Project', url: 'https://docs.google.com/spreadsheets/d/19uuuY8v6jVTHnorMVOYnGsa6PRtm8nDbqzSa2ylPhyA', type: 'sheets' },
      { name: 'Data Inventaris Aset & Barang', url: 'https://docs.google.com/spreadsheets/d/19uuuY8v6jVTHnorMVOYnGsa6PRtm8nDbqzSa2ylPhyA', type: 'sheets' },
      { name: 'Budgeting The Wander Corp', url: 'https://docs.google.com/spreadsheets/d/19uuuY8v6jVTHnorMVOYnGsa6PRtm8nDbqzSa2ylPhyA', type: 'sheets' },
      { name: 'Google Drive TWC', url: 'https://drive.google.com/drive/folders/', type: 'drive' },
      { name: 'Hitungan Starlink HPP/Omzet', url: 'https://docs.google.com/spreadsheets/d/19uuuY8v6jVTHnorMVOYnGsa6PRtm8nDbqzSa2ylPhyA', type: 'sheets' },
    ]
  },
  'Insan Kelana': {
    color: '#8b5cf6',
    icon: 'MapPin',
    links: [
      { name: 'Google Drive Insan Kelana', url: 'https://drive.google.com/drive/folders/', type: 'drive' },
      { name: 'Laporan Keuangan Insan Kelana', url: 'https://docs.google.com/spreadsheets/d/10FipkB4KOso02K2ybAh-pL9uHFSTFMux_bu-tAueSs8', type: 'sheets' },
      { name: 'Data Mitra Insan Kelana', url: 'https://docs.google.com/spreadsheets/d/10FipkB4KOso02K2ybAh-pL9uHFSTFMux_bu-tAueSs8', type: 'sheets' },
      { name: 'Data Konsumen & Trip', url: 'https://docs.google.com/spreadsheets/d/10FipkB4KOso02K2ybAh-pL9uHFSTFMux_bu-tAueSs8', type: 'sheets' },
    ]
  },
  'Akar Jawi Kolektif': {
    color: '#f59e0b',
    icon: 'Globe',
    links: [
      { name: 'Google Drive Kultur Kelana', url: 'https://drive.google.com/drive/folders/', type: 'drive' },
      { name: 'Laporan Keuangan Kultur Kelana', url: 'https://docs.google.com/spreadsheets/d/1iXkKi_VYW-YHWj-7_3dtKl_7R3Eq9d4Eyk9BOCgK-LY', type: 'sheets' },
      { name: 'Database Relasi & Mitra', url: 'https://docs.google.com/spreadsheets/d/1iXkKi_VYW-YHWj-7_3dtKl_7R3Eq9d4Eyk9BOCgK-LY', type: 'sheets' },
    ]
  },
  'WanderKids': {
    color: '#ec4899',
    icon: 'Award',
    links: [
      { name: 'Google Drive WanderKids', url: 'https://drive.google.com/drive/folders/', type: 'drive' },
      { name: 'Laporan Keuangan WanderKids', url: 'https://docs.google.com/spreadsheets/d/1zPsq5DTRfzVyGJEC-WZcZUN9neo6qoy3TlNA0nY4nuo', type: 'sheets' },
      { name: 'Data Administrasi Sekolah', url: 'https://docs.google.com/spreadsheets/d/1zPsq5DTRfzVyGJEC-WZcZUN9neo6qoy3TlNA0nY4nuo', type: 'sheets' },
      { name: 'Data Tamu & Konsumen', url: 'https://docs.google.com/spreadsheets/d/1zPsq5DTRfzVyGJEC-WZcZUN9neo6qoy3TlNA0nY4nuo', type: 'sheets' },
      { name: 'Kurikulum & Media Pembelajaran', url: 'https://drive.google.com/drive/folders/', type: 'drive' },
    ]
  },
  'Kelana Discover': {
    color: '#10b981',
    icon: 'Video',
    links: [
      { name: 'Google Drive Kelana Discover', url: 'https://drive.google.com/drive/folders/', type: 'drive' },
      { name: 'Laporan Keuangan Kelana Discover', url: 'https://docs.google.com/spreadsheets/d/1iBG2DaTIoa6oMqIpFmgZ0w-uue2tbJLhUH3XIrDSin0', type: 'sheets' },
      { name: 'Database Relasi & Mitra', url: 'https://docs.google.com/spreadsheets/d/1iBG2DaTIoa6oMqIpFmgZ0w-uue2tbJLhUH3XIrDSin0', type: 'sheets' },
    ]
  }
};

// Multi-brand Financial Data
const multiBrandFinance = {
  'insan': {
    name: 'Insan Kelana Tour & Travel',
    spreadsheetId: '10FipkB4KOso02K2ybAh-pL9uHFSTFMux_bu-tAueSs8',
    sheets: ['Laporan Laba Rugi', 'Laporan Neraca', 'Laporan Bulanan', 'Laporan Tahunan', 'Kas dan Bank', 'Transaksi Keuangan'],
    labaRugi: {
      periode: '01 Januari 2026 - 31 Maret 2026',
      pendapatan: [
        { name: 'Pendapatan Trip', amount: 45800000 },
        { name: 'Pendapatan Sewa Kapal', amount: 12500000 },
        { name: 'Pendapatan Jasa Guide', amount: 8750000 },
        { name: 'Pendapatan Merchandise', amount: 3200000 },
        { name: 'Pendapatan Lainnya', amount: 1500000 },
      ],
      hpp: [
        { name: 'Biaya Transportasi', amount: 18500000 },
        { name: 'Biaya Akomodasi', amount: 12300000 },
        { name: 'Biaya Konsumsi', amount: 8400000 },
        { name: 'Gaji Karyawan', amount: 15000000 },
        { name: 'Biaya Marketing', amount: 5200000 },
        { name: 'Biaya Operasional', amount: 3800000 },
        { name: 'Biaya Admin & Umum', amount: 2100000 },
        { name: 'Penyusutan', amount: 1500000 },
      ],
    },
    neraca: {
      periode: '31 Maret 2026',
      aset: {
        lancar: [
          { name: 'Kas', amount: 12500000 },
          { name: 'Bank BCA', amount: 35800000 },
          { name: 'Bank BSI', amount: 8200000 },
          { name: 'Piutang Usaha', amount: 15000000 },
          { name: 'Perlengkapan', amount: 3500000 },
        ],
        tetap: [
          { name: 'Kendaraan', amount: 85000000 },
          { name: 'Ak. Penyusutan Kendaraan', amount: -12750000 },
          { name: 'Peralatan', amount: 25000000 },
          { name: 'Ak. Penyusutan Peralatan', amount: -5000000 },
        ]
      },
      kewajiban: {
        lancar: [
          { name: 'Hutang Usaha', amount: 8500000 },
          { name: 'Hutang Pajak', amount: 3200000 },
          { name: 'Pendapatan Diterima Dimuka', amount: 22000000 },
        ],
        ekuitas: [
          { name: 'Modal Disetor', amount: 100000000 },
          { name: 'Laba Ditahan', amount: 28200000 },
          { name: 'Laba Bersih Berjalan', amount: 5550000 },
          { name: 'Prive', amount: -300000 },
        ]
      }
    },
    laporanBulanan: [
      { bulan: 'Oktober', tahun: 2025, pendapatan: 18500000, pengeluaran: 16200000, laba: 2300000 },
      { bulan: 'November', tahun: 2025, pendapatan: 22300000, pengeluaran: 19800000, laba: 2500000 },
      { bulan: 'Desember', tahun: 2025, pendapatan: 35600000, pengeluaran: 28400000, laba: 7200000 },
      { bulan: 'Januari', tahun: 2026, pendapatan: 19800000, pengeluaran: 18500000, laba: 1300000 },
      { bulan: 'Februari', tahun: 2026, pendapatan: 24500000, pengeluaran: 22000000, laba: 2500000 },
      { bulan: 'Maret', tahun: 2026, pendapatan: 27450000, pengeluaran: 25300000, laba: 2150000 },
    ],
    kasBank: [
      { code: '1101', name: 'Kas Utama', saldo: 12500000 },
      { code: '1102', name: 'Bank BCA', saldo: 35800000 },
      { code: '1103', name: 'Bank BSI', saldo: 8200000 },
      { code: '1104', name: 'Bank Mandiri', saldo: 0 },
    ],
    transaksi: [
      { id: 1, date: '2026-03-28', desc: 'Pembayaran Trip Lemukutan (Group 12)', type: 'income', amount: 8800000, kategori: 'Trip', akun: 'Bank BCA' },
      { id: 2, date: '2026-03-25', desc: 'Sewa Kapal Lemukutan', type: 'expense', amount: 3500000, kategori: 'Transportasi', akun: 'Kas Utama' },
      { id: 3, date: '2026-03-22', desc: 'Pembayaran DP Trip Natuna', type: 'income', amount: 12000000, kategori: 'Trip', akun: 'Bank BCA' },
      { id: 4, date: '2026-03-20', desc: 'Gaji Karyawan Maret', type: 'expense', amount: 15000000, kategori: 'Gaji', akun: 'Bank BCA' },
      { id: 5, date: '2026-03-18', desc: 'Iklan Instagram Ads', type: 'expense', amount: 2500000, kategori: 'Marketing', akun: 'Bank BCA' },
      { id: 6, date: '2026-03-15', desc: 'Pelunasan Trip Lemukutan (Group 11)', type: 'income', amount: 6600000, kategori: 'Trip', akun: 'Bank BCA' },
      { id: 7, date: '2026-03-12', desc: 'Beli BBM Kapal', type: 'expense', amount: 1800000, kategori: 'Transportasi', akun: 'Kas Utama' },
      { id: 8, date: '2026-03-10', desc: 'Bayar Listrik & WiFi Kantor', type: 'expense', amount: 850000, kategori: 'Operasional', akun: 'Kas Utama' },
    ]
  },
  'akar': {
    name: 'Kultur Kelana (Akar Jawi)',
    spreadsheetId: '1iXkKi_VYW-YHWj-7_3dtKl_7R3Eq9d4Eyk9BOCgK-LY',
    sheets: ['Laba Rugi Bulanan', 'Laba Rugi Tahunan', 'Neraca', 'Laporan Bulanan', 'Laporan Tahunan', 'Kas dan Bank', 'Transaksi Keuangan'],
    labaRugi: {
      periode: '01 Januari 2026 - 31 Maret 2026',
      pendapatan: [
        { name: 'Pendapatan Jasa Konten', amount: 18500000 },
        { name: 'Pendapatan Event', amount: 8200000 },
        { name: 'Pendapatan Kolaborasi Brand', amount: 12000000 },
        { name: 'Pendapatan Merchandise', amount: 2800000 },
      ],
      hpp: [
        { name: 'Biaya Produksi Konten', amount: 8500000 },
        { name: 'Gaji Tim Kreatif', amount: 9000000 },
        { name: 'Biaya Talent & Narasumber', amount: 4500000 },
        { name: 'Biaya Transportasi', amount: 3200000 },
        { name: 'Biaya Marketing', amount: 2800000 },
        { name: 'Biaya Operasional', amount: 1500000 },
        { name: 'Penyusutan', amount: 800000 },
      ],
    },
    neraca: {
      periode: '31 Maret 2026',
      aset: {
        lancar: [
          { name: 'Kas', amount: 5200000 },
          { name: 'Bank BCA', amount: 18500000 },
          { name: 'Piutang Usaha', amount: 8000000 },
          { name: 'Perlengkapan', amount: 2500000 },
        ],
        tetap: [
          { name: 'Peralatan Produksi', amount: 35000000 },
          { name: 'Ak. Penyusutan Peralatan', amount: -7000000 },
          { name: 'Kendaraan', amount: 45000000 },
          { name: 'Ak. Penyusutan Kendaraan', amount: -9000000 },
        ]
      },
      kewajiban: {
        lancar: [
          { name: 'Hutang Usaha', amount: 5500000 },
          { name: 'Hutang Pajak', amount: 1800000 },
        ],
        ekuitas: [
          { name: 'Modal Disetor', amount: 60000000 },
          { name: 'Laba Ditahan', amount: 18700000 },
          { name: 'Laba Bersih Berjalan', amount: 12200000 },
        ]
      }
    },
    laporanBulanan: [
      { bulan: 'Oktober', tahun: 2025, pendapatan: 12500000, pengeluaran: 10800000, laba: 1700000 },
      { bulan: 'November', tahun: 2025, pendapatan: 15800000, pengeluaran: 13200000, laba: 2600000 },
      { bulan: 'Desember', tahun: 2025, pendapatan: 22000000, pengeluaran: 18500000, laba: 3500000 },
      { bulan: 'Januari', tahun: 2026, pendapatan: 11200000, pengeluaran: 9800000, laba: 1400000 },
      { bulan: 'Februari', tahun: 2026, pendapatan: 14800000, pengeluaran: 12500000, laba: 2300000 },
      { bulan: 'Maret', tahun: 2026, pendapatan: 15500000, pengeluaran: 13000000, laba: 2500000 },
    ],
    kasBank: [
      { code: '1101', name: 'Kas', saldo: 5200000 },
      { code: '1102', name: 'Bank BCA', saldo: 18500000 },
    ],
    transaksi: [
      { id: 1, date: '2026-03-28', desc: 'Pembayaran Jasa Konten Brand X', type: 'income', amount: 5500000, kategori: 'Jasa Konten', akun: 'Bank BCA' },
      { id: 2, date: '2026-03-25', desc: 'Sewa Studio Produksi', type: 'expense', amount: 2000000, kategori: 'Produksi', akun: 'Kas' },
      { id: 3, date: '2026-03-22', desc: 'Kolaborasi Event Kuliner', type: 'income', amount: 4000000, kategori: 'Event', akun: 'Bank BCA' },
      { id: 4, date: '2026-03-20', desc: 'Gaji Tim Kreatif Maret', type: 'expense', amount: 9000000, kategori: 'Gaji', akun: 'Bank BCA' },
      { id: 5, date: '2026-03-15', desc: 'Beli Peralatan Shooting', type: 'expense', amount: 3500000, kategori: 'Peralatan', akun: 'Bank BCA' },
      { id: 6, date: '2026-03-10', desc: 'Pendapatan Merchandise', type: 'income', amount: 2800000, kategori: 'Merchandise', akun: 'Kas' },
    ]
  },
  'kids': {
    name: 'WanderKids',
    spreadsheetId: '1zPsq5DTRfzVyGJEC-WZcZUN9neo6qoy3TlNA0nY4nuo',
    sheets: ['Laba Rugi', 'Neraca', 'Laporan Bulanan', 'Laporan Tahunan', 'Kas dan Bank', 'Transaksi Keuangan'],
    labaRugi: {
      periode: '01 Januari 2026 - 31 Maret 2026',
      pendapatan: [
        { name: 'Pop up Class', amount: 4260000 },
        { name: 'Registrasi', amount: 16650000 },
        { name: 'Biaya Seragam', amount: 900000 },
        { name: 'SPP', amount: 3600000 },
      ],
      hpp: [
        { name: 'Media Pembelajaran', amount: 558000 },
        { name: 'Gaji Bulanan', amount: 4275000 },
        { name: 'Insentif/Bonus', amount: 500000 },
        { name: 'Meeting', amount: 350000 },
        { name: 'Sarana Prasana Sekolah', amount: 9397500 },
        { name: 'Biaya Operasional', amount: 2400000 },
        { name: 'Biaya Marketing Offline', amount: 800000 },
        { name: 'Biaya Admin & Umum', amount: 2529000 },
        { name: 'Biaya Marketing Online', amount: 1200000 },
        { name: 'Biaya Perlengkapan', amount: 650000 },
        { name: 'Penyusutan', amount: 500000 },
      ],
    },
    neraca: {
      periode: '31 Maret 2026',
      aset: {
        lancar: [
          { name: 'Kas', amount: -15466050 },
          { name: 'Bank BCA', amount: 0 },
          { name: 'Bank Mandiri', amount: 0 },
          { name: 'Bank BSI', amount: 0 },
          { name: 'Piutang Usaha', amount: 0 },
          { name: 'Perlengkapan', amount: 650000 },
        ],
        tetap: [
          { name: 'Peralatan', amount: 5000000 },
          { name: 'Ak. Penyusutan Peralatan', amount: -500000 },
          { name: 'Kendaraan', amount: 0 },
          { name: 'Ak. Penyusutan Kendaraan', amount: 0 },
        ]
      },
      kewajiban: {
        lancar: [
          { name: 'Hutang Usaha', amount: 0 },
          { name: 'Hutang Pajak', amount: 0 },
          { name: 'Pendapatan Diterima Dimuka', amount: 0 },
        ],
        ekuitas: [
          { name: 'Modal Disetor', amount: 0 },
          { name: 'Laba Ditahan', amount: -10172000 },
          { name: 'Laba Bersih Berjalan', amount: -488050 },
          { name: 'Prive', amount: 0 },
        ]
      }
    },
    laporanBulanan: [
      { bulan: 'Agustus', tahun: 2025, pendapatan: 0, pengeluaran: 5294050, laba: -5294050 },
      { bulan: 'September', tahun: 2025, pendapatan: 0, pengeluaran: 7075000, laba: -7075000 },
      { bulan: 'Oktober', tahun: 2025, pendapatan: 0, pengeluaran: 5188000, laba: -5188000 },
      { bulan: 'November', tahun: 2025, pendapatan: 2135000, pengeluaran: 2400000, laba: -265000 },
      { bulan: 'Desember', tahun: 2025, pendapatan: 4800000, pengeluaran: 3900000, laba: 900000 },
      { bulan: 'Januari', tahun: 2026, pendapatan: 7270000, pengeluaran: 5586500, laba: 1683500 },
      { bulan: 'Februari', tahun: 2026, pendapatan: 8500000, pengeluaran: 6200000, laba: 2300000 },
      { bulan: 'Maret', tahun: 2026, pendapatan: 9785000, pengeluaran: 7100000, laba: 2685000 },
    ],
    kasBank: [
      { code: '1101', name: 'Kas Utama', saldo: -15466050 },
      { code: '1102', name: 'Kas', saldo: 0 },
      { code: '1103', name: 'Bank BCA', saldo: 0 },
      { code: '1104', name: 'Bank Mandiri', saldo: 0 },
      { code: '1105', name: 'Bank BSI', saldo: 0 },
    ],
    transaksi: [
      { id: 1, date: '2026-03-28', desc: '[Pop up Donut] Registrasi - Kenzie Rezvan', type: 'income', amount: 55000, kategori: 'Pop up Class', akun: 'Kas Utama' },
      { id: 2, date: '2026-03-25', desc: 'Registrasi TK-A Haikal', type: 'income', amount: 2500000, kategori: 'Registrasi', akun: 'Kas Utama' },
      { id: 3, date: '2026-03-22', desc: 'Seragam TK-A', type: 'income', amount: 300000, kategori: 'Biaya Seragam', akun: 'Kas Utama' },
      { id: 4, date: '2026-03-20', desc: 'Gaji Bulanan Maret', type: 'expense', amount: 4075000, kategori: 'Gaji Bulanan', akun: 'Kas Utama' },
      { id: 5, date: '2026-03-15', desc: 'Beli Bahan Pembelajaran', type: 'expense', amount: 249000, kategori: 'Media Pembelajaran', akun: 'Kas Utama' },
      { id: 6, date: '2026-03-10', desc: 'Renovasi Ruang Kelas', type: 'expense', amount: 3500000, kategori: 'Sarana Prasana', akun: 'Kas Utama' },
      { id: 7, date: '2026-03-05', desc: 'SPP Maret (3 siswa)', type: 'income', amount: 1200000, kategori: 'SPP', akun: 'Kas Utama' },
    ]
  },
  'kelana': {
    name: 'Kelana Discover',
    spreadsheetId: '1iBG2DaTIoa6oMqIpFmgZ0w-uue2tbJLhUH3XIrDSin0',
    sheets: ['Laba Rugi Bulanan', 'Laba Rugi Tahunan', 'Neraca', 'Laporan Bulanan', 'Laporan Tahunan', 'Kas dan Bank', 'Transaksi Keuangan'],
    labaRugi: {
      periode: '01 Januari 2026 - 31 Maret 2026',
      pendapatan: [
        { name: 'Pendapatan Produksi Video', amount: 32500000 },
        { name: 'Pendapatan YouTube AdSense', amount: 8500000 },
        { name: 'Pendapatan Sponsorship', amount: 15000000 },
        { name: 'Pendapatan Jasa Foto/Video', amount: 6800000 },
      ],
      hpp: [
        { name: 'Biaya Produksi', amount: 12500000 },
        { name: 'Gaji Tim', amount: 12000000 },
        { name: 'Biaya Perjalanan', amount: 8500000 },
        { name: 'Biaya Equipment', amount: 3500000 },
        { name: 'Biaya Marketing', amount: 4200000 },
        { name: 'Biaya Operasional', amount: 2800000 },
        { name: 'Penyusutan', amount: 2000000 },
      ],
    },
    neraca: {
      periode: '31 Maret 2026',
      aset: {
        lancar: [
          { name: 'Kas', amount: 8500000 },
          { name: 'Bank BCA', amount: 28500000 },
          { name: 'Piutang Usaha', amount: 12000000 },
          { name: 'Perlengkapan', amount: 1800000 },
        ],
        tetap: [
          { name: 'Peralatan Produksi', amount: 65000000 },
          { name: 'Ak. Penyusutan Peralatan', amount: -13000000 },
          { name: 'Kendaraan', amount: 55000000 },
          { name: 'Ak. Penyusutan Kendaraan', amount: -11000000 },
        ]
      },
      kewajiban: {
        lancar: [
          { name: 'Hutang Usaha', amount: 6500000 },
          { name: 'Hutang Pajak', amount: 2800000 },
          { name: 'Pendapatan Diterima Dimuka', amount: 10000000 },
        ],
        ekuitas: [
          { name: 'Modal Disetor', amount: 80000000 },
          { name: 'Laba Ditahan', amount: 32200000 },
          { name: 'Laba Bersih Berjalan', amount: 17300000 },
          { name: 'Prive', amount: -3500000 },
        ]
      }
    },
    laporanBulanan: [
      { bulan: 'Oktober', tahun: 2025, pendapatan: 18000000, pengeluaran: 14500000, laba: 3500000 },
      { bulan: 'November', tahun: 2025, pendapatan: 22500000, pengeluaran: 18000000, laba: 4500000 },
      { bulan: 'Desember', tahun: 2025, pendapatan: 28000000, pengeluaran: 22000000, laba: 6000000 },
      { bulan: 'Januari', tahun: 2026, pendapatan: 16800000, pengeluaran: 14200000, laba: 2600000 },
      { bulan: 'Februari', tahun: 2026, pendapatan: 21500000, pengeluaran: 17500000, laba: 4000000 },
      { bulan: 'Maret', tahun: 2026, pendapatan: 24500000, pengeluaran: 19800000, laba: 4700000 },
    ],
    kasBank: [
      { code: '1101', name: 'Kas', saldo: 8500000 },
      { code: '1102', name: 'Bank BCA', saldo: 28500000 },
    ],
    transaksi: [
      { id: 1, date: '2026-03-28', desc: 'Pembayaran Produksi Video Brand Y', type: 'income', amount: 12000000, kategori: 'Produksi Video', akun: 'Bank BCA' },
      { id: 2, date: '2026-03-25', desc: 'YouTube AdSense Maret', type: 'income', amount: 3200000, kategori: 'AdSense', akun: 'Bank BCA' },
      { id: 3, date: '2026-03-22', desc: 'Sewa Drone DJI Air 3', type: 'expense', amount: 1500000, kategori: 'Equipment', akun: 'Kas' },
      { id: 4, date: '2026-03-20', desc: 'Gaji Tim Maret', type: 'expense', amount: 12000000, kategori: 'Gaji', akun: 'Bank BCA' },
      { id: 5, date: '2026-03-18', desc: 'Sponsorship Deal - Travel Vlog', type: 'income', amount: 8000000, kategori: 'Sponsorship', akun: 'Bank BCA' },
      { id: 6, date: '2026-03-15', desc: 'Perjalanan Shooting Singkawang', type: 'expense', amount: 4200000, kategori: 'Perjalanan', akun: 'Kas' },
    ]
  }
};

// Payroll Data (CEO-only access)
const payrollData = {
  employees: [
    { id: 1, name: 'Maulana Nuryudha Lase', nickname: 'Maulana', division: 'TWC', jobdesk: 'Operations', nominal: 1000000, kenaikan: 1000000, bank: 'BSI', noRek: '1146266366', atasNama: 'Maulana Nuryudha Lase', status: 'active' },
    { id: 2, name: 'Agustiansyah', nickname: 'Agus', division: 'TWC', jobdesk: 'Operations', nominal: 1000000, kenaikan: 1000000, bank: 'BSI', noRek: '1146265953', atasNama: 'Agustiansyah', status: 'active' },
    { id: 3, name: 'Musadadus Suudi', nickname: 'Musad', division: 'TWC', jobdesk: 'Operations', nominal: 700000, kenaikan: 850000, bank: 'Bank Jago', noRek: '501257033213', atasNama: 'Musadadus Suudi', status: 'active' },
    { id: 4, name: 'Abdul Aziz Redha', nickname: 'Reda Aziz', division: 'Kultur Kelana', jobdesk: 'Content Creator', nominal: 500000, kenaikan: 750000, bank: 'BSI', noRek: '9847135910', atasNama: 'Abdul Aziz Redha', status: 'active' },
    { id: 5, name: 'M Andi Maulana', nickname: 'Gusti M. Andi', division: 'WanderKids', jobdesk: 'Headmaster', nominal: 500000, kenaikan: 750000, bank: 'Mandiri', noRek: '1460011905937', atasNama: 'M Andi Maulana', status: 'active' },
    { id: 6, name: 'Syaprida Fitria', nickname: 'Syafrida Fitri', division: 'WanderKids', jobdesk: 'Head Teacher', nominal: 700000, kenaikan: 750000, bank: 'BRI', noRek: '222301003878503', atasNama: 'Syaprida Fitria', status: 'active' },
    { id: 7, name: 'Delima', nickname: 'Delima', division: 'WanderKids', jobdesk: 'Teacher', nominal: 550000, kenaikan: 600000, bank: 'DANA', noRek: '', atasNama: 'Delima', status: 'active' },
    { id: 8, name: 'Misna Andayani', nickname: 'Misna', division: 'WanderKids', jobdesk: 'Teacher', nominal: 300000, kenaikan: 500000, bank: '', noRek: '', atasNama: 'Misna Andayani', status: 'active' },
    { id: 9, name: 'Rizkia Rahmawati', nickname: 'Rizkia', division: 'TWC', jobdesk: 'Graphic Designer', nominal: 1200000, kenaikan: 1200000, bank: '', noRek: '', atasNama: 'Rizkia Rahmawati', status: 'active' },
    { id: 10, name: 'Pandi Bahrun', nickname: 'Pandi', division: 'TWC', jobdesk: 'Content Creator', nominal: 300000, kenaikan: 500000, bank: 'BSI', noRek: '7146815523', atasNama: 'Sindi', status: 'active' },
    { id: 11, name: 'Muhammad Ilham', nickname: 'Bills Septian', division: 'Kultur Kelana', jobdesk: 'Website & Inovasi', nominal: 500000, kenaikan: 1500000, bank: 'BCA', noRek: '291714888', atasNama: 'Muhammad Ilham', status: 'active' },
    { id: 12, name: 'Nabil Fakhrurrojy', nickname: 'Nabil', division: 'Kultur Kelana', jobdesk: 'Talent', nominal: 250000, kenaikan: 300000, bank: 'Bank Kalbar', noRek: '1152179355', atasNama: 'Nabil Fakhrurrojy', status: 'active' },
    { id: 13, name: 'Hendi Gusnadi', nickname: 'Maulana (STARLINK)', division: 'STARLINK', jobdesk: 'Operations', nominal: 250000, kenaikan: 5000000, bank: 'BCA', noRek: '292378619', atasNama: 'Hendi Gusnadi', status: 'active' },
    { id: 14, name: 'Ilham', nickname: 'Ilham', division: 'TWC', jobdesk: 'Support', nominal: 500000, kenaikan: 0, bank: '', noRek: '', atasNama: '', status: 'active' },
    { id: 15, name: 'Hendi Gusnadi', nickname: 'Hendi', division: 'TWC', jobdesk: 'CEO', nominal: 5000000, kenaikan: 0, bank: 'BCA', noRek: '292378619', atasNama: 'Hendi Gusnadi', status: 'active' },
  ],
  totalGajiLama: 8250000,
  totalGajiBaru: 14700000,
  paymentHistory: [
    { id: 1, month: 'Januari 2026', totalPaid: 14700000, status: 'paid', date: '2026-01-05' },
    { id: 2, month: 'Februari 2026', totalPaid: 14700000, status: 'paid', date: '2026-02-05' },
    { id: 3, month: 'Maret 2026', totalPaid: 14700000, status: 'paid', date: '2026-03-05' },
    { id: 4, month: 'April 2026', totalPaid: 0, status: 'pending', date: '2026-04-05' },
  ]
};

// General Affair Data
const generalAffairData = {
  utilities: [
    { id: 1, name: 'Listrik', nominal: 500000, jatuhTempo: 'Bulanan', noRef: '56213523113', atasNama: 'Billi Mugianto', category: 'utility', status: 'active' },
    { id: 2, name: 'PDAM', nominal: 75000, jatuhTempo: 'Tgl 1', noRef: '10410939', atasNama: 'Billi Mugianto', category: 'utility', status: 'active' },
    { id: 3, name: 'Internet', nominal: 165000, jatuhTempo: 'Tgl 25', bank: 'BCA', noRef: '5165022251', atasNama: 'Tutut Haryani', category: 'utility', status: 'active' },
  ],
  subscriptions: [
    { id: 4, name: 'ChatGPT', nominal: 0, jatuhTempo: 'Bulanan', category: 'subscription', status: 'active', note: 'Tools AI' },
    { id: 5, name: 'Website Kultur Kelana', nominal: 300000, jatuhTempo: 'Pertahun', bank: 'BCA', noRef: '1711269776', atasNama: 'Riyo Niardo', category: 'subscription', status: 'active' },
  ],
  vendorPayments: [
    { id: 6, name: 'VPN & Server - Reinhart', vendor: 'Reinhart Rudolf Humiang', nominal: 1300000, jatuhTempo: 'Tgl 1', bank: 'BCA', noRek: '292520482', category: 'vendor', status: 'active' },
    { id: 7, name: 'VPN & Server - TS Tech', vendor: 'Teruno', nominal: 100000, jatuhTempo: 'Tgl 1', bank: 'BCA', noRek: '1711654831', category: 'vendor', status: 'active' },
    { id: 8, name: 'Bandwith Starlink #1', vendor: 'hendigusnadi@gmail.com', nominal: 2395000, jatuhTempo: 'Tgl 1', category: 'vendor', status: 'active' },
    { id: 9, name: 'Bandwith Starlink #2', vendor: 'kelanadiscover.wifi@gmail.com', nominal: 2186000, jatuhTempo: 'Tgl 1', category: 'vendor', status: 'active' },
    { id: 10, name: 'Bandwith Starlink #3', vendor: 'design.hendigusnadi@gmail.com', nominal: 1916000, jatuhTempo: 'Tgl 5', category: 'vendor', status: 'active' },
    { id: 11, name: 'Bandwith Starlink #4', vendor: 'dedikasi.idea@gmail.com', nominal: 1708000, jatuhTempo: 'Tgl 16', category: 'vendor', status: 'active' },
    { id: 12, name: 'Bandwith Starlink #5', vendor: 'dedikasi.id@gmail.com', nominal: 1708000, jatuhTempo: 'Tgl 21', category: 'vendor', status: 'active' },
    { id: 13, name: 'Bandwith Starlink #6', vendor: 'insankelana.travel@gmail.com', nominal: 1229000, jatuhTempo: 'Tgl 23', category: 'vendor', status: 'active' },
    { id: 14, name: 'Maintenance Alat', vendor: 'Semua Titik', nominal: 0, jatuhTempo: '-', category: 'vendor', status: 'belum dibudgetkan' },
    { id: 15, name: 'Konten', vendor: '-', nominal: 1000000, jatuhTempo: 'Tgl 1', category: 'vendor', status: 'active' },
    { id: 16, name: 'Media Pembelajaran', vendor: '-', nominal: 800000, jatuhTempo: 'Tgl 1', category: 'vendor', status: 'active' },
  ],
  rumahtangga: [
    { id: 17, name: 'Air Galon', nominal: 15000, frequency: 'Per galon', estMonthly: 60000, category: 'rumah_tangga' },
    { id: 18, name: 'Air Mineral (Kardus)', nominal: 25000, frequency: 'Per kardus', estMonthly: 50000, category: 'rumah_tangga' },
    { id: 19, name: 'Tisu', nominal: 15000, frequency: 'Per pack', estMonthly: 30000, category: 'rumah_tangga' },
    { id: 20, name: 'ATK (Pensil, Pulpen, Spidol, dll)', nominal: 50000, frequency: 'Per bulan', estMonthly: 50000, category: 'rumah_tangga' },
    { id: 21, name: 'Sabun & Pembersih', nominal: 30000, frequency: 'Per bulan', estMonthly: 30000, category: 'rumah_tangga' },
    { id: 22, name: 'Snack Meeting', nominal: 50000, frequency: 'Per meeting', estMonthly: 200000, category: 'rumah_tangga' },
  ],
  mitraPayments: [
    { id: 23, name: 'Uang Binaan - Mitra Strategis', nominal: 500000, frequency: '2x/tahun (THR & Hadiah)', category: 'mitra' },
    { id: 24, name: 'Uang Binaan - Mitra Biasa', nominal: 500000, frequency: '2x/tahun (THR & Hadiah)', category: 'mitra' },
    { id: 25, name: 'Uang Binaan - Mitra Jauh', nominal: 0, frequency: 'Bonus Akhir Tahun', category: 'mitra' },
  ],
  hutang: [
    { id: 26, name: 'Hutang - Agus', nominal: 2500000, status: 'outstanding', category: 'hutang' },
  ],
  budgetSummary: {
    kelanaDiscover: { bandwidth: 11142000, serverVpn: 1400000, maintenance: 3000000 },
    wanderKids: { mediaPembelajaran: 800000 },
    meeting: 750000,
    generalAffair: 50000,
    totalTagihanUtilitas: 1540000,
    totalVendor: 12542000,
    grandTotal: 24132000,
  }
};

// Pengajuan Data
const pengajuanData = [
  // Reimburse
  { id: 1, type: 'reimburse', title: 'Reimburse Transport Shooting Kelana Rasa Ep.4', requester: 'Tian Prasetyawan', requesterId: 3, brand: 'kelana', amount: 350000, date: '2026-03-28', deadline: '2026-04-10', status: 'approved', pic: 'Reda Hidayatullah', picId: 2, category: 'Transport', receipt: true, notes: 'Grab + BBM ke Pasar Flamboyan', approvedDate: '2026-03-30', approvedBy: 'Hendi Gusnadi' },
  { id: 2, type: 'reimburse', title: 'Reimburse Beli Bahan Pop Up Class Donut', requester: 'Gusti Ramadhan', requesterId: 4, brand: 'kids', amount: 275000, date: '2026-03-25', deadline: '2026-04-05', status: 'paid', pic: 'Reda Hidayatullah', picId: 2, category: 'Bahan Kegiatan', receipt: true, notes: 'Tepung, mentega, gula, topping', approvedDate: '2026-03-26', approvedBy: 'Hendi Gusnadi', paidDate: '2026-03-28' },
  { id: 3, type: 'reimburse', title: 'Reimburse Meeting Client di Cafe', requester: 'Hendi Gusnadi', requesterId: 1, brand: 'insan', amount: 185000, date: '2026-04-01', deadline: '2026-04-15', status: 'pending', pic: 'Reda Hidayatullah', picId: 2, category: 'Meeting', receipt: true, notes: '2 pax meeting dengan calon mitra Lemukutan' },
  { id: 4, type: 'reimburse', title: 'Reimburse Cetak Brosur STIKARA', requester: 'Maulana Ahmad', requesterId: 6, brand: 'lab', amount: 450000, date: '2026-04-02', deadline: '2026-04-12', status: 'pending', pic: 'Reda Hidayatullah', picId: 2, category: 'Marketing', receipt: false, notes: '500 lembar brosur A5 full color' },
  { id: 5, type: 'reimburse', title: 'Reimburse Parkir & Tol Event Sampoerna', requester: 'Reda Hidayatullah', requesterId: 2, brand: 'insan', amount: 95000, date: '2026-03-20', deadline: '2026-04-03', status: 'rejected', pic: 'Hendi Gusnadi', picId: 1, category: 'Transport', receipt: false, notes: 'Bukti hilang', rejectedReason: 'Tidak ada bukti pembayaran/struk' },
  // Barang
  { id: 6, type: 'barang', title: 'Pengajuan Laptop untuk Desainer Baru', requester: 'Rizkia Rahmawati', requesterId: 7, brand: 'twc', amount: 8500000, date: '2026-03-15', deadline: '2026-04-30', status: 'approved', pic: 'Hendi Gusnadi', picId: 1, category: 'Elektronik', notes: 'Laptop spek desain (min. i5, 16GB RAM, SSD 512GB)', approvedDate: '2026-03-18', approvedBy: 'Hendi Gusnadi', urgency: 'high' },
  { id: 7, type: 'barang', title: 'Pengajuan Spidol Whiteboard & Penghapus', requester: 'Gusti Ramadhan', requesterId: 4, brand: 'kids', amount: 85000, date: '2026-04-01', deadline: '2026-04-07', status: 'approved', pic: 'Reda Hidayatullah', picId: 2, category: 'ATK', notes: '6 spidol warna + 2 penghapus', approvedDate: '2026-04-02', approvedBy: 'Hendi Gusnadi', urgency: 'medium' },
  { id: 8, type: 'barang', title: 'Pengajuan Tripod & Ring Light untuk Konten', requester: 'Pandi Kusuma', requesterId: 8, brand: 'twc', amount: 750000, date: '2026-04-03', deadline: '2026-04-15', status: 'pending', pic: 'Hendi Gusnadi', picId: 1, category: 'Elektronik', notes: 'Tripod 2m + Ring Light 18" untuk studio mini', urgency: 'medium' },
  { id: 9, type: 'barang', title: 'Pengajuan Kursi Tambahan Ruang Kelas', requester: 'Syafrida Fitri', requesterId: 6, brand: 'kids', amount: 1200000, date: '2026-03-28', deadline: '2026-04-20', status: 'in_review', pic: 'Hendi Gusnadi', picId: 1, category: 'Furniture', notes: '6 kursi anak untuk kelas baru (murid bertambah)', urgency: 'high' },
  { id: 10, type: 'barang', title: 'Pengajuan Galon Dispenser Tambahan', requester: 'Maulana Ahmad', requesterId: 6, brand: 'twc', amount: 250000, date: '2026-04-02', deadline: '2026-04-10', status: 'pending', pic: 'Reda Hidayatullah', picId: 2, category: 'Rumah Tangga', notes: 'Dispenser untuk ruang meeting', urgency: 'low' },
  // Uang
  { id: 11, type: 'uang', title: 'Pengajuan Dana Operasional Trip Lemukutan', requester: 'Gusti Ramadhan', requesterId: 4, brand: 'insan', amount: 3500000, date: '2026-04-01', deadline: '2026-04-15', status: 'approved', pic: 'Reda Hidayatullah', picId: 2, category: 'Operasional Trip', notes: 'BBM kapal, makan 3 hari, akomodasi lokal, tip guide', approvedDate: '2026-04-03', approvedBy: 'Hendi Gusnadi' },
  { id: 12, type: 'uang', title: 'Pengajuan Dana Marketing Open House WanderKids', requester: 'Gusti Ramadhan', requesterId: 4, brand: 'kids', amount: 1500000, date: '2026-04-05', deadline: '2026-04-20', status: 'pending', pic: 'Hendi Gusnadi', picId: 1, category: 'Marketing Event', notes: 'Dekorasi, snack, banner, doorprize untuk parents day' },
  { id: 13, type: 'uang', title: 'Pengajuan Kas Kecil Bulanan April', requester: 'Reda Hidayatullah', requesterId: 2, brand: 'twc', amount: 2000000, date: '2026-04-01', deadline: '2026-04-05', status: 'paid', pic: 'Hendi Gusnadi', picId: 1, category: 'Kas Kecil', notes: 'Kas kecil operasional kantor bulan April', approvedDate: '2026-04-01', approvedBy: 'Hendi Gusnadi', paidDate: '2026-04-02' },
  { id: 14, type: 'uang', title: 'Pengajuan Dana Produksi Kelana Rasa Ep.5', requester: 'Tian Prasetyawan', requesterId: 3, brand: 'kelana', amount: 2800000, date: '2026-04-03', deadline: '2026-04-11', status: 'in_review', pic: 'Hendi Gusnadi', picId: 1, category: 'Produksi Konten', notes: 'Crew 3 orang x 2 hari, sewa alat, transport, makan' },
  { id: 15, type: 'uang', title: 'Pengajuan Dana Iklan Google Ads STIKARA', requester: 'Bg Billy', requesterId: 5, brand: 'lab', amount: 5000000, date: '2026-03-25', deadline: '2026-04-01', status: 'rejected', pic: 'Hendi Gusnadi', picId: 1, category: 'Digital Ads', notes: 'Budget iklan 1 bulan untuk campaign PMB', rejectedReason: 'Budget terlalu besar, ajukan Rp 2jt dulu sebagai trial' },
];

// Avatar Component
const Avatar = ({ initials, color, size = 'sm' }) => {
  const sizeClasses = { sm: 'w-8 h-8 text-xs', md: 'w-10 h-10 text-sm', lg: 'w-12 h-12 text-base' };
  return (
    <div className={`${sizeClasses[size]} rounded-full flex items-center justify-center text-white font-bold`} style={{ backgroundColor: color }}>
      {initials}
    </div>
  );
};

// Budget Card Component
const BudgetCard = ({ budget, onClick }) => {
  const percentageUsed = (budget.actual / budget.planned) * 100;
  const isOverbudget = percentageUsed > 100;
  const isWarning = percentageUsed > 95;
  const color = isOverbudget ? '#ef4444' : isWarning ? '#f59e0b' : '#10b981';

  return (
    <div onClick={onClick} className="bg-white rounded-lg p-4 shadow-md hover:shadow-lg transition cursor-pointer border-l-4" style={{ borderColor: color }}>
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="font-semibold text-gray-900">{budget.name}</h3>
          <p className="text-xs text-gray-500">{budget.period}</p>
        </div>
        {isOverbudget && <div className="text-red-500 text-xl">!</div>}
      </div>
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Rp {(budget.planned / 1000000).toFixed(0)}jt</span>
          <span className="font-semibold">{percentageUsed.toFixed(0)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div className="h-2 rounded-full" style={{ width: `${Math.min(percentageUsed, 100)}%`, backgroundColor: color }}></div>
        </div>
      </div>
    </div>
  );
};

// Task Kanban Card
const TaskCard = ({ task, onStatusChange }) => {
  const priorityColors = { High: '#ef4444', Medium: '#f59e0b', Low: '#10b981' };
  const assignee = TEAM_MEMBERS.find(m => m.id === task.assignee);
  const isOverdue = new Date(task.dueDate) < new Date();

  return (
    <div className="bg-white rounded-lg p-3 shadow-sm mb-3 border-l-2" style={{ borderColor: priorityColors[task.priority] }}>
      <div className="flex items-start justify-between mb-2">
        <h4 className="text-sm font-semibold text-gray-900 flex-1">{task.title}</h4>
        {task.recurring && <Repeat2 size={14} className="text-blue-500 flex-shrink-0" />}
      </div>
      <div className="flex items-center justify-between text-xs">
        <Avatar initials={assignee.avatar} color={assignee.color} size="sm" />
        <span className={`${isOverdue ? 'text-red-500 font-semibold' : 'text-gray-500'}`}>
          {new Date(task.dueDate).toLocaleDateString('id-ID', { month: 'short', day: 'numeric' })}
        </span>
      </div>
    </div>
  );
};

// Content Type Indicator
const getContentColor = (type) => {
  const colors = {
    image: '#10b981',
    carousel: '#f59e0b',
    reels: '#f97316',
    youtube: '#ef4444',
    story: '#3b82f6',
    branding: '#8b5cf6'
  };
  return colors[type] || '#6b7280';
};

// WANDERER'S COMPASS DATA
const compassData = {
  team: [
    {
      id: 1, name: 'Hendi Gusnadi', role: 'CEO & Founder', avatar: 'HG', color: '#3b82f6',
      mainResponsibility: 'Mengelola seluruh operasional The Wander Corp, pengambilan keputusan strategis, dan hubungan mitra/investor.',
      brandAssignment: ['twc', 'insan', 'kelana', 'akar', 'kids', 'lab', 'imanify'],
      authorityLevel: 'Super Admin — Full access semua keputusan tanpa approval',
      sopLinks: [
        { title: 'SOP Pengambilan Keputusan Strategis', url: '#', type: 'document' },
        { title: 'Panduan Brand Review Bulanan', url: '#', type: 'video' },
      ],
      recurringTasks: [
        { id: 't1', task: 'Review Dashboard TWC OS', frequency: 'daily', time: '08:00', priority: 'high', kpiLinked: true },
        { id: 't2', task: 'Cek Cash Flow & Outstanding Payment', frequency: 'daily', time: '09:00', priority: 'high', kpiLinked: true },
        { id: 't3', task: 'Approve Pengajuan Tim', frequency: 'daily', time: '10:00', priority: 'medium', kpiLinked: false },
        { id: 't4', task: 'Weekly Sync All Hands Meeting', frequency: 'weekly', day: 'Senin', time: '09:00', priority: 'high', kpiLinked: true },
        { id: 't5', task: 'Review Laporan Keuangan Bulanan', frequency: 'monthly', date: 5, time: '10:00', priority: 'high', kpiLinked: true },
        { id: 't6', task: 'Evaluasi KPI/OKR Tim', frequency: 'monthly', date: 1, time: '09:00', priority: 'high', kpiLinked: true },
      ],
      schedule: [],
      kpiScore: 92,
      tasksCompletedToday: 4,
      totalTasksToday: 5,
    },
    {
      id: 2, name: 'Reda Hidayatullah', role: 'CFO / Finance Manager', avatar: 'RH', color: '#10b981',
      mainResponsibility: 'Mengelola keuangan seluruh brand, payroll, laporan keuangan, dan cash flow management.',
      brandAssignment: ['twc', 'insan', 'kids', 'kelana'],
      authorityLevel: 'Admin Finance — Bisa approve pengeluaran < Rp 5jt, di atas itu butuh approval CEO',
      sopLinks: [
        { title: 'SOP Input Transaksi Keuangan', url: '#', type: 'document' },
        { title: 'Panduan Rekonsiliasi Bank', url: '#', type: 'video' },
        { title: 'Template Laporan Keuangan Bulanan', url: '#', type: 'spreadsheet' },
      ],
      recurringTasks: [
        { id: 't7', task: 'Input Transaksi Harian ke Spreadsheet', frequency: 'daily', time: '09:00', priority: 'high', kpiLinked: true },
        { id: 't8', task: 'Rekonsiliasi Saldo Bank', frequency: 'daily', time: '16:00', priority: 'high', kpiLinked: true },
        { id: 't9', task: 'Update Cash Flow Report', frequency: 'weekly', day: 'Jumat', time: '08:00', priority: 'high', kpiLinked: true },
        { id: 't10', task: 'Proses Payroll Tim', frequency: 'monthly', date: 25, time: '10:00', priority: 'high', kpiLinked: true },
        { id: 't11', task: 'Laporan Keuangan Bulanan', frequency: 'monthly', date: 5, time: '09:00', priority: 'high', kpiLinked: true },
        { id: 't12', task: 'Bayar Tagihan Utilitas', frequency: 'monthly', date: 10, time: '10:00', priority: 'medium', kpiLinked: false },
      ],
      schedule: [],
      kpiScore: 88,
      tasksCompletedToday: 3,
      totalTasksToday: 4,
    },
    {
      id: 3, name: 'Tian Prasetyawan', role: 'Creative Director', avatar: 'TP', color: '#f59e0b',
      mainResponsibility: 'Memimpin produksi konten kreatif semua brand, konsep visual, dan quality control output kreatif.',
      brandAssignment: ['kelana', 'akar', 'imanify'],
      authorityLevel: 'Editor — Bisa publish konten setelah review, keputusan budget produksi butuh approval CEO',
      sopLinks: [
        { title: 'SOP Produksi Konten Video', url: '#', type: 'document' },
        { title: 'Brand Guidelines Kelana Discover', url: '#', type: 'document' },
        { title: 'Tutorial Editing Premiere Pro', url: '#', type: 'video' },
      ],
      recurringTasks: [
        { id: 't13', task: 'Review Content Calendar Minggu Ini', frequency: 'daily', time: '08:30', priority: 'high', kpiLinked: true },
        { id: 't14', task: 'Editing & Post-Production Video', frequency: 'daily', time: '10:00', priority: 'high', kpiLinked: true },
        { id: 't15', task: 'Upload Konten ke Platform', frequency: 'daily', time: '18:00', priority: 'medium', kpiLinked: true },
        { id: 't16', task: 'Content Review Session', frequency: 'weekly', day: 'Rabu', time: '13:00', priority: 'high', kpiLinked: true },
        { id: 't17', task: 'Shooting Schedule Planning', frequency: 'weekly', day: 'Jumat', time: '14:00', priority: 'medium', kpiLinked: false },
      ],
      schedule: [],
      kpiScore: 85,
      tasksCompletedToday: 5,
      totalTasksToday: 5,
    },
    {
      id: 4, name: 'Gusti Ramadhan', role: 'Project Manager / Operations', avatar: 'GR', color: '#8b5cf6',
      mainResponsibility: 'Mengkoordinasikan proyek lintas brand, logistik trip, dan manajemen mitra lapangan.',
      brandAssignment: ['insan', 'kelana', 'twc'],
      authorityLevel: 'Editor — Bisa manage project timeline, keputusan partnership butuh approval CEO',
      sopLinks: [
        { title: 'SOP Manajemen Trip', url: '#', type: 'document' },
        { title: 'Checklist Persiapan Open Trip', url: '#', type: 'document' },
        { title: 'Panduan Koordinasi Mitra', url: '#', type: 'video' },
      ],
      recurringTasks: [
        { id: 't18', task: 'Update Project Timeline & Status', frequency: 'daily', time: '08:00', priority: 'high', kpiLinked: true },
        { id: 't19', task: 'Koordinasi Mitra Lapangan', frequency: 'daily', time: '09:30', priority: 'medium', kpiLinked: false },
        { id: 't20', task: 'Cek Logistik & Persiapan Trip', frequency: 'weekly', day: 'Selasa', time: '10:00', priority: 'high', kpiLinked: true },
        { id: 't21', task: 'Laporan Progress Proyek', frequency: 'weekly', day: 'Jumat', time: '15:00', priority: 'high', kpiLinked: true },
        { id: 't22', task: 'Review Partnership & MoU', frequency: 'monthly', date: 15, time: '10:00', priority: 'medium', kpiLinked: false },
      ],
      schedule: [
        { day: 'Senin-Jumat', time: '08:00-17:00', activity: 'Office / Remote' },
        { day: 'Sabtu', time: '06:00-18:00', activity: 'Field Trip (jika ada open trip)' },
      ],
      kpiScore: 78,
      tasksCompletedToday: 2,
      totalTasksToday: 4,
    },
    {
      id: 5, name: 'Maulana Ahmad', role: 'Designer & Digital Marketing', avatar: 'MA', color: '#14b8a6',
      mainResponsibility: 'Desain grafis semua brand, kampanye digital marketing, dan manajemen aset visual.',
      brandAssignment: ['twc', 'lab', 'imanify', 'kids'],
      authorityLevel: 'Editor — Bisa publish desain setelah approval Creative Director',
      sopLinks: [
        { title: 'SOP Desain Konten Instagram', url: '#', type: 'document' },
        { title: 'Brand Asset Library', url: '#', type: 'document' },
        { title: 'Tutorial Canva & Figma', url: '#', type: 'video' },
      ],
      recurringTasks: [
        { id: 't23', task: 'Desain Feed Instagram (batch)', frequency: 'daily', time: '09:00', priority: 'high', kpiLinked: true },
        { id: 't24', task: 'Update Instagram Story', frequency: 'daily', time: '11:00', priority: 'medium', kpiLinked: true },
        { id: 't25', task: 'Revisi Desain dari Feedback', frequency: 'daily', time: '14:00', priority: 'medium', kpiLinked: false },
        { id: 't26', task: 'Cek Analytics & Ads Performance', frequency: 'weekly', day: 'Senin', time: '10:00', priority: 'high', kpiLinked: true },
        { id: 't27', task: 'Laporan Digital Marketing Bulanan', frequency: 'monthly', date: 3, time: '10:00', priority: 'high', kpiLinked: true },
      ],
      schedule: [],
      kpiScore: 82,
      tasksCompletedToday: 3,
      totalTasksToday: 5,
    },
    {
      id: 6, name: 'Pandi Kusuma', role: 'Content Creator & Videographer', avatar: 'PK', color: '#ef4444',
      mainResponsibility: 'Produksi konten video, shooting lapangan, dan pengelolaan media library.',
      brandAssignment: ['kelana', 'insan', 'imanify'],
      authorityLevel: 'Viewer+ — Bisa upload raw footage, editing butuh approval Creative Director',
      sopLinks: [
        { title: 'SOP Shooting Video Lapangan', url: '#', type: 'document' },
        { title: 'Checklist Equipment Shooting', url: '#', type: 'document' },
        { title: 'Panduan Color Grading', url: '#', type: 'video' },
      ],
      recurringTasks: [
        { id: 't28', task: 'Cek & Persiapan Equipment', frequency: 'daily', time: '08:00', priority: 'medium', kpiLinked: false },
        { id: 't29', task: 'Shooting / Take Konten', frequency: 'daily', time: '09:00', priority: 'high', kpiLinked: true },
        { id: 't30', task: 'Transfer & Backup Footage', frequency: 'daily', time: '17:00', priority: 'high', kpiLinked: true },
        { id: 't31', task: 'Edit Highlight Reel', frequency: 'weekly', day: 'Kamis', time: '10:00', priority: 'medium', kpiLinked: true },
      ],
      schedule: [
        { day: 'Senin-Rabu', time: '08:00-17:00', activity: 'Studio / Office' },
        { day: 'Kamis-Sabtu', time: '06:00-18:00', activity: 'Field Shooting' },
      ],
      kpiScore: 75,
      tasksCompletedToday: 2,
      totalTasksToday: 4,
    },
    {
      id: 7, name: 'Kia Putri', role: 'Developer & Tech Lead', avatar: 'KP', color: '#f97316',
      mainResponsibility: 'Pengembangan TWC OS, manajemen infrastruktur digital, dan support teknis semua brand.',
      brandAssignment: ['twc', 'lab', 'kids'],
      authorityLevel: 'Admin Tech — Full access ke sistem teknis, deployment butuh approval CEO',
      sopLinks: [
        { title: 'SOP Deployment & Git Workflow', url: '#', type: 'document' },
        { title: 'Dokumentasi API TWC OS', url: '#', type: 'document' },
        { title: 'Tutorial Setup Development Environment', url: '#', type: 'video' },
      ],
      recurringTasks: [
        { id: 't32', task: 'Review Pull Requests & Code Review', frequency: 'daily', time: '09:00', priority: 'high', kpiLinked: true },
        { id: 't33', task: 'Bug Fixing & Maintenance', frequency: 'daily', time: '10:00', priority: 'high', kpiLinked: true },
        { id: 't34', task: 'Sprint Planning & Standup', frequency: 'weekly', day: 'Senin', time: '10:00', priority: 'high', kpiLinked: true },
        { id: 't35', task: 'Backup Database & Server Monitoring', frequency: 'weekly', day: 'Minggu', time: '20:00', priority: 'high', kpiLinked: true },
        { id: 't36', task: 'Security Audit & Update Dependencies', frequency: 'monthly', date: 1, time: '10:00', priority: 'high', kpiLinked: true },
      ],
      schedule: [],
      kpiScore: 90,
      tasksCompletedToday: 4,
      totalTasksToday: 5,
    },
  ]
};

// SETTINGS CONFIG DATA
const settingsConfig = {
  taskCategories: [
    { id: 1, name: 'Content Production', color: '#3b82f6', isActive: true },
    { id: 2, name: 'Meeting', color: '#8b5cf6', isActive: true },
    { id: 3, name: 'Creative Brief', color: '#f59e0b', isActive: true },
    { id: 4, name: 'Administrative', color: '#6b7280', isActive: true },
    { id: 5, name: 'Finance & Accounting', color: '#10b981', isActive: true },
    { id: 6, name: 'Trip & Logistics', color: '#ef4444', isActive: true },
    { id: 7, name: 'Tech & Development', color: '#14b8a6', isActive: true },
    { id: 8, name: 'Marketing & Ads', color: '#ec4899', isActive: true },
  ],
  priorityLevels: [
    { id: 1, name: 'Critical', color: '#dc2626', weight: 4 },
    { id: 2, name: 'High', color: '#f59e0b', weight: 3 },
    { id: 3, name: 'Medium', color: '#3b82f6', weight: 2 },
    { id: 4, name: 'Low', color: '#6b7280', weight: 1 },
  ],
  financeCategories: {
    income: ['Pendapatan Trip', 'Sponsorship', 'Content Creation Fee', 'Merchandise', 'Biaya Pendidikan', 'Lain-lain'],
    expense: ['Gaji & Payroll', 'Sewa & Utilitas', 'Transport & Logistik', 'Equipment & Produksi', 'Marketing & Ads', 'Biaya AI Tools', 'Langganan Software', 'Langganan Starlink', 'Konsumsi & Rumah Tangga', 'Lain-lain'],
  },
  financeThresholds: {
    warningPercent: 85,
    criticalPercent: 95,
    currency: 'IDR',
    taxPercent: 0,
  },
  roles: [
    { id: 1, name: 'Super Admin', level: 4, description: 'Full access ke semua fitur dan data', canApprove: true, canDelete: true, canManageBrands: true },
    { id: 2, name: 'Admin', level: 3, description: 'Bisa edit data dan approve pengajuan sesuai limit', canApprove: true, canDelete: false, canManageBrands: false },
    { id: 3, name: 'Editor', level: 2, description: 'Bisa input dan edit data, tidak bisa approve', canApprove: false, canDelete: false, canManageBrands: false },
    { id: 4, name: 'Viewer', level: 1, description: 'Hanya bisa melihat data yang di-assign', canApprove: false, canDelete: false, canManageBrands: false },
  ],
  userAccess: [
    { userId: 1, name: 'Hendi Gusnadi', role: 'Super Admin', brands: ['all'] },
    { userId: 2, name: 'Reda Hidayatullah', role: 'Admin', brands: ['twc', 'insan', 'kids', 'kelana'] },
    { userId: 3, name: 'Tian Prasetyawan', role: 'Editor', brands: ['kelana', 'akar', 'imanify'] },
    { userId: 4, name: 'Gusti Ramadhan', role: 'Editor', brands: ['insan', 'kelana', 'twc'] },
    { userId: 5, name: 'Maulana Ahmad', role: 'Editor', brands: ['twc', 'lab', 'imanify', 'kids'] },
    { userId: 6, name: 'Pandi Kusuma', role: 'Viewer', brands: ['kelana', 'insan', 'imanify'] },
    { userId: 7, name: 'Kia Putri', role: 'Admin', brands: ['twc', 'lab', 'kids'] },
  ],
  notificationTemplates: [
    { id: 1, name: 'Daily Checklist Reminder', channel: 'whatsapp', time: '07:30', message: 'Selamat pagi {name}! Jangan lupa cek Daily Checklist kamu hari ini di TWC OS.', isActive: true },
    { id: 2, name: 'Overdue Task Warning', channel: 'whatsapp', time: '12:00', message: 'Halo {name}, ada {count} tugas yang belum selesai. Segera cek TWC OS!', isActive: true },
    { id: 3, name: 'Weekly Report Reminder', channel: 'email', time: '08:00', day: 'Jumat', message: 'Reminder: Laporan mingguan harus diserahkan hari ini sebelum jam 17:00.', isActive: true },
    { id: 4, name: 'Payroll Notification', channel: 'whatsapp', time: '10:00', date: 25, message: 'Payroll bulan ini sudah diproses. Silakan cek slip gaji di TWC OS.', isActive: false },
  ],
};

// Main App Component
export default function TWCOSPrototype() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [selectedBrand, setSelectedBrand] = useState('all');
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [selectedBudget, setSelectedBudget] = useState(null);
  const [financePage, setFinancePage] = useState('laba-rugi');
  const [financeBrand, setFinanceBrand] = useState('kids');
  const [financeEditMode, setFinanceEditMode] = useState(false);
  const [financeData, setFinanceData] = useState(multiBrandFinance);
  const [newTransaksi, setNewTransaksi] = useState({ date: '', desc: '', type: 'income', amount: '', kategori: '', akun: '' });
  const [showAddTransaksi, setShowAddTransaksi] = useState(false);
  const [docView, setDocView] = useState('links');
  const [tasks, setTasks] = useState(mockTaskData);
  const [contentItems, setContentItems] = useState(notionContentData);
  const [newTaskForm, setNewTaskForm] = useState({ title: '', brand: 'twc', priority: 'Medium', dueDate: '' });
  const [showNewTaskForm, setShowNewTaskForm] = useState(false);
  const [reportView, setReportView] = useState('menu');
  const [activeBoard, setActiveBoard] = useState('all');
  const [contentView, setContentView] = useState('board');
  const [contentCalDate, setContentCalDate] = useState(new Date(2026, 3, 1));
  const [selectedContentItem, setSelectedContentItem] = useState(null);
  const [calendarView, setCalendarView] = useState('monthly');
  const [calendarDate, setCalendarDate] = useState(new Date(2026, 3, 1));
  const [selectedCalEvent, setSelectedCalEvent] = useState(null);
  const [crmView, setCrmView] = useState('all');
  const [assetFilter, setAssetFilter] = useState('all');
  const [docFilter, setDocFilter] = useState('all');
  const [meetingFilter, setMeetingFilter] = useState('all');
  const [selectedMeeting, setSelectedMeeting] = useState(null);
  const [payrollAuth, setPayrollAuth] = useState(false);
  const [payrollPin, setPayrollPin] = useState('');
  const [gaTab, setGaTab] = useState('overview');
  const [showPayrollDetail, setShowPayrollDetail] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [pengajuanType, setPengajuanType] = useState('all');
  const [pengajuanStatus, setPengajuanStatus] = useState('all');
  const [selectedPengajuan, setSelectedPengajuan] = useState(null);
  const [pengajuanList, setPengajuanList] = useState(pengajuanData);

  // Wanderer's Compass states
  const [compassView, setCompassView] = useState('manager');
  const [compassPerson, setCompassPerson] = useState(1);
  const [compassTab, setCompassTab] = useState('daily');
  const [compassTaskChecks, setCompassTaskChecks] = useState({});

  // Settings states
  const [settingsTab, setSettingsTab] = useState('brands');
  const [settingsData, setSettingsData] = useState(settingsConfig);
  const [settingsEditItem, setSettingsEditItem] = useState(null);
  const [showSettingsForm, setShowSettingsForm] = useState(false);

  const filteredBrandMetrics = selectedBrand === 'all'
    ? mockBrandMetrics
    : mockBrandMetrics.filter(b => b.id === selectedBrand);

  const overbudgetCount = mockFinanceData.budgets.filter(b => (b.actual / b.planned) > 0.95).length;
  const overdueTasks = tasks.filter(t => new Date(t.dueDate) < new Date() && t.status !== 'Done').length;

  const handleAddTask = () => {
    if (newTaskForm.title && newTaskForm.dueDate) {
      const newTask = {
        id: Math.max(...tasks.map(t => t.id), 0) + 1,
        ...newTaskForm,
        status: 'Not Started',
        recurring: false,
        assignee: 1
      };
      setTasks([...tasks, newTask]);
      setNewTaskForm({ title: '', brand: 'twc', priority: 'Medium', dueDate: '' });
      setShowNewTaskForm(false);
    }
  };

  const handleContentStatusChange = (id, newStatus) => {
    setContentItems(contentItems.map(item =>
      item.id === id ? { ...item, status: newStatus } : item
    ));
  };

  const getTasksByStatus = (status) => tasks.filter(t => t.status === status);
  const taskStatuses = ['Not Started', 'Script', 'Design', 'Editing', 'Done'];

  // Calculate global metrics
  const totalRevenue = mockBrandMetrics.reduce((sum, b) => sum + b.revenue, 0);
  const totalExpenses = mockBrandMetrics.reduce((sum, b) => sum + b.expenses, 0);
  const activeTasks = tasks.filter(t => t.status !== 'Done').length;
  const contentPipeline = contentItems.filter(c => c.status !== 'Post').length;
  const avgBudgetUsage = Math.round(mockBrandMetrics.reduce((sum, b) => sum + b.budgetUsage, 0) / mockBrandMetrics.length);

  // Render pages
  const renderDashboard = () => (
    <div className="space-y-6">
      {/* Global Health Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
        <div className="bg-white rounded-lg p-4 shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Total Revenue</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">Rp {(totalRevenue / 1000000).toFixed(0)}jt</p>
            </div>
            <ArrowUpRight className="text-green-500" size={24} />
          </div>
        </div>
        <div className="bg-white rounded-lg p-4 shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Total Expenses</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">Rp {(totalExpenses / 1000000).toFixed(0)}jt</p>
            </div>
            <ArrowDownRight className="text-red-500" size={24} />
          </div>
        </div>
        <div className="bg-white rounded-lg p-4 shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Active Tasks</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{activeTasks}</p>
            </div>
            <CheckSquare className="text-blue-500" size={24} />
          </div>
        </div>
        <div className="bg-white rounded-lg p-4 shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Content Pipeline</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{contentPipeline}</p>
            </div>
            <Calendar className="text-amber-500" size={24} />
          </div>
        </div>
        <div className="bg-white rounded-lg p-4 shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Overdue Tasks</p>
              <p className="text-2xl font-bold text-red-500 mt-1">{overdueTasks}</p>
            </div>
            <AlertCircle className="text-red-500" size={24} />
          </div>
        </div>
        <div className="bg-white rounded-lg p-4 shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Budget Health</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{avgBudgetUsage}%</p>
            </div>
            <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold`}
                 style={{ backgroundColor: avgBudgetUsage > 95 ? '#ef4444' : avgBudgetUsage > 80 ? '#f59e0b' : '#10b981' }}>
              {avgBudgetUsage}%
            </div>
          </div>
        </div>
      </div>

      {/* Brand Cards Grid */}
      <div>
        <h2 className="text-lg font-bold text-gray-900 mb-4">Brand Performance</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredBrandMetrics.map(brand => {
            const brandColor = BRANDS.find(b => b.id === brand.id)?.color || '#6b7280';
            return (
              <div key={brand.id} className="bg-white rounded-lg p-4 shadow-md hover:shadow-lg transition">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm" style={{ backgroundColor: brandColor }}>
                    {brand.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 text-sm">{brand.name}</h3>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Revenue</span>
                    <span className="font-semibold">Rp {(brand.revenue / 1000000).toFixed(0)}jt</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Tasks</span>
                    <span className="font-semibold">{brand.tasks}</span>
                  </div>
                  <div className="mt-3">
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-600">Budget</span>
                      <span className="font-semibold">{brand.budgetUsage}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="h-2 rounded-full"
                           style={{
                             width: `${brand.budgetUsage}%`,
                             backgroundColor: brand.budgetUsage > 95 ? '#ef4444' : brand.budgetUsage > 80 ? '#f59e0b' : '#10b981'
                           }}></div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg p-4 shadow-md">
          <h3 className="font-semibold text-gray-900 mb-4">Revenue vs Expenses (6 Bulan)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={mockChartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '6px' }} />
              <Legend />
              <Bar dataKey="revenue" fill="#3b82f6" name="Revenue (jt)" />
              <Bar dataKey="expenses" fill="#ef4444" name="Expenses (jt)" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-md">
          <h3 className="font-semibold text-gray-900 mb-4">Task Completion Rate</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={mockChartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '6px' }} />
              <Legend />
              <Line type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={2} name="Completion Rate %" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg p-4 shadow-md">
        <h3 className="font-semibold text-gray-900 mb-4">Recent Activity</h3>
        <div className="space-y-3">
          {mockNotifications.slice(0, 5).map(notif => (
            <div key={notif.id} className="flex items-start gap-3 pb-3 border-b border-gray-100 last:border-0">
              <div className={`w-2 h-2 rounded-full flex-shrink-0 mt-2`}
                   style={{ backgroundColor: notif.type === 'danger' ? '#ef4444' : notif.type === 'warning' ? '#f59e0b' : notif.type === 'success' ? '#10b981' : '#3b82f6' }}></div>
              <div className="flex-1">
                <p className="text-sm text-gray-900">{notif.message}</p>
                <p className="text-xs text-gray-500 mt-1">{notif.timestamp}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderFinance = () => {
    const brandData = financeData[financeBrand];
    if (!brandData) return <div className="text-gray-500">Pilih brand untuk melihat data keuangan.</div>;
    const fmt = (v) => new Intl.NumberFormat('id-ID').format(v);
    const fmtShort = (v) => {
      if (Math.abs(v) >= 1000000) return (v / 1000000).toFixed(1) + ' jt';
      if (Math.abs(v) >= 1000) return (v / 1000).toFixed(0) + ' rb';
      return v.toString();
    };
    const financePages = ['laba-rugi', 'neraca', 'laporan-bulanan', 'laporan-tahunan', 'kas-bank', 'transaksi'];
    const financePageLabels = { 'laba-rugi': 'Laba Rugi', 'neraca': 'Neraca', 'laporan-bulanan': 'Lap. Bulanan', 'laporan-tahunan': 'Lap. Tahunan', 'kas-bank': 'Kas & Bank', 'transaksi': 'Transaksi' };
    const financeBrands = [
      { id: 'kids', name: 'WanderKids', color: '#ec4899' },
      { id: 'insan', name: 'Insan Kelana', color: '#8b5cf6' },
      { id: 'akar', name: 'Kultur Kelana', color: '#f59e0b' },
      { id: 'kelana', name: 'Kelana Discover', color: '#10b981' },
    ];
    // Finance Navigation
    const financeNavBar = (
      <div className="bg-white border-b border-gray-200 mb-6 -mx-6 -mt-6 px-6 pt-4 pb-0">
        <div className="flex items-center gap-3 mb-4 flex-wrap">
          <span className="text-sm font-semibold text-gray-600">Brand:</span>
          {financeBrands.map(b => (
            <button key={b.id} onClick={() => setFinanceBrand(b.id)} className={`px-3 py-1.5 rounded-full text-xs font-bold transition ${financeBrand === b.id ? 'text-white shadow-md' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`} style={financeBrand === b.id ? { backgroundColor: b.color } : {}}>{b.name}</button>
          ))}
          <a href={`https://docs.google.com/spreadsheets/d/${brandData.spreadsheetId}`} target="_blank" rel="noopener noreferrer" className="ml-auto text-xs text-blue-500 hover:text-blue-600 flex items-center gap-1">
            <ArrowUpRight size={12} /> Buka Spreadsheet
          </a>
        </div>
        <div className="flex gap-1 overflow-x-auto">
          {financePages.map(page => (
            <button key={page} onClick={() => setFinancePage(page)} className={`px-4 py-3 font-semibold text-sm whitespace-nowrap border-b-2 transition ${financePage === page ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-600 hover:text-gray-900'}`}>{financePageLabels[page]}</button>
          ))}
        </div>
      </div>
    );

    // LABA RUGI
    if (financePage === 'laba-rugi') {
      const lr = brandData.labaRugi;
      const totalP = lr.pendapatan.reduce((s, i) => s + i.amount, 0);
      const totalH = lr.hpp.reduce((s, i) => s + i.amount, 0);
      const laba = totalP - totalH;
      return (
        <div className="space-y-6">
          {financeNavBar}
          <div className="bg-white rounded-lg p-6 shadow-md">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-gray-900">LAPORAN LABA RUGI</h2>
                <p className="text-gray-500 text-sm">{brandData.name} &mdash; Periode: {lr.periode}</p>
              </div>
              <button onClick={() => setFinanceEditMode(!financeEditMode)} className={`px-3 py-1.5 rounded-lg text-sm font-medium ${financeEditMode ? 'bg-green-500 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
                {financeEditMode ? 'Simpan' : 'Edit'}
              </button>
            </div>
            <div className="space-y-6">
              <div>
                <h3 className="text-base font-semibold text-gray-900 mb-3 pb-2 border-b-2 border-blue-500">PENDAPATAN</h3>
                <div className="space-y-2">
                  {lr.pendapatan.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center text-sm">
                      <span className="text-gray-700">{item.name}</span>
                      {financeEditMode ? (
                        <input type="number" value={item.amount} onChange={(e) => {
                          const updated = {...financeData};
                          updated[financeBrand].labaRugi.pendapatan[idx].amount = parseInt(e.target.value) || 0;
                          setFinanceData({...updated});
                        }} className="w-40 text-right px-2 py-1 border border-gray-300 rounded text-sm" />
                      ) : (
                        <span className="font-semibold">Rp {fmt(item.amount)}</span>
                      )}
                    </div>
                  ))}
                </div>
                <div className="flex justify-between text-base font-bold mt-4 pt-2 border-t border-gray-300">
                  <span>Total Pendapatan</span>
                  <span className="text-blue-600">Rp {fmt(totalP)}</span>
                </div>
              </div>
              <div>
                <h3 className="text-base font-semibold text-gray-900 mb-3 pb-2 border-b-2 border-orange-500">HARGA POKOK / BEBAN</h3>
                <div className="space-y-2">
                  {lr.hpp.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center text-sm">
                      <span className="text-gray-700">{item.name}</span>
                      {financeEditMode ? (
                        <input type="number" value={item.amount} onChange={(e) => {
                          const updated = {...financeData};
                          updated[financeBrand].labaRugi.hpp[idx].amount = parseInt(e.target.value) || 0;
                          setFinanceData({...updated});
                        }} className="w-40 text-right px-2 py-1 border border-gray-300 rounded text-sm" />
                      ) : (
                        <span className="font-semibold">Rp {fmt(item.amount)}</span>
                      )}
                    </div>
                  ))}
                </div>
                <div className="flex justify-between text-base font-bold mt-4 pt-2 border-t border-gray-300">
                  <span>Total HPP/Beban</span>
                  <span className="text-orange-600">Rp {fmt(totalH)}</span>
                </div>
              </div>
              <div className={`${laba >= 0 ? 'bg-green-50 border-green-300' : 'bg-red-50 border-red-300'} rounded-lg p-4 border-2`}>
                <div className="flex justify-between items-center">
                  <h3 className={`text-lg font-bold ${laba >= 0 ? 'text-green-900' : 'text-red-900'}`}>LABA / (RUGI) BERSIH</h3>
                  <span className={`text-2xl font-bold ${laba >= 0 ? 'text-green-600' : 'text-red-600'}`}>{laba >= 0 ? '+' : ''}Rp {fmt(laba)}</span>
                </div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-4">Breakdown Pengeluaran</h4>
                <ResponsiveContainer width="100%" height={280}>
                  <PieChart>
                    <Pie data={lr.hpp.filter(i => i.amount > 0)} dataKey="amount" nameKey="name" cx="50%" cy="50%" outerRadius={90} label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}>
                      {['#3b82f6','#f59e0b','#ef4444','#10b981','#8b5cf6','#ec4899','#14b8a6','#f97316','#06b6d4','#6b7280','#64748b'].map((c, i) => <Cell key={i} fill={c} />)}
                    </Pie>
                    <Tooltip formatter={(v) => `Rp ${fmt(v)}`} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      );
    }

    // NERACA
    if (financePage === 'neraca') {
      const n = brandData.neraca;
      const tAL = n.aset.lancar.reduce((s, i) => s + i.amount, 0);
      const tAT = n.aset.tetap.reduce((s, i) => s + i.amount, 0);
      const tA = tAL + tAT;
      const tKL = n.kewajiban.lancar.reduce((s, i) => s + i.amount, 0);
      const tE = n.kewajiban.ekuitas.reduce((s, i) => s + i.amount, 0);
      const tK = tKL + tE;
      return (
        <div className="space-y-6">
          {financeNavBar}
          <div className="bg-white rounded-lg p-6 shadow-md">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-gray-900">NERACA (BALANCE SHEET)</h2>
                <p className="text-gray-500 text-sm">{brandData.name} &mdash; Per {n.periode}</p>
              </div>
              <button onClick={() => setFinanceEditMode(!financeEditMode)} className={`px-3 py-1.5 rounded-lg text-sm font-medium ${financeEditMode ? 'bg-green-500 text-white' : 'bg-gray-100 text-gray-700'}`}>
                {financeEditMode ? 'Simpan' : 'Edit'}
              </button>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h3 className="text-base font-semibold text-gray-900 mb-4 pb-2 border-b-2 border-blue-500">ASET</h3>
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-800 mb-2 text-sm">Aset Lancar</h4>
                  <div className="space-y-2 ml-4">
                    {n.aset.lancar.map((item, idx) => (
                      <div key={idx} className="flex justify-between items-center text-sm">
                        <span className="text-gray-700">{item.name}</span>
                        {financeEditMode ? (
                          <input type="number" value={item.amount} onChange={(e) => {
                            const u = {...financeData}; u[financeBrand].neraca.aset.lancar[idx].amount = parseInt(e.target.value) || 0; setFinanceData({...u});
                          }} className="w-36 text-right px-2 py-1 border border-gray-300 rounded text-sm" />
                        ) : (
                          <span className={`font-semibold ${item.amount < 0 ? 'text-red-600' : ''}`}>Rp {fmt(item.amount)}</span>
                        )}
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between text-sm font-semibold ml-4 pt-2 mt-2 border-t border-gray-200">
                    <span>Subtotal Aset Lancar</span>
                    <span className="text-blue-600">Rp {fmt(tAL)}</span>
                  </div>
                </div>
                <div className="mb-4">
                  <h4 className="font-semibold text-gray-800 mb-2 text-sm">Aset Tetap</h4>
                  <div className="space-y-2 ml-4">
                    {n.aset.tetap.map((item, idx) => (
                      <div key={idx} className="flex justify-between items-center text-sm">
                        <span className="text-gray-700">{item.name}</span>
                        {financeEditMode ? (
                          <input type="number" value={item.amount} onChange={(e) => {
                            const u = {...financeData}; u[financeBrand].neraca.aset.tetap[idx].amount = parseInt(e.target.value) || 0; setFinanceData({...u});
                          }} className="w-36 text-right px-2 py-1 border border-gray-300 rounded text-sm" />
                        ) : (
                          <span className={`font-semibold ${item.amount < 0 ? 'text-red-600' : ''}`}>Rp {fmt(item.amount)}</span>
                        )}
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between text-sm font-semibold ml-4 pt-2 mt-2 border-t border-gray-200">
                    <span>Subtotal Aset Tetap</span>
                    <span className="text-blue-600">Rp {fmt(tAT)}</span>
                  </div>
                </div>
                <div className="flex justify-between text-base font-bold pt-4 border-t-2 border-blue-500">
                  <span>TOTAL ASET</span>
                  <span className="text-blue-600">Rp {fmt(tA)}</span>
                </div>
              </div>
              <div>
                <h3 className="text-base font-semibold text-gray-900 mb-4 pb-2 border-b-2 border-green-500">KEWAJIBAN & EKUITAS</h3>
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-800 mb-2 text-sm">Kewajiban Lancar</h4>
                  <div className="space-y-2 ml-4">
                    {n.kewajiban.lancar.map((item, idx) => (
                      <div key={idx} className="flex justify-between items-center text-sm">
                        <span className="text-gray-700">{item.name}</span>
                        {financeEditMode ? (
                          <input type="number" value={item.amount} onChange={(e) => {
                            const u = {...financeData}; u[financeBrand].neraca.kewajiban.lancar[idx].amount = parseInt(e.target.value) || 0; setFinanceData({...u});
                          }} className="w-36 text-right px-2 py-1 border border-gray-300 rounded text-sm" />
                        ) : (
                          <span className="font-semibold">Rp {fmt(item.amount)}</span>
                        )}
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between text-sm font-semibold ml-4 pt-2 mt-2 border-t border-gray-200">
                    <span>Subtotal Kewajiban</span>
                    <span className="text-green-600">Rp {fmt(tKL)}</span>
                  </div>
                </div>
                <div className="mb-4">
                  <h4 className="font-semibold text-gray-800 mb-2 text-sm">Ekuitas</h4>
                  <div className="space-y-2 ml-4">
                    {n.kewajiban.ekuitas.map((item, idx) => (
                      <div key={idx} className="flex justify-between items-center text-sm">
                        <span className="text-gray-700">{item.name}</span>
                        {financeEditMode ? (
                          <input type="number" value={item.amount} onChange={(e) => {
                            const u = {...financeData}; u[financeBrand].neraca.kewajiban.ekuitas[idx].amount = parseInt(e.target.value) || 0; setFinanceData({...u});
                          }} className="w-36 text-right px-2 py-1 border border-gray-300 rounded text-sm" />
                        ) : (
                          <span className={`font-semibold ${item.amount < 0 ? 'text-red-600' : ''}`}>Rp {fmt(item.amount)}</span>
                        )}
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between text-sm font-semibold ml-4 pt-2 mt-2 border-t border-gray-200">
                    <span>Subtotal Ekuitas</span>
                    <span className="text-green-600">Rp {fmt(tE)}</span>
                  </div>
                </div>
                <div className="flex justify-between text-base font-bold pt-4 border-t-2 border-green-500">
                  <span>TOTAL KEWAJIBAN & EKUITAS</span>
                  <span className="text-green-600">Rp {fmt(tK)}</span>
                </div>
              </div>
            </div>
            {tA !== tK && (
              <div className="mt-6 bg-amber-50 border border-amber-300 rounded-lg p-3">
                <p className="text-sm text-amber-900">Catatan: Selisih = Rp {fmt(Math.abs(tA - tK))}</p>
              </div>
            )}
          </div>
        </div>
      );
    }

    // LAPORAN BULANAN
    if (financePage === 'laporan-bulanan') {
      const lb = brandData.laporanBulanan;
      const chartD = lb.map(i => ({ month: monthLabels[i.bulan] || i.bulan.substring(0,3), revenue: i.pendapatan / 1000000, expenses: i.pengeluaran / 1000000, laba: i.laba / 1000000 }));
      return (
        <div className="space-y-6">
          {financeNavBar}
          <div className="bg-white rounded-lg p-6 shadow-md">
            <h2 className="text-xl font-bold text-gray-900 mb-1">LAPORAN BULANAN</h2>
            <p className="text-gray-500 text-sm mb-6">{brandData.name}</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <div className="bg-blue-50 rounded-lg p-4">
                <p className="text-gray-600 text-sm">Total Pendapatan</p>
                <p className="text-xl font-bold text-blue-600 mt-1">Rp {fmt(lb.reduce((s, i) => s + i.pendapatan, 0))}</p>
              </div>
              <div className="bg-red-50 rounded-lg p-4">
                <p className="text-gray-600 text-sm">Total Pengeluaran</p>
                <p className="text-xl font-bold text-red-600 mt-1">Rp {fmt(lb.reduce((s, i) => s + i.pengeluaran, 0))}</p>
              </div>
              <div className="bg-green-50 rounded-lg p-4">
                <p className="text-gray-600 text-sm">Total Laba Bersih</p>
                <p className="text-xl font-bold text-green-600 mt-1">Rp {fmt(lb.reduce((s, i) => s + i.laba, 0))}</p>
              </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 mb-4 text-sm">Pendapatan vs Pengeluaran</h3>
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={chartD}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} />
                    <YAxis stroke="#9ca3af" fontSize={12} />
                    <Tooltip formatter={(v) => `Rp ${v.toFixed(1)}jt`} />
                    <Legend />
                    <Bar dataKey="revenue" fill="#3b82f6" name="Pendapatan (jt)" />
                    <Bar dataKey="expenses" fill="#ef4444" name="Pengeluaran (jt)" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 mb-4 text-sm">Trend Laba Bersih</h3>
                <ResponsiveContainer width="100%" height={280}>
                  <LineChart data={chartD}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} />
                    <YAxis stroke="#9ca3af" fontSize={12} />
                    <Tooltip formatter={(v) => `Rp ${v.toFixed(1)}jt`} />
                    <Line type="monotone" dataKey="laba" stroke="#10b981" strokeWidth={2} name="Laba (jt)" dot={{ fill: '#10b981', r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900 text-sm">Detail Bulanan</h3>
                <button onClick={() => setFinanceEditMode(!financeEditMode)} className={`px-3 py-1 rounded text-xs font-medium ${financeEditMode ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-700'}`}>{financeEditMode ? 'Simpan' : 'Edit'}</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-white"><tr className="border-b-2 border-gray-200">
                    <th className="text-left p-3 text-gray-600 font-semibold">Bulan</th>
                    <th className="text-right p-3 text-gray-600 font-semibold">Pendapatan</th>
                    <th className="text-right p-3 text-gray-600 font-semibold">Pengeluaran</th>
                    <th className="text-right p-3 text-gray-600 font-semibold">Laba Bersih</th>
                  </tr></thead>
                  <tbody>
                    {lb.map((item, idx) => (
                      <tr key={idx} className="border-b border-gray-200 hover:bg-white">
                        <td className="p-3 font-semibold">{item.bulan} {item.tahun}</td>
                        <td className="text-right p-3">{financeEditMode ? <input type="number" value={item.pendapatan} onChange={(e) => { const u = {...financeData}; u[financeBrand].laporanBulanan[idx].pendapatan = parseInt(e.target.value) || 0; u[financeBrand].laporanBulanan[idx].laba = u[financeBrand].laporanBulanan[idx].pendapatan - u[financeBrand].laporanBulanan[idx].pengeluaran; setFinanceData({...u}); }} className="w-32 text-right px-2 py-1 border border-gray-300 rounded text-sm" /> : <span className="text-green-600 font-semibold">Rp {fmt(item.pendapatan)}</span>}</td>
                        <td className="text-right p-3">{financeEditMode ? <input type="number" value={item.pengeluaran} onChange={(e) => { const u = {...financeData}; u[financeBrand].laporanBulanan[idx].pengeluaran = parseInt(e.target.value) || 0; u[financeBrand].laporanBulanan[idx].laba = u[financeBrand].laporanBulanan[idx].pendapatan - u[financeBrand].laporanBulanan[idx].pengeluaran; setFinanceData({...u}); }} className="w-32 text-right px-2 py-1 border border-gray-300 rounded text-sm" /> : <span className="text-red-600 font-semibold">Rp {fmt(item.pengeluaran)}</span>}</td>
                        <td className={`text-right p-3 font-semibold ${item.laba >= 0 ? 'text-green-600' : 'text-red-600'}`}>Rp {fmt(item.laba)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      );
    }

    // LAPORAN TAHUNAN
    if (financePage === 'laporan-tahunan') {
      const lb = brandData.laporanBulanan;
      const totalPendapatan = lb.reduce((s, i) => s + i.pendapatan, 0);
      const totalPengeluaran = lb.reduce((s, i) => s + i.pengeluaran, 0);
      const totalLaba = totalPendapatan - totalPengeluaran;
      const margin = totalPendapatan > 0 ? ((totalLaba / totalPendapatan) * 100).toFixed(1) : '0';
      return (
        <div className="space-y-6">
          {financeNavBar}
          <div className="bg-white rounded-lg p-6 shadow-md">
            <h2 className="text-xl font-bold text-gray-900 mb-1">LAPORAN TAHUNAN</h2>
            <p className="text-gray-500 text-sm mb-6">{brandData.name} &mdash; Tahun 2025-2026</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-blue-50 rounded-lg p-4">
                <p className="text-gray-600 text-xs">Total Pendapatan</p>
                <p className="text-lg font-bold text-blue-600 mt-1">Rp {fmtShort(totalPendapatan)}</p>
              </div>
              <div className="bg-red-50 rounded-lg p-4">
                <p className="text-gray-600 text-xs">Total Pengeluaran</p>
                <p className="text-lg font-bold text-red-600 mt-1">Rp {fmtShort(totalPengeluaran)}</p>
              </div>
              <div className={`${totalLaba >= 0 ? 'bg-green-50' : 'bg-red-50'} rounded-lg p-4`}>
                <p className="text-gray-600 text-xs">Laba/Rugi Bersih</p>
                <p className={`text-lg font-bold mt-1 ${totalLaba >= 0 ? 'text-green-600' : 'text-red-600'}`}>Rp {fmtShort(totalLaba)}</p>
              </div>
              <div className="bg-purple-50 rounded-lg p-4">
                <p className="text-gray-600 text-xs">Profit Margin</p>
                <p className="text-lg font-bold text-purple-600 mt-1">{margin}%</p>
              </div>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 mb-4 text-sm">Rekap per Bulan</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-white"><tr className="border-b-2 border-gray-200">
                    <th className="text-left p-3 text-gray-600 font-semibold">Bulan</th>
                    <th className="text-right p-3 text-gray-600 font-semibold">Pendapatan</th>
                    <th className="text-right p-3 text-gray-600 font-semibold">Pengeluaran</th>
                    <th className="text-right p-3 text-gray-600 font-semibold">Laba</th>
                    <th className="text-right p-3 text-gray-600 font-semibold">Margin</th>
                  </tr></thead>
                  <tbody>
                    {lb.map((item, idx) => (
                      <tr key={idx} className="border-b border-gray-200 hover:bg-white">
                        <td className="p-3 font-semibold">{item.bulan} {item.tahun}</td>
                        <td className="text-right p-3 text-green-600">Rp {fmt(item.pendapatan)}</td>
                        <td className="text-right p-3 text-red-600">Rp {fmt(item.pengeluaran)}</td>
                        <td className={`text-right p-3 font-semibold ${item.laba >= 0 ? 'text-green-600' : 'text-red-600'}`}>Rp {fmt(item.laba)}</td>
                        <td className="text-right p-3 text-gray-600">{item.pendapatan > 0 ? ((item.laba / item.pendapatan) * 100).toFixed(1) : '0'}%</td>
                      </tr>
                    ))}
                    <tr className="bg-gray-100 font-bold">
                      <td className="p-3">TOTAL</td>
                      <td className="text-right p-3 text-green-700">Rp {fmt(totalPendapatan)}</td>
                      <td className="text-right p-3 text-red-700">Rp {fmt(totalPengeluaran)}</td>
                      <td className={`text-right p-3 ${totalLaba >= 0 ? 'text-green-700' : 'text-red-700'}`}>Rp {fmt(totalLaba)}</td>
                      <td className="text-right p-3 text-gray-700">{margin}%</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      );
    }

    // KAS & BANK
    if (financePage === 'kas-bank') {
      const kb = brandData.kasBank;
      const totalSaldo = kb.reduce((s, i) => s + i.saldo, 0);
      return (
        <div className="space-y-6">
          {financeNavBar}
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900">Kas & Bank</h2>
            <p className="text-sm text-gray-500">{brandData.name}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {kb.map((acc, idx) => {
              const neg = acc.saldo < 0;
              return (
                <div key={idx} className={`bg-gradient-to-br ${neg ? 'from-red-500 to-red-600' : 'from-blue-500 to-blue-600'} rounded-xl p-5 text-white shadow-lg`}>
                  <div className="flex items-center gap-2 mb-2">
                    <p className="text-sm font-semibold opacity-90">{acc.name}</p>
                    <p className="text-xs opacity-75 bg-white/20 px-2 py-0.5 rounded">{acc.code}</p>
                  </div>
                  <p className="text-2xl font-bold">{neg ? '-' : ''}Rp {fmt(Math.abs(acc.saldo))}</p>
                  <p className="text-xs opacity-75 mt-2">{neg ? 'DEFICIT' : 'AVAILABLE'}</p>
                </div>
              );
            })}
          </div>
          <div className="bg-white rounded-lg p-4 shadow-md">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold text-gray-900">Total Saldo</h3>
              <span className={`text-xl font-bold ${totalSaldo >= 0 ? 'text-blue-600' : 'text-red-600'}`}>Rp {fmt(totalSaldo)}</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50"><tr className="border-b border-gray-200">
                  <th className="text-left p-3 text-gray-600 font-semibold">Kode</th>
                  <th className="text-left p-3 text-gray-600 font-semibold">Nama Akun</th>
                  <th className="text-right p-3 text-gray-600 font-semibold">Saldo</th>
                </tr></thead>
                <tbody>
                  {kb.map((acc, idx) => (
                    <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="p-3 font-mono text-xs">{acc.code}</td>
                      <td className="p-3">{acc.name}</td>
                      <td className={`text-right p-3 font-semibold ${acc.saldo < 0 ? 'text-red-600' : 'text-green-600'}`}>Rp {fmt(acc.saldo)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      );
    }

    // TRANSAKSI
    if (financePage === 'transaksi') {
      const tr = brandData.transaksi;
      const totalIn = tr.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
      const totalOut = tr.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);

      const handleAddTransaction = () => {
        if (!newTransaksi.date || !newTransaksi.desc || !newTransaksi.amount) return;
        const updated = {...financeData};
        const newId = Math.max(...tr.map(t => t.id), 0) + 1;
        updated[financeBrand].transaksi = [
          { id: newId, date: newTransaksi.date, desc: newTransaksi.desc, type: newTransaksi.type, amount: parseInt(newTransaksi.amount), kategori: newTransaksi.kategori, akun: newTransaksi.akun },
          ...tr
        ];
        setFinanceData({...updated});
        setNewTransaksi({ date: '', desc: '', type: 'income', amount: '', kategori: '', akun: '' });
        setShowAddTransaksi(false);
      };

      return (
        <div className="space-y-6">
          {financeNavBar}
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900">Transaksi Keuangan</h2>
            <button onClick={() => setShowAddTransaksi(!showAddTransaksi)} className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-1">
              <Plus size={14} /> Tambah Transaksi
            </button>
          </div>

          {showAddTransaksi && (
            <div className="bg-white rounded-lg p-4 shadow-md border-2 border-blue-200">
              <h3 className="font-semibold text-gray-900 mb-4 text-sm">Transaksi Baru</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-3">
                <input type="date" value={newTransaksi.date} onChange={(e) => setNewTransaksi({...newTransaksi, date: e.target.value})} className="px-3 py-2 border border-gray-300 rounded-lg text-sm" />
                <select value={newTransaksi.type} onChange={(e) => setNewTransaksi({...newTransaksi, type: e.target.value})} className="px-3 py-2 border border-gray-300 rounded-lg text-sm">
                  <option value="income">Pemasukan</option>
                  <option value="expense">Pengeluaran</option>
                </select>
                <input type="number" placeholder="Nominal" value={newTransaksi.amount} onChange={(e) => setNewTransaksi({...newTransaksi, amount: e.target.value})} className="px-3 py-2 border border-gray-300 rounded-lg text-sm" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
                <input type="text" placeholder="Deskripsi" value={newTransaksi.desc} onChange={(e) => setNewTransaksi({...newTransaksi, desc: e.target.value})} className="px-3 py-2 border border-gray-300 rounded-lg text-sm md:col-span-1" />
                <input type="text" placeholder="Kategori" value={newTransaksi.kategori} onChange={(e) => setNewTransaksi({...newTransaksi, kategori: e.target.value})} className="px-3 py-2 border border-gray-300 rounded-lg text-sm" />
                <input type="text" placeholder="Akun" value={newTransaksi.akun} onChange={(e) => setNewTransaksi({...newTransaksi, akun: e.target.value})} className="px-3 py-2 border border-gray-300 rounded-lg text-sm" />
              </div>
              <div className="flex gap-2">
                <button onClick={handleAddTransaction} className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-semibold">Simpan</button>
                <button onClick={() => setShowAddTransaksi(false)} className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-2 rounded-lg text-sm font-semibold">Batal</button>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white rounded-lg p-4 shadow-md">
              <p className="text-gray-600 text-sm">Total Pemasukan</p>
              <p className="text-xl font-bold text-green-600 mt-1">Rp {fmt(totalIn)}</p>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-md">
              <p className="text-gray-600 text-sm">Total Pengeluaran</p>
              <p className="text-xl font-bold text-red-600 mt-1">Rp {fmt(totalOut)}</p>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow-md">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50"><tr className="border-b border-gray-200">
                  <th className="text-left p-3 text-gray-600 font-semibold">Tanggal</th>
                  <th className="text-left p-3 text-gray-600 font-semibold">Deskripsi</th>
                  <th className="text-left p-3 text-gray-600 font-semibold">Kategori</th>
                  <th className="text-right p-3 text-gray-600 font-semibold">Nominal</th>
                  <th className="text-left p-3 text-gray-600 font-semibold">Akun</th>
                </tr></thead>
                <tbody>
                  {tr.map(t => (
                    <tr key={t.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="p-3 text-xs">{new Date(t.date).toLocaleDateString('id-ID')}</td>
                      <td className="p-3 text-xs">{t.desc}</td>
                      <td className="p-3 text-xs">{t.kategori}</td>
                      <td className={`text-right p-3 font-semibold ${t.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                        {t.type === 'income' ? '+' : '-'}Rp {fmt(t.amount)}
                      </td>
                      <td className="p-3 text-xs">{t.akun}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      );
    }
  };

  const renderTasks = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-gray-900">Task Management</h2>
        <button
          onClick={() => setShowNewTaskForm(!showNewTaskForm)}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2"
        >
          <Plus size={16} /> New Task
        </button>
      </div>

      {showNewTaskForm && (
        <div className="bg-white rounded-lg p-4 shadow-md">
          <h3 className="font-semibold text-gray-900 mb-4">Create New Task</h3>
          <div className="space-y-4">
            <input
              type="text"
              placeholder="Task title"
              value={newTaskForm.title}
              onChange={(e) => setNewTaskForm({...newTaskForm, title: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <div className="grid grid-cols-3 gap-4">
              <select
                value={newTaskForm.brand}
                onChange={(e) => setNewTaskForm({...newTaskForm, brand: e.target.value})}
                className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {BRANDS.filter(b => b.id !== 'all').map(brand => (
                  <option key={brand.id} value={brand.id}>{brand.name}</option>
                ))}
              </select>
              <select
                value={newTaskForm.priority}
                onChange={(e) => setNewTaskForm({...newTaskForm, priority: e.target.value})}
                className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>
              <input
                type="date"
                value={newTaskForm.dueDate}
                onChange={(e) => setNewTaskForm({...newTaskForm, dueDate: e.target.value})}
                className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleAddTask}
                className="flex-1 bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg text-sm font-semibold"
              >
                Create Task
              </button>
              <button
                onClick={() => setShowNewTaskForm(false)}
                className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-900 py-2 rounded-lg text-sm font-semibold"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        {taskStatuses.map(status => (
          <div key={status} className="bg-gray-50 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 text-sm mb-4">{status}</h3>
            <div className="space-y-3">
              {getTasksByStatus(status).map(task => (
                <TaskCard key={task.id} task={task} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderContentPlanner = () => {
    const statusBgMap = {
      'Not started': 'bg-gray-100 text-gray-800',
      'Script': 'bg-yellow-100 text-yellow-800',
      'Record': 'bg-blue-100 text-blue-800',
      'Design': 'bg-blue-100 text-blue-800',
      'Editing': 'bg-blue-100 text-blue-800',
      'Revisi': 'bg-red-100 text-red-800',
      'Ready to Post': 'bg-green-100 text-green-800',
      'Post': 'bg-green-800 text-white'
    };

    const kategoriColorMap = {
      'Single Image': 'bg-green-100 text-green-800',
      'Carousel': 'bg-yellow-100 text-yellow-800',
      'Reels / TikTok / Shorts': 'bg-orange-100 text-orange-800',
      'YouTube Video': 'bg-red-100 text-red-800',
      'Story': 'bg-blue-100 text-blue-800',
      'Branding': 'bg-purple-100 text-purple-800'
    };

    const priorityIconMap = {
      'High': '❗️',
      'Medium': '🔶',
      'Low': '🐢'
    };

    const boards = ['All', 'Desain (Kia)', 'STIKARA', 'Konten (Pandi)', 'Kultur Kelana', 'General'];

    const getFilteredContent = () => {
      if (activeBoard === 'All') return contentItems;
      return contentItems.filter(item => item.board === activeBoard);
    };

    const filteredContent = getFilteredContent();

    const getEngagementRate = (metrics) => {
      if (!metrics || metrics.reach === 0) return 0;
      return (((metrics.like || 0) + (metrics.comment || 0) + (metrics.share || 0) + (metrics.save || 0)) / metrics.reach * 100).toFixed(2);
    };

    const getPostedContent = () => filteredContent.filter(item => item.status === 'Post');
    const postedContent = getPostedContent();
    const avgEngagementRate = postedContent.length > 0
      ? postedContent.reduce((sum, item) => sum + parseFloat(getEngagementRate(item.metrics)), 0) / postedContent.length
      : 0;

    // TABLE VIEW - Notion-style database table
    const renderTableView = () => {
      const groupedByBoard = {};
      filteredContent.forEach(item => {
        if (!groupedByBoard[item.board]) {
          groupedByBoard[item.board] = [];
        }
        groupedByBoard[item.board].push(item);
      });

      return (
        <div className="space-y-6">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 text-sm text-yellow-800">
            <p className="font-semibold">‼️ Wajib konfirmasi ke Group Koordinasi bahwa Desain sudah selesai</p>
          </div>

          {Object.entries(groupedByBoard).map(([board, items]) => (
            <div key={board} className="space-y-3">
              <div className="bg-blue-50 rounded-lg p-3">
                <h3 className="font-bold text-blue-900">📅 To do List - {board}</h3>
              </div>
              <div className="overflow-x-auto rounded-lg border border-gray-200">
                <table className="w-full text-sm bg-white">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-3 py-2 text-left text-gray-900 font-semibold w-8">✅</th>
                      <th className="px-3 py-2 text-left text-gray-900 font-semibold">To-Do</th>
                      <th className="px-3 py-2 text-left text-gray-900 font-semibold w-24">Upload</th>
                      <th className="px-3 py-2 text-left text-gray-900 font-semibold w-32">Project</th>
                      <th className="px-3 py-2 text-left text-gray-900 font-semibold w-20">Prioritas</th>
                      <th className="px-3 py-2 text-left text-gray-900 font-semibold w-32">Kategori</th>
                      <th className="px-3 py-2 text-left text-gray-900 font-semibold w-28">Status</th>
                      <th className="px-3 py-2 text-left text-gray-900 font-semibold w-8">Drive</th>
                      <th className="px-3 py-2 text-left text-gray-900 font-semibold">Catatan</th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.map((item, idx) => (
                      <tr key={item.id} className={`border-b border-gray-100 hover:bg-gray-50 transition ${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                        <td className="px-3 py-3">
                          <input
                            type="checkbox"
                            checked={item.done}
                            onChange={() => handleContentStatusChange(item.id, 'done', !item.done)}
                            className="w-4 h-4 cursor-pointer"
                          />
                        </td>
                        <td className="px-3 py-3 text-gray-900 font-medium truncate max-w-xs cursor-pointer hover:text-blue-600" onClick={() => setSelectedContentItem(item)}>
                          {item.title}
                        </td>
                        <td className="px-3 py-3 text-gray-600 text-xs whitespace-nowrap">
                          {new Date(item.uploadDate).toLocaleDateString('id-ID', { day: '2-digit', month: '2-digit', year: 'numeric' })}
                        </td>
                        <td className="px-3 py-3">
                          <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                            {item.project}
                          </span>
                        </td>
                        <td className="px-3 py-3 text-center">
                          <span className="text-lg">{priorityIconMap[item.prioritas]}</span>
                          <span className="text-xs ml-1 text-gray-600">{item.prioritas}</span>
                        </td>
                        <td className="px-3 py-3">
                          <span className={`inline-block text-xs px-2 py-1 rounded ${kategoriColorMap[item.kategori]}`}>
                            {item.kategori}
                          </span>
                        </td>
                        <td className="px-3 py-3">
                          <span className={`inline-block text-xs px-2 py-1 rounded font-medium ${statusBgMap[item.status]}`}>
                            {item.status}
                          </span>
                        </td>
                        <td className="px-3 py-3 text-center">
                          {item.driveLink ? (
                            <Globe size={16} className="text-blue-600" />
                          ) : (
                            <span className="text-gray-400">-</span>
                          )}
                        </td>
                        <td className="px-3 py-3 text-gray-600 text-xs truncate max-w-xs">
                          {item.catatan ? (item.catatan.length > 40 ? item.catatan.substring(0, 40) + '...' : item.catatan) : '-'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      );
    };

    // BOARD FILTER - Horizontal board tabs
    const renderBoardTabs = () => (
      <div className="flex gap-2 overflow-x-auto pb-2">
        {boards.map(board => (
          <button
            key={board}
            onClick={() => setActiveBoard(board)}
            className={`px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition ${
              activeBoard === board
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-900 hover:bg-gray-300'
            }`}
          >
            {board}
          </button>
        ))}
      </div>
    );

    // PROJECTS VIEW
    const renderProjectsView = () => (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {projectData.map(project => {
          const projectContent = contentItems.filter(item => item.project === project.name);
          const projectDone = projectContent.filter(item => item.done).length;
          const progress = projectContent.length > 0 ? (projectDone / projectContent.length) * 100 : 0;
          return (
            <div key={project.id} className="bg-white rounded-lg p-4 border border-gray-200">
              <h3 className="font-semibold text-gray-900 mb-2">{project.name}</h3>
              <div className="flex items-center justify-between mb-3">
                <span className={`text-xs font-medium px-2 py-1 rounded ${
                  project.status === 'In progress' ? 'bg-blue-100 text-blue-800' :
                  project.status === 'Done' ? 'bg-green-100 text-green-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {project.status}
                </span>
              </div>
              <p className="text-sm text-gray-600 mb-3">{projectContent.length} konten ({projectDone} selesai)</p>
              <div className="mb-3">
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="h-2 rounded-full bg-blue-500" style={{ width: `${progress}%` }}></div>
                </div>
                <p className="text-xs text-gray-500 mt-1">{progress.toFixed(0)}% Complete</p>
              </div>
              <p className="text-xs text-gray-600">{project.periode}</p>
            </div>
          );
        })}
      </div>
    );

    // RESOURCES VIEW
    const renderResourcesView = () => {
      const createButtons = [
        { icon: '📄', label: 'Project Baru' },
        { icon: '📝', label: 'Konten Baru' },
        { icon: '💡', label: 'Quick Idea' }
      ];
      const resources = [
        { icon: '💡', title: 'Bank Ide' },
        { icon: '🤖', title: 'AI Prompt' },
        { icon: '🎨', title: 'Template Desain Canva' },
        { icon: '📹', title: 'Stok Video' },
        { icon: '🎣', title: '100+ Hook Formula' },
        { icon: '✍️', title: 'Copywriting Formula' },
        { icon: '📦', title: 'Arsip' },
        { icon: '📖', title: 'Panduan' }
      ];

      return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 space-y-6">
            {/* Create Section */}
            <div className="space-y-3">
              <h3 className="font-bold text-gray-900">🔘 Create</h3>
              <div className="space-y-2">
                {createButtons.map((btn, idx) => (
                  <button key={idx} className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition text-sm font-medium">
                    {btn.icon} {btn.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Resource Section */}
            <div className="space-y-3">
              <h3 className="font-bold text-gray-900">📁 Resource</h3>
              <div className="space-y-2">
                {resources.map((res, idx) => (
                  <button key={idx} className="w-full text-left px-4 py-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition text-sm text-gray-900">
                    {res.icon} {res.title}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Placeholder for right column */}
          <div className="lg:col-span-2 bg-gray-50 rounded-lg p-6 flex items-center justify-center min-h-96">
            <p className="text-gray-500">Coming soon...</p>
          </div>
        </div>
      );
    };

    // PERFORMANCE VIEW
    const brandPerformanceData = [
      { brand: 'WanderKids', narahubung: '0899 763 5020', pic: 'Gusti', driveLink: true, instagram: '@wanderkids_id' },
      { brand: 'WanderPlay', narahubung: '-', pic: 'Gusti', driveLink: false, instagram: '@wanderplay_id' },
      { brand: 'Akar Jawi Kolektif', narahubung: '-', pic: 'Hendi', driveLink: false, instagram: '@akarjawi.kolektif' },
      { brand: 'Kultur Kelana', narahubung: '0896 4763 5020', pic: 'Reda', driveLink: true, instagram: '@kultur.kelana' },
      { brand: 'Imanify', narahubung: '-', pic: 'Hendi', driveLink: true, instagram: '@imanify.club' },
      { brand: 'Kelana Discover', narahubung: '0896 2222 9020', pic: 'Tian', driveLink: false, instagram: '-' },
      { brand: 'Starlink Kalbar', narahubung: '0895 2222 9020', pic: 'Tian', driveLink: false, instagram: '@starlink.kalbar' },
      { brand: 'Insan Kelana Travel', narahubung: '0896 3763 5020', pic: 'Maulana', driveLink: true, instagram: '@insankelana.travel' },
      { brand: 'Kelana Borneo', narahubung: '0896 6763 5020', pic: 'Maulana', driveLink: false, instagram: '@kelanaborneo.id' },
      { brand: 'Borneo Embassy', narahubung: '-', pic: 'Hendi', driveLink: false, instagram: '@borneoembassy' },
      { brand: 'Jaring Muda', narahubung: '-', pic: 'Hendi', driveLink: false, instagram: '@jaring.muda' }
    ];

    const renderPerformanceView = () => (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-lg p-4 border border-gray-200">
            <p className="text-gray-600 text-sm font-medium">Total Konten</p>
            <p className="text-3xl font-bold text-gray-900 mt-2">{filteredContent.length}</p>
          </div>
          <div className="bg-white rounded-lg p-4 border border-gray-200">
            <p className="text-gray-600 text-sm font-medium">Posted</p>
            <p className="text-3xl font-bold text-green-600 mt-2">{filteredContent.filter(c => c.status === 'Post').length}</p>
          </div>
          <div className="bg-white rounded-lg p-4 border border-gray-200">
            <p className="text-gray-600 text-sm font-medium">In Pipeline</p>
            <p className="text-3xl font-bold text-blue-600 mt-2">{filteredContent.filter(c => c.status !== 'Post').length}</p>
          </div>
          <div className="bg-white rounded-lg p-4 border border-gray-200">
            <p className="text-gray-600 text-sm font-medium">Avg Engagement</p>
            <p className="text-3xl font-bold text-purple-600 mt-2">{avgEngagementRate.toFixed(2)}%</p>
          </div>
        </div>

        {/* Brand Performance Table */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-x-auto">
          <h3 className="font-semibold text-gray-900 px-6 py-4 border-b border-gray-200">Brand Performance Database</h3>
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-gray-900 font-semibold">Brand/Place</th>
                <th className="px-6 py-3 text-left text-gray-900 font-semibold">Narahubung</th>
                <th className="px-6 py-3 text-left text-gray-900 font-semibold">PIC</th>
                <th className="px-6 py-3 text-left text-gray-900 font-semibold">Google Drive</th>
                <th className="px-6 py-3 text-left text-gray-900 font-semibold">Instagram</th>
              </tr>
            </thead>
            <tbody>
              {brandPerformanceData.map((item, idx) => (
                <tr key={idx} className={`border-b border-gray-100 ${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                  <td className="px-6 py-4 text-gray-900 font-medium">{item.brand}</td>
                  <td className="px-6 py-4 text-gray-600 text-sm">{item.narahubung}</td>
                  <td className="px-6 py-4 text-gray-600 text-sm">{item.pic}</td>
                  <td className="px-6 py-4 text-center">
                    {item.driveLink ? (
                      <Globe size={16} className="text-blue-600" />
                    ) : (
                      <span className="text-gray-400">-</span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-blue-600 hover:underline cursor-pointer text-sm">{item.instagram}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Content Metrics */}
        {postedContent.length > 0 && (
          <div className="bg-white rounded-lg border border-gray-200 overflow-x-auto">
            <h3 className="font-semibold text-gray-900 px-6 py-4 border-b border-gray-200">Content Performance Metrics</h3>
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-gray-900 font-semibold">Title</th>
                  <th className="px-6 py-3 text-right text-gray-900 font-semibold">Reach</th>
                  <th className="px-6 py-3 text-right text-gray-900 font-semibold">Impression</th>
                  <th className="px-6 py-3 text-right text-gray-900 font-semibold">Like</th>
                  <th className="px-6 py-3 text-right text-gray-900 font-semibold">Comment</th>
                  <th className="px-6 py-3 text-right text-gray-900 font-semibold">Share</th>
                  <th className="px-6 py-3 text-right text-gray-900 font-semibold">Save</th>
                  <th className="px-6 py-3 text-right text-gray-900 font-semibold">Eng. Rate</th>
                </tr>
              </thead>
              <tbody>
                {postedContent.map((item, idx) => (
                  <tr key={item.id} className={`border-b border-gray-100 ${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                    <td className="px-6 py-4 text-gray-900 font-medium truncate max-w-sm">{item.title}</td>
                    <td className="px-6 py-4 text-right text-gray-900">{new Intl.NumberFormat('id-ID').format(item.metrics.reach || 0)}</td>
                    <td className="px-6 py-4 text-right text-gray-900">{new Intl.NumberFormat('id-ID').format(item.metrics.impression || 0)}</td>
                    <td className="px-6 py-4 text-right text-gray-900">{new Intl.NumberFormat('id-ID').format(item.metrics.like || 0)}</td>
                    <td className="px-6 py-4 text-right text-gray-900">{new Intl.NumberFormat('id-ID').format(item.metrics.comment || 0)}</td>
                    <td className="px-6 py-4 text-right text-gray-900">{new Intl.NumberFormat('id-ID').format(item.metrics.share || 0)}</td>
                    <td className="px-6 py-4 text-right text-gray-900">{new Intl.NumberFormat('id-ID').format(item.metrics.save || 0)}</td>
                    <td className="px-6 py-4 text-right font-semibold text-purple-600">{getEngagementRate(item.metrics)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    );

    return (
      <div className="space-y-6">
        {/* Tab Navigation */}
        <div className="flex gap-4 border-b border-gray-200">
          {[
            { id: 'board', label: 'Board View' },
            { id: 'table', label: 'Table View' },
            { id: 'calMonth', label: '📅 Monthly' },
            { id: 'calWeek', label: '📅 Weekly' },
            { id: 'projects', label: 'Projects' },
            { id: 'resources', label: 'Resources' },
            { id: 'performance', label: 'Performance' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setContentView(tab.id)}
              className={`px-4 py-3 font-medium text-sm border-b-2 transition ${
                contentView === tab.id
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Board Filter Tabs */}
        {(contentView === 'board' || contentView === 'table' || contentView === 'calMonth' || contentView === 'calWeek') && renderBoardTabs()}

        {/* View Content */}
        {contentView === 'table' && renderTableView()}
        {contentView === 'board' && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 text-sm text-yellow-800">
            <p className="font-semibold">‼️ Wajib konfirmasi ke Group Koordinasi bahwa Desain sudah selesai</p>
          </div>
        )}
        {contentView === 'calMonth' && (() => {
          const year = contentCalDate.getFullYear();
          const month = contentCalDate.getMonth();
          const firstDay = new Date(year, month, 1).getDay();
          const daysInMonth = new Date(year, month + 1, 0).getDate();
          const prevMonthDays = new Date(year, month, 0).getDate();
          const monthName = contentCalDate.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' });

          const getItemsForDate = (d) => {
            const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
            return filteredContent.filter(item => item.uploadDate === dateStr);
          };

          const cells = [];
          // Previous month padding
          for (let i = firstDay - 1; i >= 0; i--) {
            cells.push({ day: prevMonthDays - i, current: false, items: [] });
          }
          // Current month
          for (let d = 1; d <= daysInMonth; d++) {
            cells.push({ day: d, current: true, items: getItemsForDate(d) });
          }
          // Next month padding
          const remaining = 42 - cells.length;
          for (let d = 1; d <= remaining; d++) {
            cells.push({ day: d, current: false, items: [] });
          }

          const today = new Date();
          const isToday = (d) => today.getFullYear() === year && today.getMonth() === month && today.getDate() === d;

          return (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <button onClick={() => setContentCalDate(new Date(year, month - 1, 1))} className="p-2 hover:bg-gray-100 rounded-lg"><ChevronLeft size={20} /></button>
                <h3 className="text-lg font-bold text-gray-900">{monthName}</h3>
                <button onClick={() => setContentCalDate(new Date(year, month + 1, 1))} className="p-2 hover:bg-gray-100 rounded-lg"><ChevronRight size={20} /></button>
              </div>
              <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200">
                <div className="grid grid-cols-7">
                  {['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'].map(d => (
                    <div key={d} className="px-2 py-2 text-center text-xs font-semibold text-gray-500 bg-gray-50 border-b border-gray-200">{d}</div>
                  ))}
                </div>
                <div className="grid grid-cols-7">
                  {cells.map((cell, idx) => (
                    <div key={idx} className={`min-h-24 border-b border-r border-gray-100 p-1 ${!cell.current ? 'bg-gray-50' : 'bg-white'} ${isToday(cell.day) && cell.current ? 'ring-2 ring-inset ring-blue-500' : ''}`}>
                      <div className={`text-xs font-medium mb-1 ${!cell.current ? 'text-gray-300' : isToday(cell.day) ? 'text-blue-600 font-bold' : 'text-gray-600'}`}>{cell.day}</div>
                      <div className="space-y-0.5">
                        {cell.items.slice(0, 3).map(item => {
                          const katColor = { 'Single Image': '#10b981', 'Carousel': '#f59e0b', 'Reels / TikTok / Shorts': '#f97316', 'YouTube Video': '#ef4444', 'Story': '#3b82f6', 'Branding': '#8b5cf6' };
                          return (
                            <div key={item.id} onClick={() => setSelectedContentItem(item)}
                              className="text-xs px-1 py-0.5 rounded cursor-pointer truncate hover:opacity-80 text-white font-medium"
                              style={{ backgroundColor: katColor[item.kategori] || '#6b7280' }}
                              title={`${item.title} (${item.status})`}>
                              {item.title}
                            </div>
                          );
                        })}
                        {cell.items.length > 3 && (
                          <div className="text-xs text-gray-400 px-1">+{cell.items.length - 3} lagi</div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex flex-wrap gap-3 text-xs">
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded" style={{backgroundColor:'#10b981'}}></span> Single Image</span>
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded" style={{backgroundColor:'#f59e0b'}}></span> Carousel</span>
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded" style={{backgroundColor:'#f97316'}}></span> Reels/TikTok</span>
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded" style={{backgroundColor:'#ef4444'}}></span> YouTube</span>
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded" style={{backgroundColor:'#3b82f6'}}></span> Story</span>
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded" style={{backgroundColor:'#8b5cf6'}}></span> Branding</span>
              </div>
            </div>
          );
        })()}
        {contentView === 'calWeek' && (() => {
          const weekStart = new Date(contentCalDate);
          weekStart.setDate(weekStart.getDate() - weekStart.getDay());
          const weekDays = Array.from({ length: 7 }, (_, i) => {
            const d = new Date(weekStart);
            d.setDate(d.getDate() + i);
            return d;
          });

          const getItemsForDate = (date) => {
            const dateStr = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
            return filteredContent.filter(item => item.uploadDate === dateStr);
          };

          const today = new Date();
          const isSameDay = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
          const weekLabel = `${weekDays[0].toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })} - ${weekDays[6].toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}`;

          const katColor = { 'Single Image': '#10b981', 'Carousel': '#f59e0b', 'Reels / TikTok / Shorts': '#f97316', 'YouTube Video': '#ef4444', 'Story': '#3b82f6', 'Branding': '#8b5cf6' };
          const statusDot = { 'Not started': 'bg-gray-400', 'Script': 'bg-yellow-500', 'Design': 'bg-blue-500', 'Editing': 'bg-blue-400', 'Record': 'bg-blue-300', 'Revisi': 'bg-red-500', 'Ready to Post': 'bg-green-500', 'Post': 'bg-green-700' };

          return (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <button onClick={() => { const d = new Date(contentCalDate); d.setDate(d.getDate() - 7); setContentCalDate(d); }} className="p-2 hover:bg-gray-100 rounded-lg"><ChevronLeft size={20} /></button>
                <h3 className="text-lg font-bold text-gray-900">{weekLabel}</h3>
                <button onClick={() => { const d = new Date(contentCalDate); d.setDate(d.getDate() + 7); setContentCalDate(d); }} className="p-2 hover:bg-gray-100 rounded-lg"><ChevronRight size={20} /></button>
              </div>
              <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200">
                <div className="grid grid-cols-7">
                  {weekDays.map((day, idx) => {
                    const items = getItemsForDate(day);
                    const isT = isSameDay(day, today);
                    return (
                      <div key={idx} className={`border-r border-gray-100 ${isT ? 'bg-blue-50' : ''}`}>
                        <div className={`px-3 py-2 border-b border-gray-200 text-center ${isT ? 'bg-blue-100' : 'bg-gray-50'}`}>
                          <div className="text-xs text-gray-500">{day.toLocaleDateString('id-ID', { weekday: 'short' })}</div>
                          <div className={`text-lg font-bold ${isT ? 'text-blue-600' : 'text-gray-900'}`}>{day.getDate()}</div>
                        </div>
                        <div className="p-2 min-h-64 space-y-2">
                          {items.map(item => (
                            <div key={item.id} onClick={() => setSelectedContentItem(item)}
                              className="rounded-lg p-2 border cursor-pointer hover:shadow-md transition text-xs"
                              style={{ borderLeft: `3px solid ${katColor[item.kategori] || '#6b7280'}` }}>
                              <div className="font-semibold text-gray-900 mb-1 line-clamp-2">{item.title}</div>
                              <div className="flex items-center gap-1 mb-1">
                                <span className={`w-1.5 h-1.5 rounded-full ${statusDot[item.status] || 'bg-gray-400'}`}></span>
                                <span className="text-gray-500">{item.status}</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="px-1.5 py-0.5 rounded text-white font-medium" style={{ backgroundColor: katColor[item.kategori] || '#6b7280', fontSize: '10px' }}>{item.kategori === 'Reels / TikTok / Shorts' ? 'Reels' : item.kategori}</span>
                                {item.prioritas === 'High' && <span className="text-red-500" style={{fontSize:'10px'}}>❗️</span>}
                              </div>
                              <div className="mt-1 text-gray-400" style={{fontSize:'10px'}}>{item.project}</div>
                            </div>
                          ))}
                          {items.length === 0 && (
                            <div className="text-center text-gray-300 text-xs py-8">Kosong</div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="flex flex-wrap gap-3 text-xs">
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded" style={{backgroundColor:'#10b981'}}></span> Single Image</span>
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded" style={{backgroundColor:'#f59e0b'}}></span> Carousel</span>
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded" style={{backgroundColor:'#f97316'}}></span> Reels/TikTok</span>
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded" style={{backgroundColor:'#ef4444'}}></span> YouTube</span>
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded" style={{backgroundColor:'#3b82f6'}}></span> Story</span>
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded" style={{backgroundColor:'#8b5cf6'}}></span> Branding</span>
              </div>
            </div>
          );
        })()}
        {contentView === 'projects' && renderProjectsView()}
        {contentView === 'resources' && renderResourcesView()}
        {contentView === 'performance' && renderPerformanceView()}

        {/* Detail Modal */}
        {selectedContentItem && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={() => setSelectedContentItem(null)}>
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-96 overflow-y-auto" onClick={e => e.stopPropagation()}>
              <div className="p-6 border-b border-gray-200 flex justify-between items-start">
                <h2 className="text-xl font-bold text-gray-900">{selectedContentItem.title}</h2>
                <button onClick={() => setSelectedContentItem(null)} className="text-gray-500 hover:text-gray-700">
                  <X size={24} />
                </button>
              </div>
              <div className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Status</p>
                    <p className="font-semibold text-gray-900">{selectedContentItem.status}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Kategori</p>
                    <p className="font-semibold text-gray-900">{selectedContentItem.kategori}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Prioritas</p>
                    <p className="font-semibold text-gray-900">{selectedContentItem.prioritas}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Upload Date</p>
                    <p className="font-semibold text-gray-900">{new Date(selectedContentItem.uploadDate).toLocaleDateString('id-ID')}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Project</p>
                    <p className="font-semibold text-gray-900">{selectedContentItem.project}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Board</p>
                    <p className="font-semibold text-gray-900">{selectedContentItem.board}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Done</p>
                    <p className="font-semibold text-gray-900">{selectedContentItem.done ? 'Yes' : 'No'}</p>
                  </div>
                </div>
                {selectedContentItem.catatan && (
                  <div>
                    <p className="text-sm text-gray-600">Catatan</p>
                    <p className="text-gray-900">{selectedContentItem.catatan}</p>
                  </div>
                )}
                {selectedContentItem.status === 'Post' && selectedContentItem.metrics && Object.keys(selectedContentItem.metrics).length > 0 && (
                  <div>
                    <p className="font-semibold text-gray-900 mb-3">Metrics</p>
                    <div className="grid grid-cols-3 gap-3">
                      <div className="bg-blue-50 p-3 rounded">
                        <p className="text-xs text-gray-600">Reach</p>
                        <p className="font-bold text-blue-600">{new Intl.NumberFormat('id-ID').format(selectedContentItem.metrics.reach || 0)}</p>
                      </div>
                      <div className="bg-blue-50 p-3 rounded">
                        <p className="text-xs text-gray-600">Impression</p>
                        <p className="font-bold text-blue-600">{new Intl.NumberFormat('id-ID').format(selectedContentItem.metrics.impression || 0)}</p>
                      </div>
                      <div className="bg-green-50 p-3 rounded">
                        <p className="text-xs text-gray-600">Like</p>
                        <p className="font-bold text-green-600">{new Intl.NumberFormat('id-ID').format(selectedContentItem.metrics.like || 0)}</p>
                      </div>
                      <div className="bg-green-50 p-3 rounded">
                        <p className="text-xs text-gray-600">Comment</p>
                        <p className="font-bold text-green-600">{new Intl.NumberFormat('id-ID').format(selectedContentItem.metrics.comment || 0)}</p>
                      </div>
                      <div className="bg-purple-50 p-3 rounded">
                        <p className="text-xs text-gray-600">Share</p>
                        <p className="font-bold text-purple-600">{new Intl.NumberFormat('id-ID').format(selectedContentItem.metrics.share || 0)}</p>
                      </div>
                      <div className="bg-purple-50 p-3 rounded">
                        <p className="text-xs text-gray-600">Save</p>
                        <p className="font-bold text-purple-600">{new Intl.NumberFormat('id-ID').format(selectedContentItem.metrics.save || 0)}</p>
                      </div>
                    </div>
                    <p className="mt-3 text-sm font-semibold text-gray-900">
                      Engagement Rate: <span className="text-purple-600">{getEngagementRate(selectedContentItem.metrics)}%</span>
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderCalendar = () => {
    const filteredEvents = selectedBrand === 'all' ? calendarEvents : calendarEvents.filter(e => e.brand === selectedBrand);
    const monthNames = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    const dayNames = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
    const currentMonth = calendarDate.getMonth();
    const currentYear = calendarDate.getFullYear();

    const getDaysInMonth = (m, y) => new Date(y, m + 1, 0).getDate();
    const getFirstDayOfMonth = (m, y) => new Date(y, m, 1).getDay();

    const daysInMonth = getDaysInMonth(currentMonth, currentYear);
    const firstDay = getFirstDayOfMonth(currentMonth, currentYear);

    // Build calendar grid with prev/next month padding
    const prevMonthDays = getDaysInMonth(currentMonth - 1, currentYear);
    const calCells = [];
    for (let i = firstDay - 1; i >= 0; i--) calCells.push({ day: prevMonthDays - i, current: false });
    for (let i = 1; i <= daysInMonth; i++) calCells.push({ day: i, current: true });
    const remaining = 7 - (calCells.length % 7);
    if (remaining < 7) for (let i = 1; i <= remaining; i++) calCells.push({ day: i, current: false });

    const eventsByDate = {};
    filteredEvents.forEach(event => {
      const d = new Date(event.date);
      if (d.getMonth() === currentMonth && d.getFullYear() === currentYear) {
        const day = d.getDate();
        if (!eventsByDate[day]) eventsByDate[day] = [];
        eventsByDate[day].push(event);
      }
    });

    const getEventColor = (type) => {
      if (type === 'meeting') return { bg: '#dbeafe', text: '#1d4ed8', dot: '#3b82f6' };
      if (type === 'deadline') return { bg: '#fee2e2', text: '#b91c1c', dot: '#ef4444' };
      return { bg: '#d1fae5', text: '#047857', dot: '#10b981' };
    };

    const getEventIcon = (type) => {
      if (type === 'meeting') return Users;
      if (type === 'deadline') return Flag;
      return Calendar;
    };

    const getBrandColor = (brandId) => {
      const b = BRANDS.find(br => br.id === brandId);
      return b ? b.color : '#6b7280';
    };

    const todayDate = 6; // April 6, 2026

    const goToToday = () => setCalendarDate(new Date(2026, 3, 1));

    // Event detail modal
    const renderEventModal = () => {
      if (!selectedCalEvent) return null;
      const ev = selectedCalEvent;
      const colors = getEventColor(ev.type);
      const brand = BRANDS.find(b => b.id === ev.brand);
      const IconComp = getEventIcon(ev.type);
      const statusColors = { completed: { bg: '#d1fae5', text: '#065f46', label: 'Selesai' }, in_progress: { bg: '#dbeafe', text: '#1e40af', label: 'Berjalan' }, pending: { bg: '#fef3c7', text: '#92400e', label: 'Akan Datang' } };
      const st = statusColors[ev.status] || statusColors.pending;

      return (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }} onClick={() => setSelectedCalEvent(null)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 overflow-hidden" onClick={e => e.stopPropagation()}>
            {/* Header */}
            <div className="px-6 py-5" style={{ backgroundColor: colors.bg }}>
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3 flex-1">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: colors.dot + '30' }}>
                    <IconComp size={20} style={{ color: colors.dot }} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg text-gray-900">{ev.title}</h3>
                    <div className="flex items-center gap-2 mt-1 flex-wrap">
                      <span className="px-2 py-0.5 rounded-full text-xs font-medium text-white" style={{ backgroundColor: brand?.color || '#6b7280' }}>{brand?.name || ev.brand}</span>
                      <span className="px-2 py-0.5 rounded-full text-xs font-medium" style={{ backgroundColor: st.bg, color: st.text }}>{st.label}</span>
                      {ev.recurring && <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-700 flex items-center gap-1"><Repeat2 size={10} />{ev.recurring}</span>}
                    </div>
                  </div>
                </div>
                <button onClick={() => setSelectedCalEvent(null)} className="p-1 hover:bg-white hover:bg-opacity-50 rounded-lg"><X size={20} className="text-gray-600" /></button>
              </div>
            </div>

            {/* Body */}
            <div className="px-6 py-5 space-y-4 max-h-96 overflow-y-auto">
              {/* Tanggal & Waktu */}
              <div className="flex items-start gap-3">
                <Calendar size={18} className="text-gray-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-gray-900">{new Date(ev.date).toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                  <p className="text-sm text-gray-500">{ev.time}</p>
                </div>
              </div>

              {/* Lokasi */}
              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-gray-400 mt-0.5 flex-shrink-0" />
                <div>
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${ev.lokasi === 'online' ? 'bg-blue-100 text-blue-700' : 'bg-orange-100 text-orange-700'}`}>{ev.lokasi === 'online' ? 'Online' : 'Offline'}</span>
                  </div>
                  {ev.lokasi === 'online' && ev.link ? (
                    <a href={ev.link} target="_blank" rel="noopener noreferrer" className="text-sm text-blue-600 hover:underline mt-1 block">{ev.link}</a>
                  ) : ev.tempat ? (
                    <p className="text-sm text-gray-700 mt-1">{ev.tempat}</p>
                  ) : null}
                </div>
              </div>

              {/* PIC */}
              <div className="flex items-start gap-3">
                <UserCheck size={18} className="text-gray-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wide font-medium">PIC (Penanggung Jawab)</p>
                  <p className="text-sm text-gray-900 mt-0.5">{ev.pic}</p>
                </div>
              </div>

              {/* Yang Terlibat */}
              <div className="flex items-start gap-3">
                <Users size={18} className="text-gray-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wide font-medium">Yang Terlibat</p>
                  <div className="flex flex-wrap gap-1.5 mt-1.5">
                    {ev.participants.map((p, i) => {
                      const member = TEAM_MEMBERS.find(m => m.name.includes(p) || m.name.split(' ')[0] === p);
                      return (
                        <span key={i} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                          {member && <span className="w-4 h-4 rounded-full flex items-center justify-center text-white text-xs" style={{ backgroundColor: member.color, fontSize: '7px' }}>{member.avatar}</span>}
                          {p}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Output */}
              <div className="flex items-start gap-3">
                <ClipboardList size={18} className="text-gray-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wide font-medium">Output / Deliverable</p>
                  <p className="text-sm text-gray-900 mt-0.5">{ev.output}</p>
                </div>
              </div>

              {/* Catatan */}
              {ev.notes && (
                <div className="flex items-start gap-3">
                  <FileText size={18} className="text-gray-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide font-medium">Catatan</p>
                    <p className="text-sm text-gray-700 mt-0.5">{ev.notes}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end">
              <button onClick={() => setSelectedCalEvent(null)} className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-300">Tutup</button>
            </div>
          </div>
        </div>
      );
    };

    // View: Berdasarkan Status (list grouped by type)
    if (calendarView === 'status') {
      const grouped = { meeting: [], schedule: [], deadline: [] };
      filteredEvents.forEach(ev => {
        const d = new Date(ev.date);
        if (d.getMonth() === currentMonth && d.getFullYear() === currentYear) {
          if (grouped[ev.type]) grouped[ev.type].push(ev);
        }
      });
      const sections = [
        { key: 'meeting', label: 'Meeting', icon: Users, color: '#3b82f6' },
        { key: 'schedule', label: 'Kegiatan / Event', icon: Calendar, color: '#10b981' },
        { key: 'deadline', label: 'Deadline', icon: Flag, color: '#ef4444' },
      ];
      return (
        <div className="space-y-6">
          {renderEventModal()}
          {/* Header bar */}
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-2 bg-gray-100 rounded-xl p-1">
              <button onClick={() => setCalendarView('monthly')} className={`px-4 py-2 rounded-lg text-sm font-medium transition ${calendarView === 'monthly' ? 'bg-white shadow text-gray-900' : 'text-gray-600 hover:text-gray-900'}`}>Calendar</button>
              <button onClick={() => setCalendarView('list')} className={`px-4 py-2 rounded-lg text-sm font-medium transition ${calendarView === 'list' ? 'bg-white shadow text-gray-900' : 'text-gray-600 hover:text-gray-900'}`}>Semua Event</button>
              <button onClick={() => setCalendarView('status')} className={`px-4 py-2 rounded-lg text-sm font-medium transition ${calendarView === 'status' ? 'bg-white shadow text-gray-900' : 'text-gray-600 hover:text-gray-900'}`}>Berdasarkan Status</button>
            </div>
            <div className="flex items-center gap-3">
              <button onClick={goToToday} className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">Hari ini</button>
              <div className="flex items-center gap-2">
                <button onClick={() => setCalendarDate(new Date(currentYear, currentMonth - 1, 1))} className="p-1.5 hover:bg-gray-100 rounded-lg"><ChevronLeft size={18} /></button>
                <h2 className="text-lg font-bold text-gray-900 w-44 text-center">{monthNames[currentMonth]} {currentYear}</h2>
                <button onClick={() => setCalendarDate(new Date(currentYear, currentMonth + 1, 1))} className="p-1.5 hover:bg-gray-100 rounded-lg"><ChevronRight size={18} /></button>
              </div>
            </div>
          </div>
          {sections.map(sec => (
            <div key={sec.key} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="flex items-center gap-2 px-5 py-3 border-b" style={{ backgroundColor: sec.color + '10' }}>
                <sec.icon size={16} style={{ color: sec.color }} />
                <h3 className="font-semibold text-gray-900">{sec.label}</h3>
                <span className="ml-auto text-xs font-medium text-gray-500">{grouped[sec.key].length} item</span>
              </div>
              <div className="divide-y divide-gray-100">
                {grouped[sec.key].length === 0 ? (
                  <p className="px-5 py-4 text-sm text-gray-400">Tidak ada {sec.label.toLowerCase()} bulan ini</p>
                ) : grouped[sec.key].sort((a, b) => new Date(a.date) - new Date(b.date)).map(ev => {
                  const brand = BRANDS.find(b => b.id === ev.brand);
                  return (
                    <div key={ev.id} className="flex items-center gap-3 px-5 py-3 hover:bg-gray-50 cursor-pointer transition" onClick={() => setSelectedCalEvent(ev)}>
                      <div className="w-1.5 h-8 rounded-full flex-shrink-0" style={{ backgroundColor: sec.color }}></div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">{ev.title}</p>
                        <p className="text-xs text-gray-500">{new Date(ev.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })} &middot; {ev.time}</p>
                      </div>
                      <span className="px-2 py-0.5 rounded-full text-xs font-medium text-white flex-shrink-0" style={{ backgroundColor: brand?.color }}>{brand?.name?.split(' ')[0]}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      );
    }

    // View: Semua Event (list)
    if (calendarView === 'list') {
      const monthEvents = filteredEvents.filter(ev => {
        const d = new Date(ev.date);
        return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
      }).sort((a, b) => new Date(a.date) - new Date(b.date));

      return (
        <div className="space-y-6">
          {renderEventModal()}
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-2 bg-gray-100 rounded-xl p-1">
              <button onClick={() => setCalendarView('monthly')} className={`px-4 py-2 rounded-lg text-sm font-medium transition ${calendarView === 'monthly' ? 'bg-white shadow text-gray-900' : 'text-gray-600 hover:text-gray-900'}`}>Calendar</button>
              <button onClick={() => setCalendarView('list')} className={`px-4 py-2 rounded-lg text-sm font-medium transition ${calendarView === 'list' ? 'bg-white shadow text-gray-900' : 'text-gray-600 hover:text-gray-900'}`}>Semua Event</button>
              <button onClick={() => setCalendarView('status')} className={`px-4 py-2 rounded-lg text-sm font-medium transition ${calendarView === 'status' ? 'bg-white shadow text-gray-900' : 'text-gray-600 hover:text-gray-900'}`}>Berdasarkan Status</button>
            </div>
            <div className="flex items-center gap-3">
              <button onClick={goToToday} className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">Hari ini</button>
              <div className="flex items-center gap-2">
                <button onClick={() => setCalendarDate(new Date(currentYear, currentMonth - 1, 1))} className="p-1.5 hover:bg-gray-100 rounded-lg"><ChevronLeft size={18} /></button>
                <h2 className="text-lg font-bold text-gray-900 w-44 text-center">{monthNames[currentMonth]} {currentYear}</h2>
                <button onClick={() => setCalendarDate(new Date(currentYear, currentMonth + 1, 1))} className="p-1.5 hover:bg-gray-100 rounded-lg"><ChevronRight size={18} /></button>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4 text-xs text-gray-500">
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span>Meeting</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-green-500"></span>Kegiatan</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-red-500"></span>Deadline</span>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 divide-y divide-gray-100">
            {monthEvents.length === 0 ? (
              <p className="px-5 py-8 text-center text-gray-400">Tidak ada event bulan ini</p>
            ) : monthEvents.map(ev => {
              const colors = getEventColor(ev.type);
              const brand = BRANDS.find(b => b.id === ev.brand);
              const IconComp = getEventIcon(ev.type);
              return (
                <div key={ev.id} className="flex items-center gap-4 px-5 py-3.5 hover:bg-gray-50 cursor-pointer transition" onClick={() => setSelectedCalEvent(ev)}>
                  <div className="w-12 text-center flex-shrink-0">
                    <p className="text-lg font-bold text-gray-900">{new Date(ev.date).getDate()}</p>
                    <p className="text-xs text-gray-500">{dayNames[new Date(ev.date).getDay()]}</p>
                  </div>
                  <div className="w-1 h-10 rounded-full flex-shrink-0" style={{ backgroundColor: colors.dot }}></div>
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: colors.bg }}>
                    <IconComp size={14} style={{ color: colors.dot }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{ev.title}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{ev.time} &middot; {ev.lokasi === 'online' ? 'Online' : ev.tempat?.split(',')[0] || 'Offline'}</p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="px-2 py-0.5 rounded-full text-xs font-medium text-white" style={{ backgroundColor: brand?.color }}>{brand?.name?.split(' ')[0]}</span>
                    {ev.recurring && <Repeat2 size={14} className="text-purple-500" />}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    // Default: Monthly Calendar (Notion-style grid)
    return (
      <div className="space-y-5">
        {renderEventModal()}

        {/* Header bar */}
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-2 bg-gray-100 rounded-xl p-1">
            <button onClick={() => setCalendarView('monthly')} className={`px-4 py-2 rounded-lg text-sm font-medium transition ${calendarView === 'monthly' ? 'bg-white shadow text-gray-900' : 'text-gray-600 hover:text-gray-900'}`}>Calendar</button>
            <button onClick={() => setCalendarView('list')} className={`px-4 py-2 rounded-lg text-sm font-medium transition ${calendarView === 'list' ? 'bg-white shadow text-gray-900' : 'text-gray-600 hover:text-gray-900'}`}>Semua Event</button>
            <button onClick={() => setCalendarView('status')} className={`px-4 py-2 rounded-lg text-sm font-medium transition ${calendarView === 'status' ? 'bg-white shadow text-gray-900' : 'text-gray-600 hover:text-gray-900'}`}>Berdasarkan Status</button>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={goToToday} className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">Hari ini</button>
            <div className="flex items-center gap-2">
              <button onClick={() => setCalendarDate(new Date(currentYear, currentMonth - 1, 1))} className="p-1.5 hover:bg-gray-100 rounded-lg"><ChevronLeft size={18} /></button>
              <h2 className="text-lg font-bold text-gray-900 w-44 text-center">{monthNames[currentMonth]} {currentYear}</h2>
              <button onClick={() => setCalendarDate(new Date(currentYear, currentMonth + 1, 1))} className="p-1.5 hover:bg-gray-100 rounded-lg"><ChevronRight size={18} /></button>
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-4 text-xs text-gray-500">
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span>Meeting</span>
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-green-500"></span>Kegiatan</span>
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-red-500"></span>Deadline</span>
        </div>

        {/* Calendar Grid */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          {/* Day headers */}
          <div className="grid grid-cols-7 border-b border-gray-200 bg-gray-50">
            {dayNames.map(d => (
              <div key={d} className="text-center text-xs font-semibold text-gray-500 uppercase tracking-wider py-3">{d}</div>
            ))}
          </div>

          {/* Calendar cells */}
          <div className="grid grid-cols-7">
            {calCells.map((cell, idx) => {
              const isToday = cell.current && cell.day === todayDate && currentMonth === 3 && currentYear === 2026;
              const dayEvents = cell.current ? (eventsByDate[cell.day] || []) : [];
              const isWeekend = idx % 7 === 0 || idx % 7 === 6;
              return (
                <div key={idx} className={`min-h-28 border-b border-r border-gray-100 p-1.5 transition ${cell.current ? (isWeekend ? 'bg-gray-50' : 'bg-white') : 'bg-gray-50'}`}>
                  <div className="flex items-center justify-between mb-1">
                    <span className={`text-sm font-medium w-7 h-7 flex items-center justify-center rounded-full ${
                      isToday ? 'bg-blue-600 text-white' : cell.current ? 'text-gray-900' : 'text-gray-300'
                    }`}>{cell.day}</span>
                    {isToday && <span className="text-xs text-blue-600 font-medium">Hari ini</span>}
                  </div>
                  {/* Event pills */}
                  <div className="space-y-0.5">
                    {dayEvents.slice(0, 3).map((ev, i) => {
                      const colors = getEventColor(ev.type);
                      return (
                        <div
                          key={i}
                          className="flex items-center gap-1 px-1.5 py-0.5 rounded cursor-pointer hover:opacity-80 transition truncate"
                          style={{ backgroundColor: colors.bg }}
                          onClick={() => setSelectedCalEvent(ev)}
                          title={ev.title}
                        >
                          {ev.type === 'deadline' && <X size={8} style={{ color: colors.text }} className="flex-shrink-0" />}
                          {ev.type === 'meeting' && <Users size={8} style={{ color: colors.text }} className="flex-shrink-0" />}
                          {ev.type === 'schedule' && <Calendar size={8} style={{ color: colors.text }} className="flex-shrink-0" />}
                          <span className="text-xs font-medium truncate" style={{ color: colors.text }}>{ev.title.length > 18 ? ev.title.slice(0, 18) + '...' : ev.title}</span>
                        </div>
                      );
                    })}
                    {dayEvents.length > 3 && (
                      <p className="text-xs text-gray-400 pl-1.5 cursor-pointer hover:text-gray-600" onClick={() => { setCalendarView('list'); }}>+{dayEvents.length - 3} lainnya</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Today's events quick view */}
        {currentMonth === 3 && currentYear === 2026 && eventsByDate[todayDate] && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="px-5 py-3 border-b border-gray-100 bg-blue-50 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></div>
              <h3 className="font-semibold text-gray-900 text-sm">Hari Ini — {todayDate} {monthNames[3]} {2026}</h3>
              <span className="ml-auto text-xs text-gray-500">{eventsByDate[todayDate].length} event</span>
            </div>
            <div className="divide-y divide-gray-100">
              {eventsByDate[todayDate].map(ev => {
                const colors = getEventColor(ev.type);
                const brand = BRANDS.find(b => b.id === ev.brand);
                return (
                  <div key={ev.id} className="flex items-center gap-3 px-5 py-3 hover:bg-gray-50 cursor-pointer transition" onClick={() => setSelectedCalEvent(ev)}>
                    <div className="w-1 h-10 rounded-full flex-shrink-0" style={{ backgroundColor: colors.dot }}></div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900">{ev.title}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{ev.time} &middot; {ev.lokasi === 'online' ? 'Online' : ev.tempat?.split(',')[0] || 'Offline'} &middot; PIC: {ev.pic}</p>
                    </div>
                    <span className="px-2 py-0.5 rounded-full text-xs font-medium text-white flex-shrink-0" style={{ backgroundColor: brand?.color }}>{brand?.name?.split(' ')[0]}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderKpiOkr = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {kpiOkrData.map(kpi => {
          const brand = BRANDS.find(b => b.id === kpi.brand);
          const progressColor = kpi.progress < 25 ? '#ef4444' : kpi.progress < 60 ? '#f59e0b' : '#10b981';
          return (
            <div key={kpi.id} className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-gray-900">{kpi.objective}</h3>
                  <p className="text-xs text-gray-600 mt-1">{kpi.period}</p>
                </div>
                <div className="px-3 py-1 rounded-full text-xs font-medium text-white" style={{ backgroundColor: brand.color }}>{brand.name}</div>
              </div>

              <div className="mb-4">
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-gray-600">Progress Keseluruhan</span>
                  <span className="font-bold text-gray-900">{kpi.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div className="h-3 rounded-full" style={{ width: `${kpi.progress}%`, backgroundColor: progressColor }}></div>
                </div>
              </div>

              <div className="space-y-3 border-t pt-4">
                {kpi.keyResults.map(kr => (
                  <div key={kr.id}>
                    <div className="flex justify-between items-start mb-2">
                      <p className="text-sm text-gray-700 flex-1">{kr.title}</p>
                      <span className="text-xs font-semibold text-gray-600">{kr.current}/{kr.target} {kr.unit}</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2">
                      <div className="h-2 rounded-full bg-blue-500" style={{ width: `${(kr.current / kr.target) * 100}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderMilestones = () => {
    const progressColor = (progress) => {
      if (progress < 25) return '#ef4444';
      if (progress < 60) return '#f59e0b';
      return '#10b981';
    };

    return (
      <div className="space-y-6">
        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-1 bg-gray-200"></div>
          <div className="space-y-8">
            {mockMilestones.map((milestone, idx) => {
              const brand = BRANDS.find(b => b.id === milestone.brand);
              return (
                <div key={milestone.id} className="relative pl-24">
                  <div className="absolute left-0 w-16 h-16 rounded-full flex items-center justify-center" style={{ backgroundColor: progressColor(milestone.progress) + '20', border: `3px solid ${progressColor(milestone.progress)}` }}>
                    <p className="font-bold text-sm" style={{ color: progressColor(milestone.progress) }}>{milestone.progress}%</p>
                  </div>

                  <div className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-semibold text-gray-900 text-lg">{milestone.title}</h3>
                        <p className="text-sm text-gray-600 mt-1">{milestone.description}</p>
                      </div>
                      <div className="px-3 py-1 rounded-full text-xs font-medium text-white" style={{ backgroundColor: brand.color }}>{brand.name}</div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                      <div>
                        <p className="text-xs text-gray-600 mb-2">Target: {new Date(milestone.targetDate).toLocaleDateString('id-ID', { year: 'numeric', month: 'long' })}</p>
                        <p className="text-sm text-gray-700">Tasks: {milestone.completedTasks}/{milestone.tasks.length} selesai</p>
                      </div>
                      <div className="space-y-1">
                        {milestone.tasks.slice(0, 3).map((task, i) => (
                          <div key={i} className="flex items-center gap-2 text-xs">
                            <input type="checkbox" checked={i < milestone.completedTasks} readOnly className="w-4 h-4" />
                            <span className={i < milestone.completedTasks ? 'line-through text-gray-400' : 'text-gray-700'}>{task}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  const renderCRM = () => {
    const allMitra = [...crmData.mitraStrategis, ...crmData.mitraBersama];
    const filterMitra = crmView === 'all' ? allMitra : crmView === 'strategis' ? crmData.mitraStrategis : crmData.mitraBersama;

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-lg p-4 shadow-md">
            <p className="text-gray-600 text-sm">Total Piutang</p>
            <p className="text-2xl font-bold text-blue-600 mt-2">Rp {new Intl.NumberFormat('id-ID').format(crmData.summary.totalPiutang)}</p>
          </div>
          <div className="bg-white rounded-lg p-4 shadow-md">
            <p className="text-gray-600 text-sm">Total Saldo</p>
            <p className="text-2xl font-bold text-green-600 mt-2">Rp {new Intl.NumberFormat('id-ID').format(crmData.summary.totalSaldo)}</p>
          </div>
          <div className="bg-white rounded-lg p-4 shadow-md">
            <p className="text-gray-600 text-sm">Grand Total</p>
            <p className="text-2xl font-bold text-purple-600 mt-2">Rp {new Intl.NumberFormat('id-ID').format(crmData.summary.grandTotal)}</p>
          </div>
        </div>

        <div className="flex gap-2">
          <button onClick={() => setCrmView('all')} className={`px-4 py-2 rounded-lg font-medium ${crmView === 'all' ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-700'}`}>Semua</button>
          <button onClick={() => setCrmView('strategis')} className={`px-4 py-2 rounded-lg font-medium ${crmView === 'strategis' ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-700'}`}>Mitra Strategis</button>
          <button onClick={() => setCrmView('bersama')} className={`px-4 py-2 rounded-lg font-medium ${crmView === 'bersama' ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-700'}`}>Mitra Bersama</button>
        </div>

        <div className="bg-white rounded-lg shadow-md overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Nama</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Panggilan</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Lokasi</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Kerjasama</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Status Bayar</th>
              </tr>
            </thead>
            <tbody>
              {filterMitra.map((mitra, idx) => (
                <tr key={mitra.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm text-gray-900">{mitra.name}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{mitra.nickname}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{mitra.location}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{mitra.kerjasama}</td>
                  <td className="px-4 py-3 text-sm">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      mitra.payment === 'SUDAH BAYAR' ? 'bg-green-100 text-green-800' :
                      mitra.payment === 'BELUM BAYAR' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {mitra.payment}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const renderAssets = () => {
    const totalByCategory = {};
    const totalByOwner = {};
    assetData.forEach(asset => {
      totalByCategory[asset.category] = (totalByCategory[asset.category] || 0) + asset.qty;
      totalByOwner[asset.owner] = (totalByOwner[asset.owner] || 0) + asset.qty;
    });

    const filteredAssets = assetFilter === 'all' ? assetData : assetData.filter(a => a.category === assetFilter);

    const categoryColors = {
      'Furniture': '#3b82f6',
      'Elektronik': '#f59e0b',
      'Mainan': '#ec4899',
      'Peralatan': '#10b981'
    };

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-lg p-4 shadow-md">
            <p className="text-gray-600 text-sm">Total Items</p>
            <p className="text-2xl font-bold text-blue-600 mt-2">{assetData.reduce((sum, a) => sum + a.qty, 0)}</p>
          </div>
          {Object.entries(totalByCategory).map(([cat, qty]) => (
            <div key={cat} className="bg-white rounded-lg p-4 shadow-md">
              <p className="text-gray-600 text-xs">{cat}</p>
              <p className="text-xl font-bold mt-2" style={{ color: categoryColors[cat] }}>{qty}</p>
            </div>
          ))}
        </div>

        <div className="flex gap-2">
          <button onClick={() => setAssetFilter('all')} className={`px-4 py-2 rounded-lg font-medium ${assetFilter === 'all' ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-700'}`}>Semua</button>
          {Object.keys(categoryColors).map(cat => (
            <button key={cat} onClick={() => setAssetFilter(cat)} className={`px-4 py-2 rounded-lg font-medium ${assetFilter === cat ? 'text-white' : 'bg-gray-100 text-gray-700'}`} style={assetFilter === cat ? { backgroundColor: categoryColors[cat] } : {}}>{cat}</button>
          ))}
        </div>

        <div className="bg-white rounded-lg shadow-md overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Kode</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Nama Barang</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Qty</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Kategori</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Pemilik</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Lokasi</th>
              </tr>
            </thead>
            <tbody>
              {filteredAssets.map(asset => (
                <tr key={asset.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm font-semibold text-gray-900">{asset.code}</td>
                  <td className="px-4 py-3 text-sm text-gray-900">{asset.name}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{asset.qty}</td>
                  <td className="px-4 py-3 text-sm"><span className="px-2 py-1 rounded text-xs font-medium text-white" style={{ backgroundColor: categoryColors[asset.category] }}>{asset.category}</span></td>
                  <td className="px-4 py-3 text-sm text-gray-600">{asset.owner}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{asset.location}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const renderDocuments = () => {
    const getLinkIcon = (type) => {
      if (type === 'notion') return <FileText size={16} className="text-gray-700" />;
      if (type === 'sheets') return <File size={16} className="text-green-600" />;
      if (type === 'drive') return <FolderOpen size={16} className="text-blue-500" />;
      return <Globe size={16} className="text-gray-500" />;
    };
    const getBrandIcon = (icon) => {
      const iconMap = { Building2: Building2, MapPin: MapPin, Globe: Globe, Award: Award, Video: Video };
      const Icon = iconMap[icon] || Building2;
      return Icon;
    };

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">Link Document</h2>
          <div className="flex gap-2">
            <button onClick={() => setDocView('links')} className={`px-4 py-2 rounded-lg text-sm font-medium ${docView === 'links' ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-700'}`}>Link Documents</button>
            <button onClick={() => setDocView('files')} className={`px-4 py-2 rounded-lg text-sm font-medium ${docView === 'files' ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-700'}`}>File Manager</button>
          </div>
        </div>

        {docView === 'links' ? (
          <div className="space-y-5">
            {Object.entries(linkDocuments).map(([brandName, brand]) => {
              const BrandIcon = getBrandIcon(brand.icon);
              return (
                <div key={brandName} className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100">
                  <div className="px-5 py-4 border-b border-gray-100" style={{ borderLeft: `4px solid ${brand.color}` }}>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: brand.color + '15' }}>
                        <BrandIcon size={18} style={{ color: brand.color }} />
                      </div>
                      <h3 className="font-bold text-gray-900">{brandName}</h3>
                      <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">{brand.links.length} dokumen</span>
                    </div>
                  </div>
                  <div className="divide-y divide-gray-50">
                    {brand.links.map((link, idx) => (
                      <a
                        key={idx}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 px-5 py-3 hover:bg-blue-50 transition group cursor-pointer"
                      >
                        <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center group-hover:bg-blue-100 transition">
                          {getLinkIcon(link.type)}
                        </div>
                        <span className="text-sm text-gray-800 font-medium group-hover:text-blue-600 transition flex-1">{link.name}</span>
                        <ArrowUpRight size={14} className="text-gray-400 group-hover:text-blue-500 transition" />
                      </a>
                    ))}
                  </div>
                </div>
              );
            })}

            {/* Daily Task Section */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100">
              <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between" style={{ borderLeft: '4px solid #6366f1' }}>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center">
                    <CheckSquare size={18} className="text-indigo-500" />
                  </div>
                  <h3 className="font-bold text-gray-900">Daily Task</h3>
                </div>
                <button className="text-sm text-indigo-600 hover:text-indigo-700 font-medium flex items-center gap-1">
                  <Plus size={14} /> New recurring task
                </button>
              </div>
              <div className="p-5 text-sm text-gray-500">
                <div className="space-y-3">
                  {['Cek Social Media Engagement All Brand', 'Review Inbox & Pesan Masuk', 'Update Content Calendar', 'Daily Standup Meeting Notes'].map((task, idx) => (
                    <label key={idx} className="flex items-center gap-3 cursor-pointer group">
                      <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500" />
                      <span className="text-gray-800 group-hover:text-indigo-600 transition">{task}</span>
                      <Repeat2 size={12} className="text-gray-400 ml-auto" />
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div>
            <div className="flex gap-2 mb-4 flex-wrap">
              <button onClick={() => setDocFilter('all')} className={`px-4 py-2 rounded-lg font-medium text-sm ${docFilter === 'all' ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-700'}`}>Semua</button>
              {BRANDS.filter(b => b.id !== 'all').map(brand => (
                <button key={brand.id} onClick={() => setDocFilter(brand.id)} className={`px-3 py-2 rounded-lg font-medium text-xs ${docFilter === brand.id ? 'text-white' : 'bg-gray-100 text-gray-700'}`} style={docFilter === brand.id ? { backgroundColor: brand.color } : {}}>{brand.name}</button>
              ))}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {(docFilter === 'all' ? documentData : documentData.filter(d => d.brand === docFilter)).map(doc => (
                <div key={doc.id} className="bg-white rounded-lg p-4 shadow-md hover:shadow-lg transition">
                  <div className="flex items-start gap-3 mb-3">
                    {doc.type === 'document' ? <FileText size={20} className="text-blue-500 mt-1" /> : doc.type === 'spreadsheet' ? <File size={20} className="text-green-500 mt-1" /> : doc.type === 'media' ? <Image size={20} className="text-purple-500 mt-1" /> : <File size={20} className="text-orange-500 mt-1" />}
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900 text-sm">{doc.name}</p>
                      <p className="text-xs text-gray-500 mt-1">{doc.size} &middot; {new Date(doc.lastModified).toLocaleDateString('id-ID')}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                    <span className="px-2 py-1 rounded text-xs font-medium text-white" style={{ backgroundColor: BRANDS.find(b => b.id === doc.brand)?.color || '#6b7280' }}>{BRANDS.find(b => b.id === doc.brand)?.name}</span>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${doc.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>{doc.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderMeetingNotes = () => {
    const statusMeetingFilter = meetingFilter === 'all' ? meetingNotesData : meetingNotesData.filter(m => m.status === meetingFilter);

    return (
      <div className="space-y-6">
        <div className="flex gap-2">
          <button onClick={() => setMeetingFilter('all')} className={`px-4 py-2 rounded-lg font-medium ${meetingFilter === 'all' ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-700'}`}>Semua</button>
          <button onClick={() => setMeetingFilter('completed')} className={`px-4 py-2 rounded-lg font-medium ${meetingFilter === 'completed' ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-700'}`}>Selesai</button>
          <button onClick={() => setMeetingFilter('in_progress')} className={`px-4 py-2 rounded-lg font-medium ${meetingFilter === 'in_progress' ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-700'}`}>Dalam Proses</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {statusMeetingFilter.map(meeting => {
            const brand = BRANDS.find(b => b.id === meeting.brand);
            return (
              <div key={meeting.id} className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition cursor-pointer" onClick={() => setSelectedMeeting(meeting)}>
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-gray-900">{meeting.title}</h3>
                    <p className="text-xs text-gray-600 mt-1">{new Date(meeting.date).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium text-white ${meeting.status === 'completed' ? 'bg-green-500' : 'bg-blue-500'}`}>
                    {meeting.status === 'completed' ? 'Selesai' : 'Proses'}
                  </span>
                </div>

                <div className="flex items-center justify-between mb-4">
                  <div className="flex -space-x-2">
                    {meeting.participants.slice(0, 3).map((p, i) => {
                      const member = TEAM_MEMBERS.find(m => m.name.split(' ')[0] === p);
                      return member ? <Avatar key={i} initials={member.avatar} color={member.color} size="sm" /> : null;
                    })}
                  </div>
                  <div className="px-3 py-1 rounded-full text-xs font-medium text-white" style={{ backgroundColor: brand.color }}>{brand.name}</div>
                </div>

                <p className="text-sm text-gray-600 line-clamp-2">{meeting.summary}</p>
              </div>
            );
          })}
        </div>

        {selectedMeeting && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={() => setSelectedMeeting(null)}>
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-96 overflow-y-auto" onClick={e => e.stopPropagation()}>
              <div className="p-6 border-b border-gray-200 flex justify-between items-start">
                <h2 className="text-xl font-bold text-gray-900">{selectedMeeting.title}</h2>
                <button onClick={() => setSelectedMeeting(null)} className="text-gray-500 hover:text-gray-700">
                  <X size={24} />
                </button>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Date</p>
                  <p className="font-semibold text-gray-900">{new Date(selectedMeeting.date).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Participants</p>
                  <p className="font-semibold text-gray-900">{selectedMeeting.participants.join(', ')}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Summary</p>
                  <p className="text-gray-900">{selectedMeeting.summary}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-2">Action Items</p>
                  <ul className="space-y-2">
                    {selectedMeeting.actionItems.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-gray-700">
                        <Circle size={8} className="mt-1.5 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  // Payroll Module (CEO-only)
  const renderPayroll = () => {
    if (!payrollAuth) {
      return (
        <div className="flex items-center justify-center py-20">
          <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Lock size={32} className="text-red-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Area Terbatas</h2>
            <p className="text-gray-600 mb-6">Modul Payroll hanya dapat diakses oleh CEO. Masukkan PIN untuk melanjutkan.</p>
            <div className="space-y-4">
              <input
                type="password"
                placeholder="Masukkan PIN (hint: 1234)"
                value={payrollPin}
                onChange={(e) => setPayrollPin(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-center text-lg tracking-widest"
                onKeyDown={(e) => { if (e.key === 'Enter' && payrollPin === '1234') setPayrollAuth(true); }}
              />
              <button
                onClick={() => { if (payrollPin === '1234') setPayrollAuth(true); }}
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
              >
                Masuk
              </button>
              <p className="text-xs text-gray-400">Data ini terenkripsi dan tidak terlihat oleh user lain</p>
            </div>
          </div>
        </div>
      );
    }

    const totalGaji = payrollData.employees.reduce((sum, e) => sum + e.kenaikan, 0);
    const divisionGroups = {};
    payrollData.employees.forEach(e => {
      if (!divisionGroups[e.division]) divisionGroups[e.division] = [];
      divisionGroups[e.division].push(e);
    });
    const divisionTotals = Object.entries(divisionGroups).map(([div, emps]) => ({
      name: div, total: emps.reduce((s, e) => s + e.kenaikan, 0), count: emps.length
    }));

    return (
      <div className="space-y-6">
        {/* Security Banner */}
        <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex items-center gap-3">
          <Lock size={18} className="text-red-600" />
          <span className="text-sm text-red-800 font-medium">Mode Rahasia — Hanya CEO yang dapat mengakses halaman ini. Data tidak terlihat di modul lain.</span>
          <button onClick={() => { setPayrollAuth(false); setPayrollPin(''); }} className="ml-auto text-red-600 hover:text-red-800 text-sm font-medium">Kunci Kembali</button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-lg p-5 shadow-md border-l-4 border-blue-500">
            <p className="text-sm text-gray-600">Total Karyawan</p>
            <p className="text-3xl font-bold text-gray-900 mt-1">{payrollData.employees.length}</p>
          </div>
          <div className="bg-white rounded-lg p-5 shadow-md border-l-4 border-green-500">
            <p className="text-sm text-gray-600">Total Gaji / Bulan</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">Rp {new Intl.NumberFormat('id-ID').format(totalGaji)}</p>
          </div>
          <div className="bg-white rounded-lg p-5 shadow-md border-l-4 border-yellow-500">
            <p className="text-sm text-gray-600">Gaji Sebelum Naik</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">Rp {new Intl.NumberFormat('id-ID').format(payrollData.totalGajiLama)}</p>
          </div>
          <div className="bg-white rounded-lg p-5 shadow-md border-l-4 border-purple-500">
            <p className="text-sm text-gray-600">Kenaikan Total</p>
            <p className="text-2xl font-bold text-green-600 mt-1">+Rp {new Intl.NumberFormat('id-ID').format(totalGaji - payrollData.totalGajiLama)}</p>
          </div>
        </div>

        {/* Division Breakdown Chart */}
        <div className="bg-white rounded-lg p-6 shadow-md">
          <h3 className="font-semibold text-gray-900 mb-4">Breakdown Gaji per Divisi</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={divisionTotals}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tickFormatter={v => `${(v/1000000).toFixed(1)}jt`} />
              <Tooltip formatter={(v) => `Rp ${new Intl.NumberFormat('id-ID').format(v)}`} />
              <Bar dataKey="total" fill="#3b82f6" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Employee Table */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="p-4 border-b border-gray-200 flex items-center justify-between">
            <h3 className="font-semibold text-gray-900">Daftar Karyawan & Gaji</h3>
            <span className="text-xs text-red-500 flex items-center gap-1"><Lock size={12} /> Confidential</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold text-gray-600">No</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-600">Nama</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-600">Divisi</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-600">Jobdesk</th>
                  <th className="px-4 py-3 text-right font-semibold text-gray-600">Gaji Lama</th>
                  <th className="px-4 py-3 text-right font-semibold text-gray-600">Gaji Baru</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-600">Bank</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-600">No. Rekening</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-600">Atas Nama</th>
                </tr>
              </thead>
              <tbody>
                {payrollData.employees.map((emp, idx) => (
                  <tr key={emp.id} className={`border-b border-gray-100 hover:bg-blue-50 transition ${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                    <td className="px-4 py-3 text-gray-600">{idx + 1}</td>
                    <td className="px-4 py-3 font-medium text-gray-900">{emp.nickname || emp.name}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        emp.division === 'TWC' ? 'bg-blue-100 text-blue-700' :
                        emp.division === 'WanderKids' ? 'bg-pink-100 text-pink-700' :
                        emp.division === 'Kultur Kelana' ? 'bg-green-100 text-green-700' :
                        'bg-purple-100 text-purple-700'
                      }`}>{emp.division}</span>
                    </td>
                    <td className="px-4 py-3 text-gray-600">{emp.jobdesk || '-'}</td>
                    <td className="px-4 py-3 text-right text-gray-500">Rp {new Intl.NumberFormat('id-ID').format(emp.nominal)}</td>
                    <td className="px-4 py-3 text-right font-semibold text-gray-900">Rp {new Intl.NumberFormat('id-ID').format(emp.kenaikan)}</td>
                    <td className="px-4 py-3 text-gray-600">{emp.bank || '-'}</td>
                    <td className="px-4 py-3 text-gray-600 font-mono text-xs">{emp.noRek || '-'}</td>
                    <td className="px-4 py-3 text-gray-600">{emp.atasNama || '-'}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="bg-gray-100">
                <tr className="font-bold">
                  <td colSpan={4} className="px-4 py-3 text-gray-900">TOTAL</td>
                  <td className="px-4 py-3 text-right text-gray-700">Rp {new Intl.NumberFormat('id-ID').format(payrollData.totalGajiLama)}</td>
                  <td className="px-4 py-3 text-right text-blue-600">Rp {new Intl.NumberFormat('id-ID').format(totalGaji)}</td>
                  <td colSpan={3}></td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {/* Payment History */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Riwayat Pembayaran Gaji</h3>
          <div className="space-y-3">
            {payrollData.paymentHistory.map(ph => (
              <div key={ph.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${ph.status === 'paid' ? 'bg-green-500' : 'bg-yellow-500'}`}></div>
                  <span className="font-medium text-gray-900">{ph.month}</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-semibold text-gray-900">Rp {new Intl.NumberFormat('id-ID').format(ph.totalPaid || totalGaji)}</span>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${ph.status === 'paid' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                    {ph.status === 'paid' ? 'Dibayar' : 'Menunggu'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Connection to Finance */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Wallet size={18} className="text-blue-600" />
            <h4 className="font-semibold text-blue-900">Koneksi ke Finance Module</h4>
          </div>
          <p className="text-sm text-blue-700">Total beban gaji Rp {new Intl.NumberFormat('id-ID').format(totalGaji)}/bulan otomatis tercatat di laporan keuangan sebagai "Gaji Bulanan" (kode akun 5102). Data ini hanya terlihat di ringkasan, detail karyawan tetap rahasia.</p>
        </div>
      </div>
    );
  };

  // General Affair Module
  const renderGeneralAffair = () => {
    const totalUtilities = generalAffairData.utilities.reduce((s, i) => s + i.nominal, 0);
    const totalVendor = generalAffairData.vendorPayments.reduce((s, i) => s + i.nominal, 0);
    const totalRT = generalAffairData.rumahtangga.reduce((s, i) => s + i.estMonthly, 0);
    const totalSubs = generalAffairData.subscriptions.reduce((s, i) => s + i.nominal, 0);
    const grandTotal = totalUtilities + totalVendor + totalRT + totalSubs;

    const tabs = [
      { id: 'overview', label: 'Overview', icon: BarChart3 },
      { id: 'vendor', label: 'Vendor & Mitra', icon: Building2 },
      { id: 'subscription', label: 'Subscription', icon: CreditCard },
      { id: 'utility', label: 'Utilitas', icon: Zap },
      { id: 'rumah_tangga', label: 'Rumah Tangga', icon: ShoppingCart },
    ];

    return (
      <div className="space-y-6">
        {/* Tab Navigation */}
        <div className="flex gap-2 flex-wrap">
          {tabs.map(tab => {
            const TabIcon = tab.icon;
            return (
              <button key={tab.id} onClick={() => setGaTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition ${gaTab === tab.id ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'}`}>
                <TabIcon size={16} /> {tab.label}
              </button>
            );
          })}
        </div>

        {gaTab === 'overview' && (
          <div className="space-y-6">
            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <div className="bg-white rounded-lg p-5 shadow-md border-l-4 border-yellow-500">
                <div className="flex items-center gap-2 mb-1"><Zap size={16} className="text-yellow-600" /><p className="text-sm text-gray-600">Utilitas</p></div>
                <p className="text-xl font-bold text-gray-900">Rp {new Intl.NumberFormat('id-ID').format(totalUtilities)}</p>
              </div>
              <div className="bg-white rounded-lg p-5 shadow-md border-l-4 border-blue-500">
                <div className="flex items-center gap-2 mb-1"><Building2 size={16} className="text-blue-600" /><p className="text-sm text-gray-600">Vendor</p></div>
                <p className="text-xl font-bold text-gray-900">Rp {new Intl.NumberFormat('id-ID').format(totalVendor)}</p>
              </div>
              <div className="bg-white rounded-lg p-5 shadow-md border-l-4 border-green-500">
                <div className="flex items-center gap-2 mb-1"><CreditCard size={16} className="text-green-600" /><p className="text-sm text-gray-600">Subscription</p></div>
                <p className="text-xl font-bold text-gray-900">Rp {new Intl.NumberFormat('id-ID').format(totalSubs)}</p>
              </div>
              <div className="bg-white rounded-lg p-5 shadow-md border-l-4 border-pink-500">
                <div className="flex items-center gap-2 mb-1"><ShoppingCart size={16} className="text-pink-600" /><p className="text-sm text-gray-600">Rumah Tangga</p></div>
                <p className="text-xl font-bold text-gray-900">Rp {new Intl.NumberFormat('id-ID').format(totalRT)}</p>
                <p className="text-xs text-gray-500">est. /bulan</p>
              </div>
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-5 shadow-md">
                <p className="text-sm text-blue-100">Grand Total /bulan</p>
                <p className="text-xl font-bold text-white">Rp {new Intl.NumberFormat('id-ID').format(grandTotal)}</p>
              </div>
            </div>

            {/* Budget Breakdown Chart */}
            <div className="bg-white rounded-lg p-6 shadow-md">
              <h3 className="font-semibold text-gray-900 mb-4">Breakdown Pengeluaran GA</h3>
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie
                    data={[
                      { name: 'Utilitas', value: totalUtilities },
                      { name: 'Vendor & Server', value: totalVendor },
                      { name: 'Subscription', value: totalSubs },
                      { name: 'Rumah Tangga', value: totalRT },
                    ]}
                    dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  >
                    {['#eab308', '#3b82f6', '#10b981', '#ec4899'].map((color, i) => (
                      <Cell key={i} fill={color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v) => `Rp ${new Intl.NumberFormat('id-ID').format(v)}`} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Mitra Payments */}
            <div className="bg-white rounded-lg p-6 shadow-md">
              <h3 className="font-semibold text-gray-900 mb-4">Pembayaran Mitra (Uang Binaan)</h3>
              <div className="space-y-3">
                {generalAffairData.mitraPayments.map(mp => (
                  <div key={mp.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900">{mp.name}</p>
                      <p className="text-xs text-gray-500">{mp.frequency}</p>
                    </div>
                    <span className="font-semibold text-gray-900">{mp.nominal > 0 ? `Rp ${new Intl.NumberFormat('id-ID').format(mp.nominal)}` : 'Bonus'}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Hutang */}
            {generalAffairData.hutang.length > 0 && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <h4 className="font-semibold text-red-900 mb-2 flex items-center gap-2"><AlertCircle size={16} /> Hutang Tercatat</h4>
                {generalAffairData.hutang.map(h => (
                  <div key={h.id} className="flex justify-between items-center">
                    <span className="text-red-800">{h.name}</span>
                    <span className="font-bold text-red-700">Rp {new Intl.NumberFormat('id-ID').format(h.nominal)}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {gaTab === 'vendor' && (
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="p-4 border-b border-gray-200">
              <h3 className="font-semibold text-gray-900">Payment Vendor & Server</h3>
              <p className="text-sm text-gray-500">Total: Rp {new Intl.NumberFormat('id-ID').format(totalVendor)}/bulan</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold text-gray-600">No</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-600">Nama</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-600">Vendor / Akun</th>
                    <th className="px-4 py-3 text-right font-semibold text-gray-600">Nominal</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-600">Jatuh Tempo</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-600">Bank</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-600">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {generalAffairData.vendorPayments.map((vp, idx) => (
                    <tr key={vp.id} className={`border-b border-gray-100 ${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                      <td className="px-4 py-3 text-gray-600">{idx + 1}</td>
                      <td className="px-4 py-3 font-medium text-gray-900">{vp.name}</td>
                      <td className="px-4 py-3 text-gray-600 text-xs">{vp.vendor || '-'}</td>
                      <td className="px-4 py-3 text-right font-semibold">{vp.nominal > 0 ? `Rp ${new Intl.NumberFormat('id-ID').format(vp.nominal)}` : '-'}</td>
                      <td className="px-4 py-3 text-gray-600">{vp.jatuhTempo}</td>
                      <td className="px-4 py-3 text-gray-600">{vp.bank || '-'}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${vp.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                          {vp.status === 'active' ? 'Aktif' : 'Belum Budget'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {gaTab === 'subscription' && (
          <div className="space-y-4">
            <div className="bg-white rounded-lg p-6 shadow-md">
              <h3 className="font-semibold text-gray-900 mb-4">Pengelolaan Subscription</h3>
              <div className="space-y-3">
                {generalAffairData.subscriptions.map(sub => (
                  <div key={sub.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-100">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                        <CreditCard size={20} className="text-green-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{sub.name}</p>
                        <p className="text-xs text-gray-500">{sub.jatuhTempo} {sub.note ? `• ${sub.note}` : ''}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-gray-900">{sub.nominal > 0 ? `Rp ${new Intl.NumberFormat('id-ID').format(sub.nominal)}` : 'Gratis / TBD'}</p>
                      {sub.atasNama && <p className="text-xs text-gray-500">a/n {sub.atasNama}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {gaTab === 'utility' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {generalAffairData.utilities.map(util => (
                <div key={util.id} className="bg-white rounded-lg p-6 shadow-md border-t-4" style={{ borderColor: util.name === 'Listrik' ? '#eab308' : util.name === 'PDAM' ? '#3b82f6' : '#10b981' }}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: util.name === 'Listrik' ? '#fef9c3' : util.name === 'PDAM' ? '#dbeafe' : '#d1fae5' }}>
                      {util.name === 'Listrik' && <Zap size={24} className="text-yellow-600" />}
                      {util.name === 'PDAM' && <Droplets size={24} className="text-blue-600" />}
                      {util.name === 'Internet' && <Wifi size={24} className="text-green-600" />}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">{util.name}</h4>
                      <p className="text-xs text-gray-500">Jatuh tempo: {util.jatuhTempo}</p>
                    </div>
                  </div>
                  <p className="text-2xl font-bold text-gray-900 mb-2">Rp {new Intl.NumberFormat('id-ID').format(util.nominal)}</p>
                  <div className="space-y-1 text-sm text-gray-600">
                    {util.noRef && <p>No. Ref: <span className="font-mono">{util.noRef}</span></p>}
                    {util.atasNama && <p>a/n: {util.atasNama}</p>}
                    {util.bank && <p>Bank: {util.bank}</p>}
                  </div>
                </div>
              ))}
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-blue-800">Total tagihan utilitas bulanan: <span className="font-bold">Rp {new Intl.NumberFormat('id-ID').format(totalUtilities)}</span></p>
            </div>
          </div>
        )}

        {gaTab === 'rumah_tangga' && (
          <div className="space-y-4">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-4 border-b border-gray-200">
                <h3 className="font-semibold text-gray-900">Kebutuhan Rumah Tangga Kantor</h3>
                <p className="text-sm text-gray-500">Estimasi pengeluaran bulanan: Rp {new Intl.NumberFormat('id-ID').format(totalRT)}</p>
              </div>
              <div className="divide-y divide-gray-100">
                {generalAffairData.rumahtangga.map(item => (
                  <div key={item.id} className="flex items-center justify-between p-4 hover:bg-gray-50 transition">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center">
                        <ShoppingCart size={18} className="text-pink-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{item.name}</p>
                        <p className="text-xs text-gray-500">Rp {new Intl.NumberFormat('id-ID').format(item.nominal)} / {item.frequency}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-gray-900">Rp {new Intl.NumberFormat('id-ID').format(item.estMonthly)}</p>
                      <p className="text-xs text-gray-500">est. /bulan</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  // Pengajuan Module
  const renderPengajuan = () => {
    const filtered = pengajuanList
      .filter(p => pengajuanType === 'all' || p.type === pengajuanType)
      .filter(p => pengajuanStatus === 'all' || p.status === pengajuanStatus);

    const statusConfig = {
      pending: { label: 'Menunggu', color: 'bg-yellow-100 text-yellow-800', dot: 'bg-yellow-500' },
      in_review: { label: 'Direview', color: 'bg-blue-100 text-blue-800', dot: 'bg-blue-500' },
      approved: { label: 'Disetujui', color: 'bg-green-100 text-green-800', dot: 'bg-green-500' },
      rejected: { label: 'Ditolak', color: 'bg-red-100 text-red-800', dot: 'bg-red-500' },
      paid: { label: 'Dibayar', color: 'bg-purple-100 text-purple-800', dot: 'bg-purple-500' },
    };

    const typeConfig = {
      reimburse: { label: 'Reimburse', icon: RotateCcw, color: '#f59e0b', bg: 'bg-yellow-50 border-yellow-200' },
      barang: { label: 'Pengajuan Barang', icon: PackagePlus, color: '#3b82f6', bg: 'bg-blue-50 border-blue-200' },
      uang: { label: 'Pengajuan Uang', icon: Banknote, color: '#10b981', bg: 'bg-green-50 border-green-200' },
    };

    const countByStatus = (s) => pengajuanList.filter(p => p.status === s).length;
    const countByType = (t) => pengajuanList.filter(p => p.type === t).length;
    const totalPending = pengajuanList.filter(p => p.status === 'pending' || p.status === 'in_review').reduce((s, p) => s + p.amount, 0);
    const totalApproved = pengajuanList.filter(p => p.status === 'approved' || p.status === 'paid').reduce((s, p) => s + p.amount, 0);

    const getDaysRemaining = (deadline) => {
      const diff = Math.ceil((new Date(deadline) - new Date()) / (1000 * 60 * 60 * 24));
      return diff;
    };

    const handleStatusChange = (id, newStatus) => {
      setPengajuanList(pengajuanList.map(p =>
        p.id === id ? { ...p, status: newStatus, ...(newStatus === 'approved' ? { approvedDate: new Date().toISOString().split('T')[0], approvedBy: 'Hendi Gusnadi' } : {}), ...(newStatus === 'paid' ? { paidDate: new Date().toISOString().split('T')[0] } : {}) } : p
      ));
    };

    return (
      <div className="space-y-6">
        {/* Summary Cards */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div className="bg-white rounded-lg p-4 shadow-md border-l-4 border-yellow-500">
            <p className="text-xs text-gray-500">Menunggu</p>
            <p className="text-2xl font-bold text-yellow-600">{countByStatus('pending')}</p>
          </div>
          <div className="bg-white rounded-lg p-4 shadow-md border-l-4 border-blue-500">
            <p className="text-xs text-gray-500">Direview</p>
            <p className="text-2xl font-bold text-blue-600">{countByStatus('in_review')}</p>
          </div>
          <div className="bg-white rounded-lg p-4 shadow-md border-l-4 border-green-500">
            <p className="text-xs text-gray-500">Disetujui</p>
            <p className="text-2xl font-bold text-green-600">{countByStatus('approved')}</p>
          </div>
          <div className="bg-white rounded-lg p-4 shadow-md border-l-4 border-purple-500">
            <p className="text-xs text-gray-500">Total Pending</p>
            <p className="text-lg font-bold text-gray-900">Rp {new Intl.NumberFormat('id-ID').format(totalPending)}</p>
          </div>
          <div className="bg-white rounded-lg p-4 shadow-md border-l-4 border-gray-400">
            <p className="text-xs text-gray-500">Total Disetujui</p>
            <p className="text-lg font-bold text-green-600">Rp {new Intl.NumberFormat('id-ID').format(totalApproved)}</p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3">
          <div className="flex gap-1 bg-white rounded-lg p-1 shadow-sm border border-gray-200">
            {[{id:'all',label:'Semua'},{id:'reimburse',label:'Reimburse'},{id:'barang',label:'Barang'},{id:'uang',label:'Uang'}].map(t => (
              <button key={t.id} onClick={() => setPengajuanType(t.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition ${pengajuanType === t.id ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'}`}>
                {t.label} {t.id !== 'all' && <span className="ml-1 opacity-70">({countByType(t.id)})</span>}
              </button>
            ))}
          </div>
          <div className="flex gap-1 bg-white rounded-lg p-1 shadow-sm border border-gray-200">
            {[{id:'all',label:'All Status'},{id:'pending',label:'Pending'},{id:'in_review',label:'Review'},{id:'approved',label:'Approved'},{id:'paid',label:'Paid'},{id:'rejected',label:'Rejected'}].map(s => (
              <button key={s.id} onClick={() => setPengajuanStatus(s.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition ${pengajuanStatus === s.id ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'}`}>
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* Pengajuan Cards */}
        <div className="space-y-4">
          {filtered.map(item => {
            const tc = typeConfig[item.type];
            const sc = statusConfig[item.status];
            const TypeIcon = tc.icon;
            const requester = TEAM_MEMBERS.find(m => m.id === item.requesterId);
            const picMember = TEAM_MEMBERS.find(m => m.id === item.picId);
            const brand = BRANDS.find(b => b.id === item.brand);
            const daysLeft = getDaysRemaining(item.deadline);
            const isOverdue = daysLeft < 0 && item.status !== 'paid' && item.status !== 'rejected';

            return (
              <div key={item.id} className={`bg-white rounded-lg shadow-md overflow-hidden border ${isOverdue ? 'border-red-300' : 'border-gray-100'} hover:shadow-lg transition`}>
                {/* Status Progress Bar */}
                <div className="h-1.5" style={{ backgroundColor: tc.color, opacity: item.status === 'rejected' ? 0.3 : 1 }}></div>

                <div className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${tc.color}20` }}>
                        <TypeIcon size={20} style={{ color: tc.color }} />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 text-sm">{item.title}</h3>
                        <div className="flex items-center gap-2 mt-1">
                          <span className={`px-2 py-0.5 rounded text-xs font-medium`} style={{ backgroundColor: `${tc.color}15`, color: tc.color }}>{tc.label}</span>
                          <span className="px-2 py-0.5 rounded-full text-xs font-medium text-white" style={{ backgroundColor: brand?.color }}>{brand?.name}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-gray-900">Rp {new Intl.NumberFormat('id-ID').format(item.amount)}</p>
                      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${sc.color}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${sc.dot}`}></span>
                        {sc.label}
                      </span>
                    </div>
                  </div>

                  {/* Info Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-3 text-sm">
                    <div>
                      <p className="text-xs text-gray-400 mb-0.5">Pengaju</p>
                      <div className="flex items-center gap-1.5">
                        {requester && <Avatar initials={requester.avatar} color={requester.color} size="sm" />}
                        <span className="font-medium text-gray-800 text-xs">{item.requester}</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 mb-0.5">PIC Approval</p>
                      <div className="flex items-center gap-1.5">
                        {picMember && <Avatar initials={picMember.avatar} color={picMember.color} size="sm" />}
                        <span className="font-medium text-gray-800 text-xs">{item.pic}</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 mb-0.5">Tanggal Ajuan</p>
                      <p className="font-medium text-gray-800 text-xs">{new Date(item.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 mb-0.5">Deadline</p>
                      <p className={`font-medium text-xs ${isOverdue ? 'text-red-600' : daysLeft <= 3 ? 'text-yellow-600' : 'text-gray-800'}`}>
                        {new Date(item.deadline).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                        {isOverdue && <span className="ml-1 text-red-500">({Math.abs(daysLeft)}d overdue)</span>}
                        {!isOverdue && daysLeft >= 0 && item.status !== 'paid' && item.status !== 'rejected' && <span className="ml-1 opacity-60">({daysLeft}d left)</span>}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 mb-0.5">Kategori</p>
                      <p className="font-medium text-gray-800 text-xs">{item.category}</p>
                    </div>
                  </div>

                  {/* Notes */}
                  {item.notes && (
                    <div className="bg-gray-50 rounded-lg p-3 mb-3">
                      <p className="text-xs text-gray-500 flex items-center gap-1"><MessageSquare size={12} /> Catatan:</p>
                      <p className="text-sm text-gray-700 mt-0.5">{item.notes}</p>
                    </div>
                  )}

                  {/* Rejected Reason */}
                  {item.status === 'rejected' && item.rejectedReason && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-3">
                      <p className="text-xs text-red-600 font-semibold flex items-center gap-1"><ThumbsDown size={12} /> Alasan Penolakan:</p>
                      <p className="text-sm text-red-700 mt-0.5">{item.rejectedReason}</p>
                    </div>
                  )}

                  {/* Approval Trail */}
                  {(item.approvedDate || item.paidDate) && (
                    <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                      {item.approvedDate && <span className="flex items-center gap-1"><ThumbsUp size={12} className="text-green-500" /> Disetujui {item.approvedBy} ({item.approvedDate})</span>}
                      {item.paidDate && <span className="flex items-center gap-1"><Banknote size={12} className="text-purple-500" /> Dibayar {item.paidDate}</span>}
                    </div>
                  )}

                  {/* Status Flow */}
                  <div className="flex items-center gap-1 mb-3">
                    {['pending', 'in_review', 'approved', 'paid'].map((step, i) => {
                      const stepIdx = ['pending', 'in_review', 'approved', 'paid'].indexOf(item.status);
                      const currentIdx = item.status === 'rejected' ? -1 : stepIdx;
                      const isActive = i <= currentIdx;
                      const labels = ['Diajukan', 'Review', 'Disetujui', 'Dibayar'];
                      return (
                        <React.Fragment key={step}>
                          <div className={`flex-1 h-2 rounded-full ${item.status === 'rejected' ? 'bg-red-200' : isActive ? 'bg-green-400' : 'bg-gray-200'}`}></div>
                          {i < 3 && <div className="w-1"></div>}
                        </React.Fragment>
                      );
                    })}
                  </div>
                  <div className="flex justify-between text-xs text-gray-400">
                    <span>Diajukan</span><span>Review</span><span>Disetujui</span><span>Dibayar</span>
                  </div>

                  {/* Action Buttons (CEO) */}
                  {(item.status === 'pending' || item.status === 'in_review') && (
                    <div className="flex gap-2 mt-4 pt-3 border-t border-gray-100">
                      {item.status === 'pending' && (
                        <button onClick={() => handleStatusChange(item.id, 'in_review')} className="flex items-center gap-1 px-3 py-1.5 bg-blue-50 text-blue-600 rounded-lg text-xs font-medium hover:bg-blue-100 transition">
                          <Eye size={14} /> Review
                        </button>
                      )}
                      <button onClick={() => handleStatusChange(item.id, 'approved')} className="flex items-center gap-1 px-3 py-1.5 bg-green-50 text-green-600 rounded-lg text-xs font-medium hover:bg-green-100 transition">
                        <ThumbsUp size={14} /> Setujui
                      </button>
                      <button onClick={() => handleStatusChange(item.id, 'rejected')} className="flex items-center gap-1 px-3 py-1.5 bg-red-50 text-red-600 rounded-lg text-xs font-medium hover:bg-red-100 transition">
                        <ThumbsDown size={14} /> Tolak
                      </button>
                    </div>
                  )}
                  {item.status === 'approved' && (
                    <div className="flex gap-2 mt-4 pt-3 border-t border-gray-100">
                      <button onClick={() => handleStatusChange(item.id, 'paid')} className="flex items-center gap-1 px-3 py-1.5 bg-purple-50 text-purple-600 rounded-lg text-xs font-medium hover:bg-purple-100 transition">
                        <Banknote size={14} /> Tandai Dibayar
                      </button>
                    </div>
                  )}

                  {/* Receipt / Attachment Indicator */}
                  <div className="flex items-center gap-3 mt-2 text-xs text-gray-400">
                    {item.receipt !== undefined && (
                      <span className="flex items-center gap-1">
                        <Paperclip size={12} /> Bukti: {item.receipt ? <span className="text-green-600">Ada</span> : <span className="text-red-500">Tidak ada</span>}
                      </span>
                    )}
                    {item.urgency && (
                      <span className={`flex items-center gap-1 ${item.urgency === 'high' ? 'text-red-500' : item.urgency === 'medium' ? 'text-yellow-500' : 'text-gray-400'}`}>
                        <AlertCircle size={12} /> Urgensi: {item.urgency === 'high' ? 'Tinggi' : item.urgency === 'medium' ? 'Sedang' : 'Rendah'}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            <ClipboardList size={48} className="mx-auto mb-3 opacity-50" />
            <p>Tidak ada pengajuan dengan filter ini</p>
          </div>
        )}
      </div>
    );
  };

  // RENDER WANDERER'S COMPASS
  const renderCompass = () => {
    if (compassView === 'manager') {
      const avgKpi = Math.round(compassData.team.reduce((sum, m) => sum + m.kpiScore, 0) / compassData.team.length);
      const totalTasksCompleted = compassData.team.reduce((sum, m) => sum + m.tasksCompletedToday, 0);
      const totalTasksAll = compassData.team.reduce((sum, m) => sum + m.totalTasksToday, 0);

      return (
        <div className="space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-white rounded-lg p-4 shadow-md">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">Total Anggota Tim</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{compassData.team.length}</p>
                </div>
                <Users className="text-blue-500" size={24} />
              </div>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-md">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">Rata-rata KPI Score</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{avgKpi}%</p>
                </div>
                <Award className="text-yellow-500" size={24} />
              </div>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-md">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">Tugas Selesai Hari Ini</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{totalTasksCompleted}/{totalTasksAll}</p>
                </div>
                <CheckSquare className="text-green-500" size={24} />
              </div>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-md">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">Tim Siap Kerja</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{compassData.team.length}/{compassData.team.length}</p>
                </div>
                <Flag className="text-purple-500" size={24} />
              </div>
            </div>
          </div>

          {/* Team Members Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {compassData.team.map(member => {
              const progressPercent = Math.round((member.tasksCompletedToday / member.totalTasksToday) * 100);
              return (
                <div
                  key={member.id}
                  onClick={() => {
                    setCompassView('personal');
                    setCompassPerson(member.id);
                    setCompassTab('daily');
                  }}
                  className="bg-white rounded-lg p-4 shadow-md hover:shadow-lg cursor-pointer transition border-l-4"
                  style={{ borderColor: member.color }}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm" style={{ backgroundColor: member.color }}>
                        {member.avatar}
                      </div>
                      <div>
                        <p className="font-semibold text-sm text-gray-900">{member.name}</p>
                        <p className="text-xs text-gray-500">{member.role}</p>
                      </div>
                    </div>
                  </div>

                  {/* Progress Ring & KPI */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex-1">
                      <div className="w-12 h-12 rounded-full flex items-center justify-center border-4 border-gray-200" style={{ borderColor: `${member.color}33`, background: `${member.color}11` }}>
                        <div className="text-center">
                          <p className="text-xs font-bold text-gray-700">{progressPercent}%</p>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-600">KPI Score</p>
                      <p className="text-lg font-bold" style={{ color: member.color }}>{member.kpiScore}%</p>
                    </div>
                  </div>

                  {/* Brand Tags */}
                  <div className="flex flex-wrap gap-1 mb-3">
                    {member.brandAssignment.slice(0, 3).map(brandId => {
                      const brand = BRANDS.find(b => b.id === brandId);
                      return (
                        <span key={brandId} className="text-xs px-2 py-1 rounded-full font-medium text-white" style={{ backgroundColor: brand.color }}>
                          {brand.name.split(' ')[0]}
                        </span>
                      );
                    })}
                    {member.brandAssignment.length > 3 && (
                      <span className="text-xs px-2 py-1 rounded-full font-medium bg-gray-300 text-gray-700">
                        +{member.brandAssignment.length - 3}
                      </span>
                    )}
                  </div>

                  {/* Tasks Progress */}
                  <div className="flex items-center justify-between text-xs text-gray-600 border-t pt-2">
                    <span>{member.tasksCompletedToday} / {member.totalTasksToday} tasks done</span>
                    <TrendingUp size={14} className="text-green-500" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    // PERSONAL VIEW
    const person = compassData.team.find(m => m.id === compassPerson);
    if (!person) return null;

    const today = new Date();
    const todayTasks = person.recurringTasks.filter(t => {
      if (t.frequency === 'daily') return true;
      if (t.frequency === 'weekly') {
        const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
        return days[today.getDay()] === t.day;
      }
      if (t.frequency === 'monthly') return today.getDate() === t.date;
      return false;
    });

    return (
      <div className="space-y-6">
        {/* Header */}
        <div className="bg-white rounded-lg p-6 shadow-md flex items-start justify-between">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 rounded-full flex items-center justify-center text-white font-bold text-2xl" style={{ backgroundColor: person.color }}>
              {person.avatar}
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{person.name}</h2>
              <p className="text-gray-600">{person.role}</p>
              <div className="flex gap-2 mt-2">
                {person.brandAssignment.map(brandId => {
                  const brand = BRANDS.find(b => b.id === brandId);
                  return (
                    <span key={brandId} className="text-xs px-3 py-1 rounded-full font-medium text-white" style={{ backgroundColor: brand.color }}>
                      {brand.name.split(' ')[0]}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
          <button
            onClick={() => setCompassView('manager')}
            className="px-4 py-2 rounded-lg bg-gray-200 text-gray-900 font-medium hover:bg-gray-300 transition flex items-center gap-2"
          >
            <ChevronLeft size={18} /> Back
          </button>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-md">
          <div className="flex border-b border-gray-200">
            {['daily', 'jobdesk', 'schedule', 'sop'].map(tab => (
              <button
                key={tab}
                onClick={() => setCompassTab(tab)}
                className={`flex-1 px-4 py-3 font-medium text-center transition ${
                  compassTab === tab
                    ? 'border-b-2 text-blue-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
                style={compassTab === tab ? { borderColor: person.color } : {}}
              >
                {tab === 'daily' && 'Daily Checklist'}
                {tab === 'jobdesk' && 'Jobdesk'}
                {tab === 'schedule' && 'Schedule'}
                {tab === 'sop' && 'SOP Library'}
              </button>
            ))}
          </div>

          <div className="p-6">
            {/* Daily Checklist Tab */}
            {compassTab === 'daily' && (
              <div className="space-y-4">
                <div className="mb-4">
                  <p className="text-sm text-gray-600 mb-2">Progress Harian</p>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="h-3 rounded-full transition"
                      style={{
                        width: `${todayTasks.length > 0 ? (todayTasks.filter(t => compassTaskChecks[t.id]).length / todayTasks.length * 100) : 0}%`,
                        backgroundColor: person.color
                      }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    {todayTasks.filter(t => compassTaskChecks[t.id]).length} dari {todayTasks.length} selesai
                  </p>
                </div>

                <div className="space-y-2">
                  {todayTasks.map(task => (
                    <div key={task.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                      <input
                        type="checkbox"
                        checked={compassTaskChecks[task.id] || false}
                        onChange={(e) => setCompassTaskChecks({ ...compassTaskChecks, [task.id]: e.target.checked })}
                        className="mt-1 w-5 h-5 rounded cursor-pointer"
                        style={{ accentColor: person.color }}
                      />
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">{task.task}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Clock size={14} className="text-gray-400" />
                          <span className="text-xs text-gray-500">{task.time}</span>
                          <span className={`text-xs px-2 py-0.5 rounded-full font-medium text-white ${task.priority === 'high' ? 'bg-red-500' : 'bg-yellow-500'}`}>
                            {task.priority === 'high' ? 'High' : 'Medium'}
                          </span>
                          {task.kpiLinked && (
                            <span className="text-xs px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 font-medium">KPI Linked</span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {todayTasks.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    <CheckSquare size={48} className="mx-auto mb-2 opacity-30" />
                    <p>Tidak ada tugas untuk hari ini</p>
                  </div>
                )}
              </div>
            )}

            {/* Jobdesk Tab */}
            {compassTab === 'jobdesk' && (
              <div className="space-y-6">
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="text-sm text-gray-600 font-medium mb-2">Tanggung Jawab Utama</p>
                  <p className="text-gray-900">{person.mainResponsibility}</p>
                </div>

                <div>
                  <p className="text-sm font-medium text-gray-600 mb-2">Level Otorisasi</p>
                  <p className="text-gray-900 bg-gray-50 p-3 rounded-lg">{person.authorityLevel}</p>
                </div>

                <div>
                  <p className="text-sm font-medium text-gray-600 mb-3">Daftar Tugas Berulang</p>
                  {['daily', 'weekly', 'monthly'].map(freq => {
                    const freqTasks = person.recurringTasks.filter(t => t.frequency === freq);
                    if (freqTasks.length === 0) return null;
                    return (
                      <div key={freq} className="mb-4">
                        <p className="text-xs font-semibold text-gray-700 uppercase mb-2">
                          {freq === 'daily' ? 'Harian' : freq === 'weekly' ? 'Mingguan' : 'Bulanan'}
                        </p>
                        <div className="space-y-2">
                          {freqTasks.map(task => (
                            <div key={task.id} className="flex items-start gap-3 p-2 bg-gray-50 rounded">
                              <Repeat2 size={16} className="text-blue-500 mt-0.5" />
                              <div>
                                <p className="text-sm font-medium text-gray-900">{task.task}</p>
                                <p className="text-xs text-gray-500">
                                  {freq === 'weekly' ? `${task.day} - ${task.time}` : freq === 'monthly' ? `Tgl ${task.date} - ${task.time}` : `Setiap hari - ${task.time}`}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Schedule Tab */}
            {compassTab === 'schedule' && (
              <div className="space-y-3">
                {person.schedule && person.schedule.length > 0 ? (
                  person.schedule.map((sched, idx) => (
                    <div key={idx} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <p className="font-medium text-gray-900">{sched.day}</p>
                      <div className="flex items-center gap-2 mt-2 text-sm text-gray-600">
                        <Clock size={16} />
                        <span>{sched.time}</span>
                      </div>
                      <p className="text-sm text-gray-700 mt-1">{sched.activity}</p>
                    </div>
                  ))
                ) : (
                  <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <p className="text-gray-600 font-medium">Jadwal Fleksibel</p>
                    <p className="text-sm text-gray-500 mt-1">Work From Office / Remote</p>
                  </div>
                )}
              </div>
            )}

            {/* SOP Library Tab */}
            {compassTab === 'sop' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {person.sopLinks.map((sop, idx) => (
                  <a
                    key={idx}
                    href={sop.url}
                    className="p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition"
                  >
                    <div className="flex items-start gap-3">
                      {sop.type === 'document' && <FileText size={20} className="text-blue-500 mt-0.5" />}
                      {sop.type === 'video' && <Video size={20} className="text-red-500 mt-0.5" />}
                      {sop.type === 'spreadsheet' && <FileText size={20} className="text-green-500 mt-0.5" />}
                      <div>
                        <p className="font-medium text-gray-900">{sop.title}</p>
                        <p className="text-xs text-gray-500 mt-1 capitalize">{sop.type}</p>
                      </div>
                    </div>
                    <div className="flex justify-end mt-3">
                      <ArrowRight size={16} className="text-gray-400" />
                    </div>
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  // RENDER SETTINGS (SUPER ADMIN DASHBOARD)
  const renderSettings = () => {
    return (
      <div className="space-y-6">
        {/* Settings Navigation */}
        <div className="flex gap-2 border-b border-gray-200 bg-white rounded-lg p-4 overflow-x-auto">
          {[
            { id: 'brands', label: 'Brand & Bisnis', icon: Globe },
            { id: 'categories', label: 'Kategori & Label', icon: Clipboard },
            { id: 'finance', label: 'Keuangan', icon: DollarSign },
            { id: 'jobdesk', label: 'Jobdesk & SOP', icon: Clipboard },
            { id: 'users', label: 'Akses Pengguna', icon: Users },
            { id: 'notifications', label: 'Notifikasi', icon: Bell },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setSettingsTab(tab.id)}
              className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition ${
                settingsTab === tab.id
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Brands & Business Tab */}
        {settingsTab === 'brands' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">Brand & Bisnis</h2>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition flex items-center gap-2">
                <Plus size={18} /> Tambah Brand
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {BRANDS.filter(b => b.id !== 'all').map(brand => (
                <div key={brand.id} className="bg-white rounded-lg p-4 shadow-md border-l-4" style={{ borderColor: brand.color }}>
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full" style={{ backgroundColor: brand.color }}></div>
                      <div>
                        <p className="font-semibold text-gray-900">{brand.name}</p>
                        <div className="flex gap-1 mt-1">
                          <Globe size={14} className="text-gray-400" />
                          <MapPin size={14} className="text-gray-400" />
                        </div>
                      </div>
                    </div>
                    <input type="checkbox" defaultChecked className="w-4 h-4 rounded" />
                  </div>
                  <div className="space-y-1 text-xs text-gray-500">
                    <p>Status: <span className="text-green-600 font-medium">Aktif</span></p>
                    <p>Followers: 12.5K</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Categories & Labels Tab */}
        {settingsTab === 'categories' && (
          <div className="space-y-6">
            {/* Task Categories */}
            <div>
              <h2 className="text-lg font-bold text-gray-900 mb-4">Kategori Tugas</h2>
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Kategori</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Warna</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                      <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {settingsData.taskCategories.map(cat => (
                      <tr key={cat.id} className="border-b border-gray-200 hover:bg-gray-50">
                        <td className="px-4 py-3 text-sm text-gray-900">{cat.name}</td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded" style={{ backgroundColor: cat.color }}></div>
                            <span className="text-xs text-gray-500">{cat.color}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <input type="checkbox" defaultChecked={cat.isActive} className="w-4 h-4 rounded" />
                        </td>
                        <td className="px-4 py-3 text-center">
                          <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">Edit</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Priority Levels */}
            <div>
              <h2 className="text-lg font-bold text-gray-900 mb-4">Level Prioritas</h2>
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Prioritas</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Warna</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Bobot</th>
                      <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {settingsData.priorityLevels.map(pri => (
                      <tr key={pri.id} className="border-b border-gray-200 hover:bg-gray-50">
                        <td className="px-4 py-3 text-sm text-gray-900">{pri.name}</td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded" style={{ backgroundColor: pri.color }}></div>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-700">{pri.weight}</td>
                        <td className="px-4 py-3 text-center">
                          <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">Edit</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Finance Tab */}
        {settingsTab === 'finance' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white rounded-lg p-4 shadow-md">
                <p className="text-sm text-gray-600 font-medium">Warning Threshold</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{settingsData.financeThresholds.warningPercent}%</p>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-md">
                <p className="text-sm text-gray-600 font-medium">Critical Threshold</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{settingsData.financeThresholds.criticalPercent}%</p>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-md">
                <p className="text-sm text-gray-600 font-medium">Mata Uang</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{settingsData.financeThresholds.currency}</p>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-bold text-gray-900">Kategori Pendapatan</h3>
              <div className="bg-white rounded-lg p-4 shadow-md">
                <div className="flex flex-wrap gap-2">
                  {settingsData.financeCategories.income.map((cat, idx) => (
                    <span key={idx} className="px-3 py-1 bg-green-100 text-green-700 text-sm rounded-full font-medium">
                      {cat}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-bold text-gray-900">Kategori Pengeluaran</h3>
              <div className="bg-white rounded-lg p-4 shadow-md">
                <div className="flex flex-wrap gap-2">
                  {settingsData.financeCategories.expense.map((cat, idx) => (
                    <span key={idx} className="px-3 py-1 bg-red-100 text-red-700 text-sm rounded-full font-medium">
                      {cat}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Jobdesk & SOP Tab */}
        {settingsTab === 'jobdesk' && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-gray-900">Jobdesk & SOP Library</h2>
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Nama</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Role</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Tugas Berulang</th>
                    <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {compassData.team.map(member => (
                    <tr key={member.id} className="border-b border-gray-200 hover:bg-gray-50">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-xs" style={{ backgroundColor: member.color }}>
                            {member.avatar}
                          </div>
                          <span className="text-sm font-medium text-gray-900">{member.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-700">{member.role}</td>
                      <td className="px-4 py-3 text-sm text-gray-700">{member.recurringTasks.length} tasks</td>
                      <td className="px-4 py-3 text-center">
                        <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">Edit</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* User Access Tab */}
        {settingsTab === 'users' && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-gray-900">Akses Pengguna & RBAC</h2>
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Nama</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Role</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Brand Access</th>
                    <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {settingsData.userAccess.map(user => (
                    <tr key={user.userId} className="border-b border-gray-200 hover:bg-gray-50">
                      <td className="px-4 py-3 text-sm text-gray-900 font-medium">{user.name}</td>
                      <td className="px-4 py-3">
                        <span className={`text-xs px-2 py-1 rounded-full font-medium text-white ${
                          user.role === 'Super Admin' ? 'bg-red-500' :
                          user.role === 'Admin' ? 'bg-blue-500' :
                          user.role === 'Editor' ? 'bg-yellow-500' : 'bg-gray-500'
                        }`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-700">
                        {user.brands.includes('all') ? 'All Brands' : user.brands.length + ' brands'}
                      </td>
                      <td className="px-4 py-3 text-center">
                        <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">Edit</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <h3 className="font-semibold text-gray-900 mb-3">Role Permissions</h3>
              <div className="space-y-2">
                {settingsData.roles.map(role => (
                  <div key={role.id} className="text-sm">
                    <p className="font-medium text-gray-900">{role.name} (Level {role.level})</p>
                    <p className="text-gray-600">{role.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Notifications Tab */}
        {settingsTab === 'notifications' && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-gray-900">Template Notifikasi & Reminder</h2>
            <div className="space-y-3">
              {settingsData.notificationTemplates.map(notif => (
                <div key={notif.id} className="bg-white rounded-lg p-4 shadow-md border-l-4 border-blue-500">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <p className="font-semibold text-gray-900">{notif.name}</p>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium text-white ${
                          notif.channel === 'whatsapp' ? 'bg-green-500' : 'bg-blue-500'
                        }`}>
                          {notif.channel === 'whatsapp' ? 'WhatsApp' : 'Email'}
                        </span>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${notif.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}>
                          {notif.isActive ? 'Aktif' : 'Non-aktif'}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">{notif.message}</p>
                      <p className="text-xs text-gray-500 mt-2">
                        {notif.time} {notif.day && `- Setiap ${notif.day}`} {notif.date && `- Tgl ${notif.date}`}
                      </p>
                    </div>
                    <input type="checkbox" defaultChecked={notif.isActive} className="w-4 h-4 rounded mt-1" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-gray-900 text-white transition-all duration-300 flex flex-col`}>
        <div className="p-4 border-b border-gray-800 flex items-center justify-between">
          {sidebarOpen && (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center font-bold">TC</div>
              <span className="font-bold">TWC OS</span>
            </div>
          )}
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="hover:bg-gray-800 p-1 rounded">
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {sidebarOpen && (
          <div className="p-4 border-b border-gray-800">
            <div className="relative">
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="w-full bg-gray-800 text-white px-3 py-2 rounded text-sm appearance-none cursor-pointer"
              >
                {BRANDS.map(brand => (
                  <option key={brand.id} value={brand.id}>{brand.name}</option>
                ))}
              </select>
              <ChevronDown size={16} className="absolute right-2 top-3 pointer-events-none text-gray-400" />
            </div>
          </div>
        )}

        <nav className="flex-1 p-4 space-y-2">
          {[
            { id: 'dashboard', label: 'Dashboard', icon: Home },
            { id: 'finance', label: 'Finance', icon: Wallet },
            { id: 'tasks', label: 'Tasks', icon: CheckSquare },
            { id: 'content', label: 'Content Planner', icon: Calendar },
            { id: 'calendar', label: 'Calendar', icon: Calendar },
            { id: 'kpi', label: 'KPI/OKR', icon: Award },
            { id: 'milestones', label: 'Milestones', icon: Flag },
            { id: 'crm', label: 'CRM', icon: Users },
            { id: 'documents', label: 'Documents', icon: Database },
            { id: 'assets', label: 'Assets', icon: Package },
            { id: 'meeting-notes', label: 'Meeting Notes', icon: BookOpen },
            { id: 'payroll', label: 'Payroll', icon: Lock },
            { id: 'general-affair', label: 'General Affair', icon: Briefcase },
            { id: 'pengajuan', label: 'Pengajuan', icon: ClipboardList },
            { id: 'compass', label: "Wanderer's Compass", icon: Target },
            { id: 'settings', label: 'Settings', icon: Settings },
          ].map(item => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition ${
                  currentPage === item.id ? 'bg-blue-600 text-white' : 'hover:bg-gray-800 text-gray-300'
                }`}
              >
                <Icon size={20} />
                {sidebarOpen && <span>{item.label}</span>}
              </button>
            );
          })}
        </nav>

        {sidebarOpen && (
          <div className="p-4 border-t border-gray-800 flex items-center gap-3">
            <Avatar initials="HG" color="#3b82f6" size="md" />
            <div>
              <p className="font-semibold text-sm">Hendi G.</p>
              <p className="text-xs text-gray-400">CEO</p>
            </div>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">
            {currentPage === 'dashboard' && 'Dashboard'}
            {currentPage === 'finance' && 'Finance - The Watchdog'}
            {currentPage === 'tasks' && 'Task Management'}
            {currentPage === 'content' && 'Content Planner'}
            {currentPage === 'crm' && 'CRM - Customer Relationship Management'}
            {currentPage === 'calendar' && 'Calendar & Events'}
            {currentPage === 'kpi' && 'KPI/OKR Tracking'}
            {currentPage === 'milestones' && 'Project Milestones'}
            {currentPage === 'documents' && 'Document Database'}
            {currentPage === 'assets' && 'Asset Management'}
            {currentPage === 'meeting-notes' && 'Meeting Notes'}
            {currentPage === 'payroll' && 'Payroll Management'}
            {currentPage === 'general-affair' && 'General Affair'}
            {currentPage === 'compass' && "The Wanderer's Compass"}
            {currentPage === 'pengajuan' && 'Pengajuan'}
            {currentPage === 'settings' && 'Super Admin Settings'}
          </h1>

          <div className="flex items-center gap-4">
            <div className="relative">
              <button
                onClick={() => setNotificationsOpen(!notificationsOpen)}
                className="relative p-2 hover:bg-gray-100 rounded-lg"
              >
                <Bell size={20} className="text-gray-600" />
                {overbudgetCount > 0 && (
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                )}
              </button>

              {notificationsOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl z-50 border border-gray-200">
                  <div className="p-4 border-b border-gray-200">
                    <h3 className="font-semibold text-gray-900">Notifications</h3>
                  </div>
                  <div className="max-h-96 overflow-y-auto">
                    {mockNotifications.map(notif => (
                      <div
                        key={notif.id}
                        className="px-4 py-3 border-b border-gray-100 last:border-0 hover:bg-gray-50"
                      >
                        <p className="text-sm text-gray-900">{notif.message}</p>
                        <p className="text-xs text-gray-500 mt-1">{notif.timestamp}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
              <Avatar initials="HG" color="#3b82f6" size="md" />
              <div>
                <p className="font-semibold text-sm text-gray-900">Hendi</p>
                <p className="text-xs text-gray-500">CEO</p>
              </div>
            </div>
          </div>
        </div>

        {/* Page Content */}
        <div className="flex-1 overflow-auto p-6">
          {currentPage === 'dashboard' && renderDashboard()}
          {currentPage === 'finance' && renderFinance()}
          {currentPage === 'tasks' && renderTasks()}
          {currentPage === 'content' && renderContentPlanner()}
          {currentPage === 'calendar' && renderCalendar()}
          {currentPage === 'kpi' && renderKpiOkr()}
          {currentPage === 'milestones' && renderMilestones()}
          {currentPage === 'crm' && renderCRM()}
          {currentPage === 'documents' && renderDocuments()}
          {currentPage === 'assets' && renderAssets()}
          {currentPage === 'meeting-notes' && renderMeetingNotes()}
          {currentPage === 'payroll' && renderPayroll()}
          {currentPage === 'general-affair' && renderGeneralAffair()}
          {currentPage === 'pengajuan' && renderPengajuan()}
          {currentPage === 'compass' && renderCompass()}
          {currentPage === 'settings' && renderSettings()}
        </div>
      </div>
    </div>
  );
}
