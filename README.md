# ICOGroup Study Abroad Platform

Full-stack web application cho tổ chức tư vấn du học ICOGroup.

## Project Structure

```
├── backend/          # Node.js/Express API server
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── types/
│   │   ├── utils/
│   │   └── index.ts
│   ├── package.json
│   ├── tsconfig.json
│   ├── README.md
│   ├── API.md
│   └── SETUP.md    # 👈 BẮT ĐẦU TỪ ĐÂY
│
├── src/              # React frontend
│   ├── components/
│   ├── pages/
│   ├── hooks/
│   └── ...
│
├── supabase/         # Database migrations
│   └── migrations/
│
└── package.json
```

## Quick Start

### 1. Frontend Setup (Existing)
```bash
npm install
npm run dev
```

### 2. Backend Setup (NEW)
```bash
cd backend
npm install

# Tạo file .env (xem backend/SETUP.md)
# Start server
npm run dev
```

**📖 Chi tiết xem file: `backend/SETUP.md`**

## Features

### Frontend (React + TypeScript + Vite)
- ✅ Landing page với hero section
- ✅ Trang giới thiệu
- ✅ Các chương trình du học (Hàn Quốc, Nhật Bản, Đức)
- ✅ Tin tức & Cẩm nang
- ✅ Form liên hệ
- ✅ Responsive design

### Backend (Node.js + Express + TypeScript)
- ✅ RESTful API
- ✅ Authentication với Supabase Auth
- ✅ Content Management (CRUD)
- ✅ Contact & Registration Management
- ✅ File Upload với image optimization
- ✅ Admin Dashboard API
- ✅ Request validation
- ✅ Error handling

### Database (Supabase/PostgreSQL)
- ✅ Contents table (news, guides, admissions)
- ✅ Contacts table
- ✅ Registrations table
- ✅ Row Level Security (RLS)
- ✅ Storage bucket for images

## Tech Stack

**Frontend:**
- React 18
- TypeScript
- Vite
- TailwindCSS
- shadcn/ui
- React Query
- React Router

**Backend:**
- Node.js
- Express
- TypeScript
- Supabase (PostgreSQL + Auth + Storage)

## Development

### Run Both Frontend & Backend

Terminal 1 (Frontend):
```bash
npm run dev
```

Terminal 2 (Backend):
```bash
cd backend
npm run dev
```

### API Documentation

Xem file `backend/API.md` để biết chi tiết về các API endpoints.

## Environment Variables

### Frontend (.env)
```
VITE_SUPABASE_URL=...
VITE_SUPABASE_PUBLISHABLE_KEY=...
```

### Backend (backend/.env)
```
SUPABASE_URL=...
SUPABASE_ANON_KEY=...
SUPABASE_SERVICE_ROLE_KEY=...
PORT=3001
FRONTEND_URL=http://localhost:5173
```

## Deployment

### Frontend
Deploy lên Vercel, Netlify hoặc platform tương tự.

### Backend
Có thể deploy lên:
- Railway
- Render
- Heroku
- Vercel (Serverless)
- VPS (DigitalOcean, AWS, etc.)

Xem `backend/README.md` để biết chi tiết.

## License

MIT
