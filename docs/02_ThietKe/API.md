# Thiết kế API – EventPass

## 1. Quy ước chung

- API trao đổi JSON, trừ nội dung QR/ảnh nếu sau này có đặc tả riêng. Lỗi có dạng `{ "error": "<thông báo tiếng Việt>" }` theo FS-M1; không trả stack trace hay thông tin bí mật.
- Mã HTTP dùng chung: `400` dữ liệu không hợp lệ; `401` chưa đăng nhập/credential không hợp lệ; `403` không đủ quyền; `404` không tìm thấy; `409` xung đột nghiệp vụ; `500` lỗi hệ thống. FS-M1 còn dùng `423` cho khóa tạm thời và `201` khi tạo thành công.
- M1 tự xác thực bằng JWT HS256 do `jose` ký, đặt trong cookie `eventpass_token`; mật khẩu hash bằng `bcryptjs`. Không dùng Supabase Auth. Cookie cần `HttpOnly`, `SameSite=Lax`, `Secure` trên HTTPS và được xóa khi logout.
- Middleware/route handler xác minh token, vai trò và phạm vi tổ chức. API dùng `@supabase/supabase-js` server-side với `SUPABASE_SERVICE_ROLE_KEY`; key không được gửi xuống trình duyệt.
- Route M2/M3/M4 chưa có FS đầy đủ nên được ghi **Dự kiến – chờ US/FS**. Route M5 lấy từ mục 7 FS-M5, trạng thái **đề xuất – cần xác nhận**.

## 2. Bảng tổng hợp API

