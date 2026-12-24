# Thiết kế cơ sở dữ liệu (ERD) – EventPass

## 1. Công nghệ và nguyên tắc

CSDL dùng **Supabase Postgres** theo D-02. Ứng dụng tự quản lý tài khoản: **không dùng `auth.users` của Supabase và không dùng Supabase Auth**. Bật RLS cho các bảng. Server truy cập dữ liệu qua `@supabase/supabase-js` bằng `SUPABASE_SERVICE_ROLE_KEY`; service role bypass RLS nên mọi API vẫn phải xác thực JWT và kiểm tra quyền/phạm vi tổ chức ở server. Không dùng Prisma hoặc SQLite.

## 2. Sơ đồ quan hệ

```mermaid
erDiagram
  organizations ||--o{ users : "quan_ly"
  organizations ||--o{ events : "so_huu"
  users ||--o{ events : "tao"
  events ||--o{ sessions : "co"
  events ||--o{ registrations : "nhan_dang_ky"
  registrations ||--o{ registration_sessions : "chon_phien"
  sessions ||--o{ registration_sessions : "duoc_chon"
  registrations ||--o| tickets : "cap_mot_ve"
  tickets ||--o| checkins : "check_in"
  users ||--o{ checkins : "thuc_hien"
  events ||--o{ feedbacks : "nhan"
  registrations ||--o| feedbacks : "gui"
  events ||--o{ ai_summaries : "tong_hop"
  events ||--o{ email_drafts : "co_nhap_email"
  users ||--o{ email_drafts : "duyet"

  organizations {
    uuid id PK
    text code UK
    text name UK
    text contact_email
    text phone
    text address
    text status
    timestamptz created_at
    timestamptz updated_at
  }
  users {
    uuid id PK
    text email UK
    text password_hash
    text full_name
    text phone
    text role
    uuid organization_id FK
    text status
    integer failed_login_count
    timestamptz locked_until
    timestamptz created_at
    timestamptz updated_at
  }
  events {
    uuid id PK
    uuid organization_id FK
    uuid created_by FK
    text code UK
    text name
    text status
    timestamptz starts_at
    timestamptz ends_at
    integer capacity
    text location
    timestamptz created_at
    timestamptz updated_at
  }
  sessions {
    uuid id PK
    uuid event_id FK
    text name
    text speaker
    timestamptz starts_at
    timestamptz ends_at
  }
  registrations {
    uuid id PK
    uuid event_id FK
    text full_name
    text email
    text phone
    timestamptz created_at
  }
  registration_sessions {
    uuid registration_id PK, FK
    uuid session_id PK, FK
  }
  tickets {
    uuid id PK
    uuid registration_id FK, UK
    text code UK
    timestamptz created_at
  }
  checkins {
    uuid id PK
    uuid ticket_id FK, UK
    uuid checked_in_by FK
    timestamptz checked_in_at
  }
  feedbacks {
    uuid id PK
    uuid event_id FK
    uuid registration_id FK, UK
    integer rating
    text comment
    timestamptz created_at
  }
  ai_summaries {
    uuid id PK
    uuid event_id FK
    jsonb result
    timestamptz generated_at
  }
  email_drafts {
    uuid id PK
    uuid event_id FK
    uuid approved_by FK
    text email_type
    text subject
    text body
    jsonb missing_information
    text status
    timestamptz approved_at
    timestamptz sent_at
  }
```

## 3. Mô tả bảng

