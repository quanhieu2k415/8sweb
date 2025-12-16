# ⚠️ QUAN TRỌNG: Hướng dẫn cài đặt Backend

## Lỗi PowerShell Execution Policy

Nếu bạn gặp lỗi khi chạy `npm` commands trong PowerShell, có 3 cách giải quyết:

---

## ✅ CÁCH 1: Sử dụng Script Tự Động (KHUYÊN DÙNG)

### Windows:
Double-click file `install.bat` để cài đặt, sau đó double-click `start.bat` để chạy server.

### Mac/Linux/Git Bash:
```bash
chmod +x install.sh
./install.sh
```

---

## ✅ CÁCH 2: Sử dụng Command Prompt (cmd)

1. **Mở Command Prompt** (không dùng PowerShell):
   - Nhấn `Win + R`
   - Gõ `cmd` và Enter

2. **Chạy lệnh:**
```cmd
cd "e:\STUDY\web-ui-master-main (1)\web-ui-master-main\backend"
npm install
npm run dev
```

---

## ✅ CÁCH 3: Sử dụng Git Bash

1. **Mở Git Bash** trong folder backend
2. **Chạy lệnh:**
```bash
npm install
npm run dev
```

---

## 📝 Sau khi cài đặt xong

### 1. Tạo file `.env`

Copy file `.env.example` thành `.env` và cập nhật:

```env
PORT=3001
NODE_ENV=development

SUPABASE_URL=https://zzwllnleyxjpcwfpdlmg.supabase.co
SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp6d2xsbmxleXhqcGN3ZnBkbG1nIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjU3OTU3MjksImV4cCI6MjA4MTM3MTcyOX0.NmlSnMfSgbcTZaS1pblLWIyXbGI-dKloCYjxivgU2BI
SUPABASE_SERVICE_ROLE_KEY=YOUR_SERVICE_ROLE_KEY_HERE  # ← LẤY KEY NÀY TỪ SUPABASE

FRONTEND_URL=http://localhost:5173
JWT_SECRET=icogroup-secret-key-change-in-production-2024
```

**Lấy Service Role Key:**
1. Truy cập https://supabase.com/dashboard
2. Chọn project của bạn
3. Settings → API
4. Copy "service_role" key (secret)

### 2. Apply Database Migration

**Option A - Qua Dashboard (Dễ nhất):**
1. Vào https://supabase.com/dashboard
2. Chọn project
3. SQL Editor
4. Copy nội dung `supabase/migrations/20251215205100_add_admin_features.sql`
5. Paste và Run

**Option B - Qua CLI:**
```bash
npx supabase db push
```

### 3. Tạo Admin User

Vào Supabase Dashboard → Authentication → Users:
- Email: `admin@icogroup.vn`
- Password: (chọn password mạnh)
- User Metadata: `{"role": "admin"}`

### 4. Start Server

```bash
npm run dev
```

Server sẽ chạy tại: http://localhost:3001

Test bằng cách mở: http://localhost:3001/health

---

## 🔧 Các lỗi thường gặp

### ❌ "Cannot find type definition file for 'node'"
- **Nguyên nhân:** Chưa cài đặt dependencies
- **Giải pháp:** Chạy `npm install`

### ❌ "Missing Supabase environment variables"
- **Nguyên nhân:** Chưa tạo file `.env` hoặc thiếu keys
- **Giải pháp:** Tạo `.env` và thêm đầy đủ các keys

### ❌ Port 3001 already in use
- **Giải pháp:** Đổi `PORT` trong file `.env` thành port khác (ví dụ: 3002)

---

## 🎯 Tóm tắt

**Nhanh nhất:** Double-click `install.bat` rồi `start.bat`

**Hoặc dùng cmd:**
```cmd
cd backend
npm install
npm run dev
```

**Đừng quên:**
1. ✅ Tạo file `.env`
2. ✅ Thêm Service Role Key
3. ✅ Apply migration
4. ✅ Tạo admin user