| Method | Đường dẫn | Mô tả | Quyền | Module |
| --- | --- | --- | --- | --- |
| POST | `/api/auth/login` | Đăng nhập, phát cookie JWT | Công khai | M1 |
| POST | `/api/auth/logout` | Xóa cookie phiên | Đã đăng nhập | M1 |
| GET | `/api/auth/me` | Lấy thông tin tài khoản hiện tại | Đã đăng nhập | M1 |
| GET | `/api/users` | Danh sách người dùng | ADMIN | M1 |
| POST | `/api/users` | Tạo tài khoản và gán vai trò/đơn vị | ADMIN | M1 |
| GET | `/api/users/:id` | Chi tiết người dùng | ADMIN | M1 |
| PATCH | `/api/users/:id` | Cập nhật người dùng | ADMIN | M1 |
| PATCH | `/api/users/:id/status` | Đổi trạng thái tài khoản | ADMIN | M1 |
| GET | `/api/organizations` | Danh sách đơn vị; ORGANIZER chỉ xem đơn vị mình | ADMIN, ORGANIZER | M1 |
| POST | `/api/organizations` | Tạo đơn vị tổ chức | ADMIN | M1 |
| GET | `/api/organizations/:id` | Chi tiết đơn vị | ADMIN | M1 |
| PATCH | `/api/organizations/:id` | Cập nhật đơn vị | ADMIN | M1 |
| DELETE | `/api/organizations/:id` | Xóa đơn vị nếu không bị ràng buộc nghiệp vụ | ADMIN | M1 |
| POST | `/api/events` | Tạo sự kiện | ORGANIZER trong đơn vị; ADMIN cần xác nhận | M2 – Dự kiến – chờ FS |
| GET | `/api/events` | Danh sách/tìm sự kiện | ORGANIZER trong đơn vị; quyền khác cần xác nhận | M2 – Dự kiến – chờ FS |
| GET | `/api/events/:eventId` | Chi tiết sự kiện và phiên | ORGANIZER trong đơn vị; quyền khác cần xác nhận | M2 – Dự kiến – chờ FS |
| PATCH | `/api/events/:eventId` | Cập nhật thông tin sự kiện | ORGANIZER trong đơn vị | M2 – Dự kiến – chờ FS |
| PATCH | `/api/events/:eventId/status` | Công bố/hủy sự kiện | ORGANIZER trong đơn vị | M2 – Dự kiến – chờ FS |
| POST | `/api/events/:eventId/sessions` | Thêm phiên | ORGANIZER trong đơn vị | M2 – Dự kiến – chờ FS |
| PATCH | `/api/sessions/:sessionId` | Cập nhật phiên | ORGANIZER trong đơn vị | M2 – Dự kiến – chờ FS |
| DELETE | `/api/sessions/:sessionId` | Xóa phiên theo BR-13 | ORGANIZER trong đơn vị | M2 – Dự kiến – chờ FS |
| GET | `/api/public/events` | Danh sách sự kiện đã công bố | Công khai | M3 – Dự kiến – chờ FS |
| GET | `/api/public/events/:eventId` | Chi tiết sự kiện và phiên để đăng ký | Công khai | M3 – Dự kiến – chờ FS |
| POST | `/api/events/:eventId/registrations` | Đăng ký, chọn phiên và cấp vé | Công khai; kiểm tra dữ liệu theo BR-15–BR-18, BR-29 | M3 – Dự kiến – chờ FS |
| GET | `/api/tickets/lookup` | Tra cứu vé bằng email hoặc mã vé | Công khai; xác minh thông tin tra cứu | M3 – Dự kiến – chờ FS |
| GET | `/api/events/:eventId/registrations` | Danh sách đăng ký theo sự kiện | ORGANIZER đúng đơn vị | M3 – Dự kiến – chờ FS |
| POST | `/api/events/:eventId/checkins/scan` | Quét/ghi nhận check-in bằng mã vé | CHECKIN_STAFF được giao sự kiện; ORGANIZER/ADMIN theo quyền đã xác nhận | M4 – Dự kiến – chờ US/FS |
| POST | `/api/events/:eventId/checkins/resolve` | Tra cứu/xử lý vé lỗi để hỗ trợ check-in | CHECKIN_STAFF được giao sự kiện | M4 – Dự kiến – chờ US/FS |
| GET | `/api/events/:eventId/checkins` | Danh sách check-in của sự kiện | ORGANIZER/ADMIN trong đơn vị; CHECKIN_STAFF theo sự kiện được giao | M4 – Dự kiến – chờ US/FS |
| GET | `/api/events/:eventId/report` | Báo cáo đăng ký, tham dự và vắng mặt | ORGANIZER/ADMIN trong đơn vị | M4 – Dự kiến – chờ US/FS |
| POST | `/api/events/:eventId/feedback` | Gửi feedback, xác minh vé/check-in | Người tham dự có vé đủ điều kiện | M5 – Đề xuất theo FS-M5 |
| GET | `/api/events/:eventId/feedback` | Lấy feedback theo quyền sự kiện | ORGANIZER đúng đơn vị | M5 – Đề xuất theo FS-M5 |
| POST | `/api/events/:eventId/ai-summary` | Sinh tổng hợp từ feedback | ORGANIZER đúng đơn vị | M5 – Đề xuất theo FS-M5 |
| POST | `/api/events/:eventId/email-drafts` | Sinh bản nháp email | ORGANIZER đúng đơn vị | M5 – Đề xuất theo FS-M5 |
| PATCH | `/api/email-drafts/:draftId` | Sửa nháp; xóa trạng thái duyệt cũ | ORGANIZER đúng đơn vị | M5 – Đề xuất theo FS-M5 |
| POST | `/api/email-drafts/:draftId/approve` | Duyệt bản nháp | ORGANIZER đúng đơn vị | M5 – Đề xuất theo FS-M5 |
| POST | `/api/email-drafts/:draftId/send` | Gửi bản nháp đã duyệt | ORGANIZER đúng đơn vị | M5 – Đề xuất theo FS-M5 |

**Phân quyền M4:** ORGANIZER/ADMIN xem báo cáo trong đơn vị mình theo BR-38. CHECKIN_STAFF chỉ thực hiện check-in cho sự kiện được giao; mô hình lưu phân công sự kiện chưa có trong nguồn hiện tại, **CẦN XÁC NHẬN với M4**. API check-in không được mở cho CHECKIN_STAFF truy cập báo cáo ngoài quyền.

## 3. Chi tiết một số API chính

### POST `/api/auth/login` (M1)

Request:
```json
{
  "email": "admin@eventpass.local",
  "password": "<mat-khau-demo>"
}
```

Response `200 OK` (cookie `eventpass_token` được đặt qua `Set-Cookie`):
```json
{
  "user": {
    "id": "<uuid>",
    "email": "admin@eventpass.local",
    "full_name": "Quản trị viên",
    "role": "ADMIN",
    "organization_id": "<uuid>"
  }
}
```

