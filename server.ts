import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import multer from 'multer';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import Database from 'better-sqlite3';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const db = new Database('school.db');
const PORT = 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'sman1prambon_secret_key';

// Database Initializations
db.exec(`
  CREATE TABLE IF NOT EXISTS admins (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE,
    password TEXT
  );

  CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value TEXT
  );

  CREATE TABLE IF NOT EXISTS news (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    slug TEXT UNIQUE,
    content TEXT,
    category TEXT,
    image TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS staff (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    position TEXT,
    photo TEXT,
    order_num INTEGER DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS gallery (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    image TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS announcements (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    content TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS contact_submissions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT,
    message TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS literacy_works (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    author TEXT,
    category TEXT,
    content TEXT,
    image TEXT,
    status TEXT DEFAULT 'pending', -- pending, approved, rejected
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS visitor_count (
    count INTEGER
  );

  INSERT OR IGNORE INTO visitor_count (rowid, count) VALUES (1, 1024);
`);

// Add seed news
const seedNews = [
  ['Pelepasan Siswa Kelas XII Angkatan 2026', 'pelepasan-siswa-2026', 'Acara pelepasan siswa kelas XII berlangsung meriah dengan berbagai penampilan seni...', 'Akademik', 'https://picsum.photos/seed/grad/800/600'],
  ['Juara 1 Lomba Debat Bahasa Inggris Tingkat Provinsi', 'juara-lomba-debat', 'Siswa SMAN 1 Prambon kembali mengukir prestasi di tingkat provinsi dalam ajang debat...', 'Prestasi', 'https://picsum.photos/seed/trophy/800/600'],
  ['Implementasi Kurikulum Merdeka di SMAN 1 Prambon', 'kurikulum-merdeka-2026', 'Menyongsong tahun ajaran baru, sekolah mulai menerapkan kurikulum merdeka secara penuh...', 'Pengumuman', 'https://picsum.photos/seed/study/800/600']
];
const existingNews = db.prepare('SELECT COUNT(*) as count FROM news').get() as any;
if (existingNews.count === 0) {
  const newsStmt = db.prepare('INSERT INTO news (title, slug, content, category, image) VALUES (?, ?, ?, ?, ?)');
  seedNews.forEach(n => newsStmt.run(...n));
}

// Add seed gallery
const seedGallery = [
  ['Kegiatan Pramuka Penggalang', 'https://picsum.photos/seed/gall1/800/800'],
  ['Laboratorium Komputer Baru', 'https://picsum.photos/seed/gall2/800/800'],
  ['Upacara Hari Pendidikan Nasional', 'https://picsum.photos/seed/gall3/800/800'],
  ['Pertandingan Persahabatan Basket', 'https://picsum.photos/seed/gall4/800/800']
];
const existingGallery = db.prepare('SELECT COUNT(*) as count FROM gallery').get() as any;
if (existingGallery.count === 0) {
  const gallStmt = db.prepare('INSERT INTO gallery (title, image) VALUES (?, ?)');
  seedGallery.forEach(g => gallStmt.run(...g));
}

// Seed Admin if not exists
const adminEmail = 'admin@sman1prambon.sch.id';
const existingAdmin = db.prepare('SELECT * FROM admins WHERE email = ?').get(adminEmail);
if (!existingAdmin) {
  const hashedPassword = bcrypt.hashSync('admin123', 10);
  db.prepare('INSERT INTO admins (email, password) VALUES (?, ?)').run(adminEmail, hashedPassword);
}

// Seed basic settings
const initialSettings = [
  ['hero_title', 'Membangun Karakter, Meraih Prestasi'],
  ['hero_subtitle', 'SMA Negeri 1 Prambon - Sekolah Unggulan di Kabupaten Nganjuk'],
  ['principal_name', 'IIN YURISTIN NADHIROH, S.Pd., M.MPd'],
  ['principal_message', 'Assalamu’alaikum warahmatullahi wabarakatuh.\nSalam sejahtera bagi kita semua.\n\nSelamat datang di website resmi SMAN 1 Prambon.\nMelalui media ini, kami berkomitmen menghadirkan informasi yang akurat, layanan yang mudah diakses, serta berbagai kegiatan dan prestasi yang menggambarkan semangat sekolah dalam membangun generasi berkarakter, berkompetensi, dan berwawasan global.\n\nKami berharap website ini menjadi jembatan komunikasi antara sekolah, peserta didik, orang tua, alumni, dan masyarakat. Semoga SMAN 1 Prambon terus berkembang menjadi sekolah yang unggul dalam prestasi, berbudaya, dan berintegritas.\n\nTerima kasih atas dukungan semua pihak.\nWassalamu’alaikum warahmatullahi wabarakatuh.'],
  ['principal_image', ''],
  ['school_stats', JSON.stringify({ students: 1200, teachers: 85, facilities: 45, alumni: 5000 })]
];
for (const [key, value] of initialSettings) {
  // If it already exists, update the specific ones the user requested
  if (['principal_name', 'principal_message'].includes(key)) {
     db.prepare('UPDATE settings SET value = ? WHERE key = ?').run(value, key);
  }
  db.prepare('INSERT OR IGNORE INTO settings (key, value) VALUES (?, ?)').run(key, value);
}

const app = express();
app.use(express.json());

