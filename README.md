# Leafiq Frontend + Backend

Nền tảng gồm 2 phần:
- Frontend: `Next.js App Router + TypeScript + Tailwind CSS`
- Backend: `Python Django + DRF + Supabase Postgres`

## Chạy frontend

```bash
npm install
npm run dev
```

Build production frontend:

```bash
npm run build
```

## Chạy backend (Django + Supabase)

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
```

Tạo `.env` từ `.env.example`, sau đó điền `SUPABASE_DB_URL`.

Chạy migrate và start server:

```bash
python manage.py migrate
python manage.py runserver 0.0.0.0:8000
```

## Cấu trúc chính

```text
src/                     Frontend Next.js
public/                  Ảnh minh họa frontend
backend/
  core/                  Django settings, urls, asgi/wsgi
  users/                 User model + UserSetting + auth/profile APIs
  diagnoses/             Diagnosis model + APIs lưu chuẩn đoán
  engagement/            Plan, subscription, chat, expert consultation
  sql/                   File schema PostgreSQL cho Supabase/Postgres
  requirements.txt       Dependencies backend
  .env.example           Mẫu env kết nối Supabase
```

## API backend

- `POST /api/auth/register/`: đăng ký
- `POST /api/auth/login/`: đăng nhập JWT (username hoặc email)
- `GET/PATCH /api/users/me/`: thông tin người dùng
- `GET/PATCH /api/users/settings/`: cài đặt người dùng
- `GET/POST /api/diagnoses/`: danh sách + tạo chuẩn đoán của user hiện tại
- `GET/PATCH/DELETE /api/diagnoses/{id}/`: thao tác một chuẩn đoán
- `GET /api/engagement/plans/`: danh sách gói dịch vụ
- `GET/POST /api/engagement/subscriptions/`: subscription của user
- `GET/POST /api/engagement/conversations/`: phiên chat
- `GET/POST /api/engagement/messages/`: tin nhắn chat
- `GET/POST /api/engagement/expert-consultations/`: yêu cầu chuyên gia

## Ghi chú

- Frontend hiện vẫn là UI/UX demo, có mock data và chat route nội bộ.
- Backend Django đã tách lưu trữ dữ liệu người dùng, phần settings và lịch sử chuẩn đoán riêng cho từng tài khoản.
- Schema PostgreSQL tham chiếu nằm ở `backend/sql/postgresql_schema.sql`.