Lỗi theo FS-M1: sai thông tin `401` với `{ "error": "Email hoặc mật khẩu không đúng" }`; đang bị khóa `423`; tài khoản khóa/ngừng hoạt động `403`. `organization_id` ADMIN nullable hay bắt buộc cần làm rõ theo BR-34 và schema FS-M1.

### GET `/api/users` và POST `/api/users` (M1)

`GET` trả danh sách cho ADMIN, không trả `password_hash`:
```json
{
  "users": [
    {
      "id": "<uuid>",
      "email": "organizer1@eventpass.local",
      "full_name": "Người dùng mẫu",
      "role": "ORGANIZER",
      "organization_id": "<uuid>",
      "status": "ACTIVE"
    }
  ]
}
```

`POST` request:
```json
{
  "email": "organizer2@eventpass.local",
  "password": "<mat-khau-dat-quy-tac>",
  "full_name": "Người dùng mẫu 2",
  "phone": "",
  "role": "ORGANIZER",
  "organization_id": "<uuid>"
}
```

Thành công `201 Created`; email trùng `409` `{ "error": "Email đã được sử dụng" }`; mật khẩu không đạt BR-32 `400` `{ "error": "Mật khẩu tối thiểu 8 ký tự, gồm cả chữ và số" }`.

### GET `/api/organizations` và POST `/api/organizations` (M1)

`GET` cho ADMIN xem danh sách, ORGANIZER chỉ xem dữ liệu đơn vị mình:
```json
{ "organizations": [{ "id": "<uuid>", "code": "EVT-HN", "name": "EventPass Hà Nội", "status": "ACTIVE" }] }
```

`POST` request (ADMIN):
```json
{
  "code": "EVT-DN",
  "name": "EventPass Đà Nẵng",
  "contact_email": "contact@example.com",
  "phone": "",
  "address": ""
}
```

Thành công `201 Created`. Trùng tên trả `409` `{ "error": "Tên đơn vị đã tồn tại. Vui lòng nhập tên khác." }`. Các lỗi validate khác dùng thông báo AC/FS-M1.

### POST `/api/events/:eventId/checkins/scan` (M4 – dự kiến)

Request dự kiến:
```json
{ "ticket_code": "<ma-ve>" }
```

Response dự kiến:
```json
{ "checkin": { "ticket_code": "<ma-ve>", "checked_in_at": "<ISO-8601>", "result": "SUCCESS" } }
```

Đường dẫn và response cần xác nhận khi có US/FS-M4. Cần từ chối vé không hợp lệ, vé sai sự kiện hoặc đã check-in theo BR-19, BR-20, BR-28.

### GET `/api/events/:eventId/report` (M4 – dự kiến)

Response dự kiến:
```json
{
  "event_id": "<uuid>",
  "registered_count": "<so-luong-tu-du-lieu>",
  "checked_in_count": "<so-luong-tu-du-lieu>",
  "absent_count": "<so-luong-tu-du-lieu>",
  "absence_rate": "<tinh-theo-BR-21>"
}
```

Chỉ ORGANIZER/ADMIN được xem báo cáo sự kiện thuộc đơn vị mình theo BR-38. Công thức và cách biểu diễn khi không có đăng ký theo BR-21; response schema còn **CẦN XÁC NHẬN với M4**.

## 4. Căn cứ và trạng thái

- M1: REQ-01–REQ-04, US-M1-01–US-M1-04, FS-M1; đường dẫn và thông báo lỗi lấy theo FS-M1.
- M2: US-M2-01–US-M2-04 và REQ-05–REQ-16; route đang dự kiến vì chưa có FS-M2 trong tài liệu đã đọc.
- M3: US-M3-01–US-M3-04 và REQ-17–REQ-20; route đang dự kiến vì chưa có FS-M3 trong tài liệu đã đọc.
- M4: REQ-21–REQ-23; endpoint và schema đang **CẦN XÁC NHẬN** do chưa có US/FS-M4 trong nguồn đã đọc.
- M5: REQ-24–REQ-27, BR-22–BR-24, endpoint ở FS-M5 mục 7 là đề xuất, chưa có trong source ZIP theo chính FS-M5.