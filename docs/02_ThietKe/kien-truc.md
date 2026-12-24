# Kiến trúc hệ thống – EventPass

## 1. Tổng quan

Ứng dụng web dùng Next.js 15 App Router, React 19 và TypeScript; triển khai trên Vercel theo D-02. Trình duyệt gọi Next.js Route Handlers; nghiệp vụ và truy cập dữ liệu chạy trên server. CSDL là Supabase Postgres. Không dùng Prisma, SQLite hoặc Supabase Auth.

```mermaid
flowchart LR
  subgraph Browser[Trình duyệt]
    ADMIN[Người dùng nội bộ<br/>/admin/*]
    PUBLIC[Khách tham dự<br/>/tra-cuu, /dang-ky]
  end
  subgraph Next[Next.js 15 App Router]
    MW[middleware.ts<br/>kiểm tra cookie / bảo vệ route]
    UI[React UI<br/>src/app]
    RH[Route Handlers<br/>src/app/api]
    AUTH[Auth service<br/>bcryptjs + jose JWT HS256]
    PERM[requireRole / requireSameOrg<br/>kiểm tra quyền và phạm vi]
    DOMAIN[Service nghiệp vụ M1–M5<br/>src/lib]
    SB[Supabase server client<br/>@supabase/supabase-js]
  end
  DB[(Supabase Postgres<br/>RLS bật)]
  STORE[(Supabase Storage<br/>nếu cần – CẦN XÁC NHẬN)]
  AI[API AI bên ngoài<br/>chỉ gọi từ server]

  ADMIN --> MW --> UI
  PUBLIC --> UI
  UI -- HTTPS / JSON --> RH
  RH --> AUTH
  RH --> PERM --> DOMAIN --> SB --> DB
  DOMAIN -. upload/download nếu có .-> STORE
  DOMAIN -. dữ liệu đã tối thiểu hóa .-> AI
```

## 2. Luồng xác thực và xử lý request

1. Đăng nhập nhận email/mật khẩu; server tìm user trong `users`, so sánh bằng `bcryptjs` với `password_hash` và áp dụng BR-32, BR-33, BR-37.
2. Khi hợp lệ, `jose` ký JWT HS256 và server đặt cookie `eventpass_token`. JWT stateless; không có bảng `Session` theo FS-M1. Logout xóa cookie.
3. Middleware/Route Handler xác minh chữ ký và thời hạn token. Các route nội bộ gọi `requireRole` và `requireSameOrg` trước khi đọc/ghi dữ liệu.
4. Supabase server client được tạo bằng `SUPABASE_SERVICE_ROLE_KEY`. Vì service role bypass RLS, không dùng việc bật RLS thay cho kiểm tra quyền trong ứng dụng.
5. Route Handler trả JSON; lỗi theo `{ "error": "<thông báo tiếng Việt>" }` với HTTP status theo FS-M1/API.md. Mã 500 không làm lộ lỗi nội bộ.
6. Tính năng M5 gọi nhà cung cấp AI từ server; chỉ gửi dữ liệu cần thiết, kiểm tra JSON/schema trả về và không gửi key hay dữ liệu nhạy cảm xuống client.

## 3. Cấu trúc thư mục code dự kiến

| Đường dẫn | Nội dung | Ghi chú |
| --- | --- | --- |
| `src/app/(admin)/admin/` | Trang nội bộ M1–M5 | Bảo vệ bằng middleware và kiểm tra quyền ở server |
| `src/app/(public)/tra-cuu/` | Tra cứu vé | M3 – route và flow chi tiết chờ FS |
| `src/app/(public)/dang-ky/` | Xem sự kiện/đăng ký | M3 – route và flow chi tiết chờ FS |
| `src/app/api/auth/` | Route đăng nhập, đăng xuất, thông tin user | M1 |
| `src/app/api/users/` | Quản lý users | M1 |
| `src/app/api/organizations/` | Quản lý organizations | M1 |
| `src/app/api/events/`, `src/app/api/sessions/` | Sự kiện, phiên | M2 – cấu trúc route dự kiến, chờ FS-M2 |
| `src/app/api/checkins/` | Check-in và xử lý vé | M4 – dự kiến, chờ US/FS-M4 |
| `src/app/api/ai/` hoặc routes theo FS-M5 | AI, feedback và email draft | Chốt theo API contract FS-M5; route AI còn cần xác nhận |
| `src/lib/supabase/` | Tạo Supabase client chỉ dùng server | Không export service key/client cho browser |
| `src/lib/auth/` | bcrypt hash/verify, ký và xác minh JWT, cookie | Không dùng Supabase Auth |
| `src/lib/middleware.ts` | `requireRole`, `requireSameOrg` và helper quyền | Theo FS-M1; phạm vi M4 cần US/FS xác nhận |
| `src/lib/services/` | Nghiệp vụ theo module | M1–M5; tách theo module khi implement |
| `src/components/` | UI dùng chung | Không chứa service role key hoặc logic bí mật |
| `supabase/migrations/` | SQL migrations, constraint, index, RLS policy | Nguồn schema triển khai; review trước khi apply |
| `scripts/` | Seed/dữ liệu demo hoặc tác vụ vận hành | Chỉ dữ liệu giả trong repo |
| `tests/` | Unit, API và integration tests | Chờ Test Plan; không phải code ở tài liệu này |

Không tạo thư mục `prisma/` hoặc `schema.prisma`.

## 4. Bảo mật và phân quyền

- **Mật khẩu:** hash bằng `bcryptjs`; không log hoặc lưu plaintext. Không commit secrets.
- **JWT:** `jose`, HS256; secret chỉ ở server environment. Cookie `eventpass_token` đặt `HttpOnly`, `SameSite=Lax`, `Secure` trên production HTTPS, giới hạn `Path=/`; xóa khi logout.
- **Phân quyền:** kiểm tra role bằng `requireRole` và giới hạn cùng đơn vị bằng `requireSameOrg` (FS-M1). Không tin `role`, `organization_id` hoặc event id do client tự khai nếu chưa đối chiếu từ DB/token.
- **M4:** báo cáo chỉ cho ORGANIZER/ADMIN thuộc đơn vị của sự kiện theo BR-38. CHECKIN_STAFF chỉ check-in sự kiện được giao; bảng/nguồn phân công sự kiện **CẦN XÁC NHẬN với M4**.
- **Supabase:** RLS bật. `SUPABASE_SERVICE_ROLE_KEY` chỉ dùng ở server, không đặt biến `NEXT_PUBLIC_*`, không gửi trong response, bundle, log hoặc client props. Server phải tự áp dụng authorization vì service role bỏ qua RLS.
- **AI:** API key chỉ ở server. Giảm thiểu/ẩn dữ liệu định danh trước khi gọi AI; coi feedback là input không đáng tin cậy; validate output và không bịa dữ liệu theo FS-M5/BR-23.
- **Chưa chốt:** schema chi tiết M2/M3/M4/M5, policy RLS cụ thể, phân công event cho CHECKIN_STAFF, lưu trữ AI/email và nhà cung cấp AI/email cần được xác nhận trước khi code/migration.