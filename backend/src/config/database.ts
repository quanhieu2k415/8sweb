import Database from 'better-sqlite3';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { mkdirSync, existsSync } from 'fs';
import bcrypt from 'bcryptjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const dataDir = join(__dirname, '../../data');

// Create data directory if not exists
if (!existsSync(dataDir)) {
  mkdirSync(dataDir, { recursive: true });
}

const dbPath = join(dataDir, 'database.sqlite');
export const db = new Database(dbPath);

// Enable foreign keys
db.pragma('journal_mode = WAL');

// Initialize database schema
export function initDatabase() {
  // Create tables
  db.exec(`
    -- Admin users table
    CREATE TABLE IF NOT EXISTS admins (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      name TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    -- Contents table (news, guides, admissions)
    CREATE TABLE IF NOT EXISTS contents (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      type TEXT NOT NULL CHECK(type IN ('news', 'guide', 'admission')),
      title TEXT NOT NULL,
      slug TEXT UNIQUE NOT NULL,
      excerpt TEXT,
      content TEXT,
      image_url TEXT,
      category TEXT,
      is_featured INTEGER DEFAULT 0,
      is_published INTEGER DEFAULT 1,
      published_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    -- Contacts table
    CREATE TABLE IF NOT EXISTS contacts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      full_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT,
      subject TEXT NOT NULL,
      message TEXT NOT NULL,
      is_read INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    -- Registrations table
    CREATE TABLE IF NOT EXISTS registrations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      full_name TEXT NOT NULL,
      birth_year INTEGER,
      address TEXT,
      phone TEXT NOT NULL,
      program TEXT NOT NULL,
      country TEXT NOT NULL,
      status TEXT DEFAULT 'pending' CHECK(status IN ('pending', 'contacted', 'completed', 'cancelled')),
      notes TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    -- Settings table
    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT
    );

    -- Create indexes
    CREATE INDEX IF NOT EXISTS idx_contents_type ON contents(type);
    CREATE INDEX IF NOT EXISTS idx_contents_slug ON contents(slug);
    CREATE INDEX IF NOT EXISTS idx_registrations_status ON registrations(status);
    CREATE INDEX IF NOT EXISTS idx_contacts_is_read ON contacts(is_read);
  `);

  // Create default admin if not exists
  const adminExists = db.prepare('SELECT COUNT(*) as count FROM admins').get() as { count: number };
  if (adminExists.count === 0) {
    const hashedPassword = bcrypt.hashSync('admin123', 10);
    db.prepare('INSERT INTO admins (username, password, name) VALUES (?, ?, ?)').run('admin', hashedPassword, 'Administrator');
    console.log('✅ Default admin created: admin / admin123');
  }

  // Insert sample data if empty
  const contentCount = db.prepare('SELECT COUNT(*) as count FROM contents').get() as { count: number };
  if (contentCount.count === 0) {
    const sampleContents = [
      ['news', 'Chương trình du học Hàn Quốc 2024', 'du-hoc-han-quoc-2024', 'Cơ hội du học Hàn Quốc với học bổng hấp dẫn', 'Nội dung chi tiết về chương trình du học Hàn Quốc...', 'Hàn Quốc', 1],
      ['news', 'Du học Nhật Bản - Kỳ tháng 4/2024', 'du-hoc-nhat-ban-thang-4-2024', 'Tuyển sinh du học Nhật Bản kỳ tháng 4', 'Thông tin chi tiết về kỳ tuyển sinh...', 'Nhật Bản', 1],
      ['guide', 'Hướng dẫn xin visa du học Hàn Quốc', 'huong-dan-xin-visa-han-quoc', 'Các bước xin visa du học Hàn Quốc', 'Hướng dẫn chi tiết từng bước...', 'Visa', 0],
      ['admission', 'Tuyển sinh du học nghề Đức 2024', 'tuyen-sinh-du-hoc-nghe-duc-2024', 'Chương trình du học nghề tại Đức', 'Thông tin về chương trình Ausbildung...', 'Đức', 1]
    ];

    const insertContent = db.prepare('INSERT INTO contents (type, title, slug, excerpt, content, category, is_featured) VALUES (?, ?, ?, ?, ?, ?, ?)');
    for (const content of sampleContents) {
      insertContent.run(...content);
    }
    console.log('✅ Sample contents created');
  }

  console.log('✅ Database initialized at:', dbPath);
}

export default db;