| Bảng | Mục đích | Cột chính | Ghi chú thiết kế |
| --- | --- | --- | --- |
| `organizations` (M1) | Danh mục đơn vị tổ chức | `id`, `code`, `name`, thông tin liên hệ, `status`, thời điểm tạo/cập nhật | `code` và `name` duy nhất; trạng thái `ACTIVE`/`INACTIVE`. Không xóa đơn vị đã có sự kiện theo BR-35. |
| `users` (M1) | Tài khoản nội bộ | `id`, `email`, `password_hash`, `full_name`, `phone`, `role`, `organization_id`, trạng thái, số lần đăng nhập sai, thời điểm khóa | `role`: `ADMIN`/`ORGANIZER`/`CHECKIN_STAFF`; `status`: `ACTIVE`/`LOCKED`. Mật khẩu chỉ lưu dạng bcrypt hash. `organization_id` trong SQL FS-M1 chưa ghi `NOT NULL`, trong khi BR-34 yêu cầu mỗi user có một đơn vị: **CẦN XÁC NHẬN** cách xử lý tài khoản ADMIN. |
| `events` (M2) | Sự kiện thuộc một đơn vị | `id`, `organization_id`, `created_by`, `code`, `name`, `status`, thời gian, sức chứa, địa điểm | Trạng thái DRAFT/PUBLISHED/CANCELLED theo BR-08–BR-10, BR-14. Kiểu và tính bắt buộc của các trường ngoài yêu cầu chính: **CẦN XÁC NHẬN với M2**. |
| `sessions` (M2) | Phiên trong sự kiện | `id`, `event_id`, `name`, `speaker`, thời gian bắt đầu/kết thúc | Một sự kiện có nhiều phiên; ràng buộc thời gian theo BR-06, BR-07. Tên cột và trường chi tiết: **CẦN XÁC NHẬN với M2**. |
| `registrations` (M3) | Thông tin đăng ký không cần tài khoản | `id`, `event_id`, `full_name`, `email`, `phone`, `created_at` | Các trường dựa trên BR-29 và US-M3-01. Trạng thái/hủy đăng ký và chính sách lưu dữ liệu: **CẦN XÁC NHẬN với M3**. |
| `registration_sessions` (M3) | Liên kết đăng ký với các phiên đã chọn | `registration_id`, `session_id` | Bảng nối để một đăng ký chọn một hoặc nhiều phiên theo US-M3-01. Quy tắc chống trùng phiên trong cùng đăng ký: **CẦN XÁC NHẬN với M3**. |
| `tickets` (M3) | Vé QR cấp cho đăng ký | `id`, `registration_id`, `code`, `created_at` | Một mã vé duy nhất cho mỗi đăng ký theo BR-18. Trạng thái vé có thể suy ra từ check-in; các trường bổ sung: **CẦN XÁC NHẬN với M3**. |
| `checkins` (M4) | Ghi nhận vé đã check-in | `id`, `ticket_id`, `checked_in_by`, `checked_in_at` | `ticket_id` duy nhất để không check-in cùng vé hai lần theo BR-19. Mô hình sự kiện được giao cho CHECKIN_STAFF: **CẦN XÁC NHẬN với M4**. |
| `feedbacks` (M5) | Phản hồi sau sự kiện | `id`, `event_id`, `registration_id`, `rating`, `comment`, `created_at` | Theo FS-M5/BR-22: vé đã check-in, sự kiện đã kết thúc, gửi một lần; `rating` 1–5. `comment` có bắt buộc hay không: **CẦN XÁC NHẬN**. |
| `ai_summaries` (M5) | Kết quả tổng hợp phản hồi | `id`, `event_id`, `result`, `generated_at` | `result` chứa cấu trúc JSON theo FS-M5; chỉ dựa trên feedback nguồn theo BR-23. Lịch sử/lưu giữ kết quả: **CẦN XÁC NHẬN**. |
| `email_drafts` (M5) | Bản nháp email được AI soạn và duyệt | `id`, `event_id`, người duyệt, loại, tiêu đề, nội dung, thông tin thiếu, trạng thái, thời điểm duyệt/gửi | Luồng DRAFT → APPROVED → SENT theo FS-M5/BR-24. Danh sách người nhận và cấu hình gửi: **CẦN XÁC NHẬN**. |

## 4. Chỉ mục và ràng buộc

- Khóa chính UUID: `id` của mỗi bảng.
- UNIQUE: `users.email`; `organizations.code`; `organizations.name`; `events.code`; `tickets.code`.
- UNIQUE: `tickets.registration_id` để mỗi đăng ký có tối đa một vé; `checkins.ticket_id` để mỗi vé check-in tối đa một lần; `feedbacks.registration_id` để mỗi đăng ký gửi tối đa một feedback.
- UNIQUE khóa kép: `registration_sessions(registration_id, session_id)`.
- Đăng ký trùng email trong cùng sự kiện: BR-17 yêu cầu không phân biệt hoa/thường; nên dùng unique index trên `(event_id, lower(email))`. Cách chuẩn hóa email/collation cụ thể: **CẦN XÁC NHẬN với M3**.
- FK: `users.organization_id → organizations.id`; `events.organization_id → organizations.id`; `events.created_by → users.id`; `sessions.event_id → events.id`; `registrations.event_id → events.id`; bảng nối trỏ tới `registrations` và `sessions`; `tickets.registration_id → registrations.id`; `checkins.ticket_id → tickets.id`; `checkins.checked_in_by → users.id`; `feedbacks` trỏ tới `events` và `registrations`; `ai_summaries.event_id` và `email_drafts.event_id → events.id`; `email_drafts.approved_by → users.id`.
- Cascade phù hợp: xóa đăng ký thì xóa các dòng nối `registration_sessions`; xóa phiên thì xóa dòng nối phiên. Với sự kiện, tổ chức, tài khoản, vé, check-in, feedback và dữ liệu M5 không đặt cascade xóa mặc định vì chính sách lưu trữ/xóa chưa chốt; ưu tiên chặn xóa khi còn dữ liệu liên quan (**CẦN XÁC NHẬN với module sở hữu**).
- Kiểm tra enum/miền giá trị: vai trò, trạng thái tổ chức/tài khoản/sự kiện; `rating` từ 1 đến 5; `starts_at < ends_at`; dung lượng là số nguyên dương. Quy tắc sự kiện/phiên lấy từ BR-03–BR-16.
- Mọi thay đổi schema và chính sách RLS cần được phản ánh trong `supabase/migrations`; schema chi tiết M2/M3/M4/M5 chưa là migration đã duyệt.