# Backend API Documentation

## Table of Contents
1. [Authentication](#authentication)
2. [Contents API](#contents-api)
3. [Contacts API](#contacts-api)
4. [Registrations API](#registrations-api)
5. [Upload API](#upload-api)
6. [Admin API](#admin-api)

---

## Authentication

### Login
**POST** `/api/auth/login`

Request:
```json
{
  "email": "admin@icogroup.vn",
  "password": "your-password"
}
```

Response:
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid",
      "email": "admin@icogroup.vn",
      "user_metadata": {
        "role": "admin"
      }
    },
    "session": {
      "access_token": "jwt-token",
      "refresh_token": "refresh-token"
    }
  }
}
```

### Get Current User
**GET** `/api/auth/me`

Headers:
```
Authorization: Bearer <access-token>
```

---

## Contents API

### Get All Contents
**GET** `/api/contents`

Query Parameters:
- `type` (optional): `news` | `guide` | `admission`
- `category` (optional): string
- `is_featured` (optional): `true` | `false`
- `is_published` (optional): `true` | `false`
- `limit` (optional): number (default: 10)
- `page` (optional): number (default: 1)

Example:
```
GET /api/contents?type=news&limit=20&page=1
```

Response:
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "type": "news",
      "title": "Du học Hàn Quốc 2024",
      "slug": "du-hoc-han-quoc-2024",
      "excerpt": "Thông tin về...",
      "content": "Nội dung chi tiết...",
      "image_url": "https://...",
      "category": "Hàn Quốc",
      "is_featured": true,
      "is_published": true,
      "published_at": "2024-01-01T00:00:00Z",
      "created_at": "2024-01-01T00:00:00Z",
      "updated_at": "2024-01-01T00:00:00Z"
    }
  ],
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 50,
    "totalPages": 3
  }
}
```

### Get Content by Slug
**GET** `/api/contents/slug/:slug`

Example:
```
GET /api/contents/slug/du-hoc-han-quoc-2024
```

### Create Content (Admin Only)
**POST** `/api/contents`

Headers:
```
Authorization: Bearer <admin-token>
```

Request:
```json
{
  "type": "news",
  "title": "Tiêu đề bài viết",
  "slug": "tieu-de-bai-viet",
  "excerpt": "Mô tả ngắn",
  "content": "Nội dung đầy đủ",
  "image_url": "https://...",
  "category": "Hàn Quốc",
  "is_featured": false,
  "is_published": true
}
```

### Update Content (Admin Only)
**PUT** `/api/contents/:id`

Headers:
```
Authorization: Bearer <admin-token>
```

Request: (tương tự Create, tất cả fields đều optional)

### Delete Content (Admin Only)
**DELETE** `/api/contents/:id`

Headers:
```
Authorization: Bearer <admin-token>
```

---

## Contacts API

### Submit Contact Form
**POST** `/api/contacts`

Request:
```json
{
  "full_name": "Nguyễn Văn A",
  "phone": "0123456789",
  "email": "email@example.com",
  "subject": "Du học Hàn Quốc",
  "message": "Tôi muốn được tư vấn..."
}
```

Response:
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "full_name": "Nguyễn Văn A",
    "phone": "0123456789",
    "email": "email@example.com",
    "subject": "Du học Hàn Quốc",
    "message": "Tôi muốn được tư vấn...",
    "is_read": false,
    "created_at": "2024-01-01T00:00:00Z"
  }
}
```

### Get All Contacts (Admin Only)
**GET** `/api/contacts`

Query Parameters:
- `is_read` (optional): `true` | `false`
- `limit` (optional): number
- `page` (optional): number

Headers:
```
Authorization: Bearer <admin-token>
```

### Mark as Read (Admin Only)
**PATCH** `/api/contacts/:id/read`

Headers:
```
Authorization: Bearer <admin-token>
```

### Export Contacts to CSV (Admin Only)
**GET** `/api/contacts/export/csv`

Query Parameters:
- `is_read` (optional): `true` | `false` - Lọc theo trạng thái đã đọc
- `startDate` (optional): `YYYY-MM-DD` - Ngày bắt đầu
- `endDate` (optional): `YYYY-MM-DD` - Ngày kết thúc

Example:
```
GET /api/contacts/export/csv?startDate=2024-01-01&endDate=2024-12-31
```

Response: File CSV với các cột:
- ID, Họ và tên, Số điện thoại, Email, Chủ đề, Nội dung, Đã đọc, Ngày gửi

---

## Registrations API

### Submit Registration
**POST** `/api/registrations`

Request:
```json
{
  "full_name": "Nguyễn Văn B",
  "birth_year": 2000,
  "address": "Hà Nội",
  "phone": "0987654321",
  "program": "Du học nghề",
  "country": "Đức",
  "notes": "Ghi chú thêm"
}
```

### Get All Registrations (Admin Only)
**GET** `/api/registrations`

Query Parameters:
- `status` (optional): `pending` | `contacted` | `completed` | `cancelled`
- `country` (optional): string
- `limit` (optional): number
- `page` (optional): number

Headers:
```
Authorization: Bearer <admin-token>
```

### Update Status (Admin Only)
**PATCH** `/api/registrations/:id/status`

Headers:
```
Authorization: Bearer <admin-token>
```

Request:
```json
{
  "status": "contacted",
  "notes": "Đã liên hệ qua điện thoại"
}
```

### Export Registrations to CSV (Admin Only)
**GET** `/api/registrations/export/csv`

Query Parameters:
- `status` (optional): `pending` | `contacted` | `completed` | `cancelled` - Lọc theo trạng thái
- `country` (optional): string - Lọc theo quốc gia
- `startDate` (optional): `YYYY-MM-DD` - Ngày bắt đầu đăng ký
- `endDate` (optional): `YYYY-MM-DD` - Ngày kết thúc đăng ký

Example:
```
GET /api/registrations/export/csv?status=pending&startDate=2024-01-01
```

Response: File CSV với các cột:
- ID, Họ và tên, Năm sinh, Địa chỉ, Số điện thoại, Chương trình, Quốc gia, Trạng thái, Ghi chú, Ngày đăng ký, Ngày cập nhật

---

## Upload API

### Upload Image (Admin Only)
**POST** `/api/upload/image`

Headers:
```
Authorization: Bearer <admin-token>
Content-Type: multipart/form-data
```

Form Data:
- `image`: File (JPEG, PNG, WebP, max 10MB)
- `folder`: string (optional, default: "uploads")

Response:
```json
{
  "success": true,
  "data": {
    "path": "uploads/1234567890-abc123.jpg",
    "url": "https://your-project.supabase.co/storage/v1/object/public/images/uploads/1234567890-abc123.jpg"
  }
}
```

### List Files (Admin Only)
**GET** `/api/upload/list?folder=uploads&limit=100`

Headers:
```
Authorization: Bearer <admin-token>
```

---

## Admin API

### Get Dashboard Stats (Admin Only)
**GET** `/api/admin/stats`

Headers:
```
Authorization: Bearer <admin-token>
```

Response:
```json
{
  "success": true,
  "data": {
    "totalContacts": 150,
    "totalRegistrations": 75,
    "pendingRegistrations": 20,
    "totalContents": 200,
    "recentContacts": [...],
    "recentRegistrations": [...]
  }
}
```

---

## Error Codes

| Code | Description |
|------|-------------|
| `VALIDATION_ERROR` | Request validation failed |
| `UNAUTHORIZED` | Authentication required or invalid token |
| `FORBIDDEN` | Insufficient permissions |
| `NOT_FOUND` | Resource not found |

## Rate Limiting

Hiện tại chưa có rate limiting. Sẽ được thêm vào trong tương lai.