app.get('/api/visitor-count', (req, res) => {
  db.prepare('UPDATE visitor_count SET count = count + 1 WHERE rowid = 1').run();
  const data: any = db.prepare('SELECT count FROM visitor_count WHERE rowid = 1').get();
  res.json({ count: data.count });
});

// File Upload Config
const storage = multer.diskStorage({
  destination: 'public/uploads/',
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

// Storage middleware for uploads
app.use('/uploads', express.static('public/uploads'));

// Middleware for Auth
const authenticate = (req: any, res: any, next: any) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Unauthorized' });
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ error: 'Invalid token' });
  }
};

// --- API ROUTES ---

// Auth
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  const user: any = db.prepare('SELECT * FROM admins WHERE email = ?').get(email);
  if (user && bcrypt.compareSync(password, user.password)) {
    const token = jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: '1d' });
    res.json({ token });
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});

// Settings
app.get('/api/settings', (req, res) => {
  const settings = db.prepare('SELECT * FROM settings').all();
  const config: any = {};
  settings.forEach((s: any) => { config[s.key] = s.value; });
  res.json(config);
});

app.post('/api/settings', authenticate, (req, res) => {
  const updates = req.body;
  const stmt = db.prepare('INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)');
  for (const key in updates) {
    stmt.run(key, updates[key]);
  }
  res.json({ success: true });
});

// News
app.get('/api/news', (req, res) => {
  const news = db.prepare('SELECT * FROM news ORDER BY created_at DESC').all();
  res.json(news);
});

app.post('/api/news', authenticate, (req, res) => {
  const { title, content, category, image } = req.body;
  const slug = title.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');
  db.prepare('INSERT INTO news (title, slug, content, category, image) VALUES (?, ?, ?, ?, ?)')
    .run(title, slug, content, category, image);
  res.json({ success: true });
});

// Staff
app.get('/api/staff', (req, res) => {
  const staff = db.prepare('SELECT * FROM staff ORDER BY order_num ASC').all();
  res.json(staff);
});

app.post('/api/staff', authenticate, (req, res) => {
  const { name, position, photo, order_num } = req.body;
  db.prepare('INSERT INTO staff (name, position, photo, order_num) VALUES (?, ?, ?, ?)')
    .run(name, position, photo, order_num);
  res.json({ success: true });
});

// Gallery
app.get('/api/gallery', (req, res) => {
  const items = db.prepare('SELECT * FROM gallery ORDER BY created_at DESC').all();
  res.json(items);
});

app.post('/api/gallery', authenticate, (req, res) => {
  const { title, image } = req.body;
  db.prepare('INSERT INTO gallery (title, image) VALUES (?, ?)').run(title, image);
  res.json({ success: true });
});

// Uploads
app.post('/api/upload', authenticate, upload.single('image'), (req, res) => {
  if (req.file) {
    res.json({ url: `/uploads/${req.file.filename}` });
  } else {
    res.status(400).json({ error: 'No file uploaded' });
  }
});

// Contact submissions
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;
  db.prepare('INSERT INTO contact_submissions (name, email, message) VALUES (?, ?, ?)').run(name, email, message);
  res.json({ success: true });
});

app.get('/api/contact-submissions', authenticate, (req, res) => {
  const submissions = db.prepare('SELECT * FROM contact_submissions ORDER BY created_at DESC').all();
  res.json(submissions);
});

// Literacy Corners
app.get('/api/literacy', (req, res) => {
  const works = db.prepare("SELECT * FROM literacy_works WHERE status = 'approved' ORDER BY created_at DESC").all();
  res.json(works);
});

app.post('/api/literacy/submit', (req, res) => {
  const { title, author, category, content, image } = req.body;
  db.prepare('INSERT INTO literacy_works (title, author, category, content, image, status) VALUES (?, ?, ?, ?, ?, ?)')
    .run(title, author, category, content, image, 'pending');
  res.json({ success: true });
});

app.get('/api/literacy/admin', authenticate, (req, res) => {
  const works = db.prepare('SELECT * FROM literacy_works ORDER BY created_at DESC').all();
  res.json(works);
});

app.post('/api/literacy/review', authenticate, (req, res) => {
  const { id, status } = req.body;
  db.prepare('UPDATE literacy_works SET status = ? WHERE id = ?').run(status, id);
  res.json({ success: true });
});

app.delete('/api/literacy/:id', authenticate, (req, res) => {
  db.prepare('DELETE FROM literacy_works WHERE id = ?').run(req.params.id);
  res.json({ success: true });
});

// Stats for dashboard
app.get('/api/stats', authenticate, (req, res) => {
  const newsCount = db.prepare('SELECT COUNT(*) as count FROM news').get() as any;
  const staffCount = db.prepare('SELECT COUNT(*) as count FROM staff').get() as any;
  const subCount = db.prepare('SELECT COUNT(*) as count FROM contact_submissions').get() as any;
  const literacyCount = db.prepare('SELECT COUNT(*) as count FROM literacy_works').get() as any;
  const pendingLiteracy = db.prepare("SELECT COUNT(*) as count FROM literacy_works WHERE status = 'pending'").get() as any;
  res.json({
    news: newsCount.count,
    staff: staffCount.count,
    submissions: subCount.count,
    literacy: literacyCount.count,
    pendingLiteracy: pendingLiteracy.count
  });
});

// Serve frontend
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
