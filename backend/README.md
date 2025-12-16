# ICOGroup Backend API

Backend server cho website du học ICOGroup được xây dựng với Node.js, Express, TypeScript và Supabase.

## 🚀 Features

- ✅ RESTful API với TypeScript
- ✅ Authentication với Supabase Auth
- ✅ CRUD operations cho nội dung (tin tức, cẩm nang, tuyển sinh)
- ✅ Contact form management
- ✅ Student registration management
- ✅ File upload với image optimization
- ✅ Admin dashboard API
- ✅ Request validation
- ✅ Error handling
- ✅ CORS configuration

## 📋 Prerequisites

- Node.js >= 18.x
- npm hoặc yarn
- Supabase project

## 🛠️ Installation

1. **Install dependencies**:
```bash
cd backend
npm install
```

2. **Setup environment variables**:
```bash
cp .env.example .env
```

Sau đó cập nhật file `.env` với thông tin Supabase của bạn:
```env
PORT=3001
NODE_ENV=development

SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

FRONTEND_URL=http://localhost:5173
JWT_SECRET=your-secret-key
```

## 🚦 Running the Server

**Development mode** (với auto-reload):
```bash
npm run dev
```

**Production mode**:
```bash
npm run build
npm start
```

Server sẽ chạy tại `http://localhost:3001`

## 📡 API Endpoints

### Public Endpoints

#### Contents
- `GET /api/contents` - Lấy danh sách nội dung
  - Query params: `type`, `category`, `is_featured`, `is_published`, `limit`, `page`
- `GET /api/contents/slug/:slug` - Lấy nội dung theo slug

#### Contact
- `POST /api/contacts` - Gửi form liên hệ

#### Registration
- `POST /api/registrations` - Đăng ký tư vấn

### Protected Endpoints (Require Admin Authentication)

#### Auth
- `POST /api/auth/login` - Đăng nhập admin
- `POST /api/auth/logout` - Đăng xuất
- `GET /api/auth/me` - Lấy thông tin user hiện tại

#### Admin Dashboard
- `GET /api/admin/stats` - Thống kê dashboard

#### Content Management
- `POST /api/contents` - Tạo nội dung mới
- `GET /api/contents/:id` - Lấy nội dung theo ID
- `PUT /api/contents/:id` - Cập nhật nội dung
- `DELETE /api/contents/:id` - Xóa nội dung

#### Contact Management
- `GET /api/contacts` - Lấy danh sách liên hệ
- `PATCH /api/contacts/:id/read` - Đánh dấu đã đọc
- `DELETE /api/contacts/:id` - Xóa liên hệ

#### Registration Management
- `GET /api/registrations` - Lấy danh sách đăng ký
- `GET /api/registrations/:id` - Lấy chi tiết đăng ký
- `PATCH /api/registrations/:id/status` - Cập nhật trạng thái
- `DELETE /api/registrations/:id` - Xóa đăng ký

#### File Upload
- `POST /api/upload/image` - Upload ảnh
- `DELETE /api/upload/:filename` - Xóa file
- `GET /api/upload/list` - Lấy danh sách files

## 🔐 Authentication

API sử dụng JWT tokens từ Supabase Auth. Để truy cập protected endpoints:

1. Login qua `/api/auth/login` để lấy access token
2. Thêm token vào header của mọi request:
```
Authorization: Bearer <your-access-token>
```

## 📝 Request/Response Format

### Success Response
```json
{
  "success": true,
  "data": { ... },
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 100,
    "totalPages": 10
  }
}
```

### Error Response
```json
{
  "success": false,
  "error": {
    "message": "Error message",
    "code": "ERROR_CODE",
    "details": { ... }
  }
}
```

## 🗄️ Database

Database được quản lý bởi Supabase. Xem migrations trong folder `../supabase/migrations/`.

### Tables:
- `contents` - Nội dung (tin tức, cẩm nang, tuyển sinh)
- `contacts` - Liên hệ từ form
- `registrations` - Đăng ký tư vấn du học

## 📦 Project Structure

```
backend/
├── src/
│   ├── config/          # Configuration files
│   │   └── supabase.ts  # Supabase clients
│   ├── controllers/     # Request handlers
│   │   ├── admin.controller.ts
│   │   ├── auth.controller.ts
│   │   ├── contact.controller.ts
│   │   ├── content.controller.ts
│   │   ├── registration.controller.ts
│   │   └── upload.controller.ts
│   ├── middleware/      # Express middleware
│   │   ├── auth.middleware.ts
│   │   ├── error.middleware.ts
│   │   ├── upload.middleware.ts
│   │   └── validation.middleware.ts
│   ├── routes/          # API routes
│   │   ├── admin.routes.ts
│   │   ├── auth.routes.ts
│   │   ├── contact.routes.ts
│   │   ├── content.routes.ts
│   │   ├── registration.routes.ts
│   │   └── upload.routes.ts
│   ├── services/        # Business logic
│   │   ├── contact.service.ts
│   │   ├── content.service.ts
│   │   ├── registration.service.ts
│   │   └── storage.service.ts
│   ├── types/           # TypeScript types
│   │   └── index.ts
│   ├── utils/           # Helper functions
│   │   └── response.ts
│   └── index.ts         # Entry point
├── .env.example
├── .gitignore
├── package.json
└── tsconfig.json
```

## 🔧 Development

### Add New Endpoint

1. Tạo service trong `src/services/`
2. Tạo controller trong `src/controllers/`
3. Tạo routes trong `src/routes/`
4. Mount route trong `src/index.ts`

### Database Migrations

Migrations được quản lý qua Supabase CLI hoặc Supabase Dashboard.

## 📚 Learn More

- [Express.js Documentation](https://expressjs.com/)
- [Supabase Documentation](https://supabase.com/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/)

## 📄 License

MIT
