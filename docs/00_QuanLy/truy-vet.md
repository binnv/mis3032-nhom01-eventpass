# Bảng truy vết REQ → User Story → Màn hình/API → Test

Người viết: Nguyễn Văn Bin (VT1 – PM). M1 do Bin phụ trách; M4 chuyển từ Huân sang Bin từ 24/12/2026 (D-05). BC1 chưa code; cột kết quả test điền ở BC2. Các chỗ M2/M3/M5 chưa có FS/TC thì ghi rõ 'Dự kiến – chờ FS/TC'.

## M1 – Đăng nhập, người dùng, phân quyền, đơn vị tổ chức

| REQ | User Story | Màn hình / API | Business Rule | Test case dự kiến | Kết quả |
| --- | --- | --- | --- | --- | --- |
| REQ-01 | US-M1-03 | requireRole; trang 403 | BR-38, BR-25 | TC-M1-08, TC-M1-09 | Chưa chạy (BC2) |
| REQ-02 | US-M1-01 | POST /api/auth/login, /logout, GET /api/auth/me; Đăng nhập | BR-33, BR-37 | TC-M1-01..03 | Chưa chạy (BC2) |
| REQ-03 | US-M1-02 | GET/POST /api/users, GET/PATCH /api/users/:id, PATCH /api/users/:id/status; Người dùng + Tạo/Sửa | BR-32, BR-26 | TC-M1-04..07 | Chưa chạy (BC2) |
| REQ-04 | US-M1-04 | GET/POST /api/organizations, GET/PATCH/DELETE /api/organizations/:id; Đơn vị tổ chức | BR-35, BR-36 | TC-M1-10..13 | Chưa chạy (BC2) |

## M2 – Sự kiện và phiên

| REQ | User Story | Màn hình / API | Business Rule | Test case dự kiến | Kết quả |
| --- | --- | --- | --- | --- | --- |
| REQ-05 | US-M2-01 | POST /api/events; Tạo sự kiện | BR-08, BR-11, BR-31 | TC-M2 dự kiến | Dự kiến – chờ FS/TC |
| REQ-06 | US-M2-02 | GET /api/events; Danh sách sự kiện | BR-38 | TC-M2 dự kiến | Dự kiến – chờ FS/TC |
| REQ-07 | US-M2-02 | GET /api/events; Tìm theo tên hoặc mã sự kiện | — | TC-M2 dự kiến | Dự kiến – chờ FS/TC |
| REQ-08 | US-M2-02 | GET /api/events/:eventId; Chi tiết sự kiện và phiên | BR-38 | TC-M2 dự kiến | Dự kiến – chờ FS/TC |
| REQ-09 | US-M2-01 | PATCH /api/events/:eventId; Cập nhật sự kiện | BR-10, BR-12, BR-14 | TC-M2 dự kiến | Dự kiến – chờ FS/TC |
| REQ-10 | US-M2-04 | PATCH /api/events/:eventId/status; Hủy sự kiện | BR-10, BR-27 | TC-M2 dự kiến | Dự kiến – chờ FS/TC |
| REQ-11 | US-M2-03 | POST /api/events/:eventId/sessions; Thêm phiên | BR-05, BR-06, BR-07 | TC-M2 dự kiến | Dự kiến – chờ FS/TC |
| REQ-12 | US-M2-03 | PATCH /api/sessions/:sessionId; Cập nhật phiên | BR-06, BR-07, BR-12 | TC-M2 dự kiến | Dự kiến – chờ FS/TC |
| REQ-13 | US-M2-03 | DELETE /api/sessions/:sessionId; Xóa phiên | BR-13 | TC-M2 dự kiến | Dự kiến – chờ FS/TC |
| REQ-14 | US-M2-04 | PATCH /api/events/:eventId/status; Quản lý DRAFT/PUBLISHED/CANCELLED | BR-08, BR-09, BR-10, BR-27 | TC-M2 dự kiến | Dự kiến – chờ FS/TC |
| REQ-15 | US-M2-01, US-M2-03, US-M2-04 | POST/PATCH /api/events, /api/events/:eventId/sessions; Validate sự kiện và phiên | BR-03, BR-04, BR-05, BR-06, BR-07, BR-14, BR-15, BR-16 | TC-M2 dự kiến | Dự kiến – chờ FS/TC |
| REQ-16 | US-M2-01 | POST /api/events; Gắn sự kiện với đơn vị tổ chức | BR-31, BR-38 | TC-M2 dự kiến | Dự kiến – chờ FS/TC |

## M3 – Đăng ký và vé QR

| REQ | User Story | Màn hình / API | Business Rule | Test case dự kiến | Kết quả |
| --- | --- | --- | --- | --- | --- |
| REQ-17 | US-M3-01 | GET /api/public/events, GET /api/public/events/:eventId; Danh sách/chi tiết sự kiện đã công bố và phiên | BR-09, BR-10 | TC-M3 dự kiến | Dự kiến – chờ FS/TC |
| REQ-18 | US-M3-01 | POST /api/events/:eventId/registrations; Đăng ký không cần tài khoản | BR-15, BR-16, BR-17, BR-29 | TC-M3 dự kiến | Dự kiến – chờ FS/TC |
| REQ-19 | US-M3-02, US-M3-03 | POST /api/events/:eventId/registrations, GET /api/tickets/lookup; Phát hành và tra cứu vé QR | BR-18, BR-39 | TC-M3 dự kiến | Dự kiến – chờ FS/TC |
| REQ-20 | US-M3-04 | GET /api/events/:eventId/registrations; Danh sách đăng ký theo sự kiện | BR-19, BR-38 | TC-M3 dự kiến | Dự kiến – chờ FS/TC |

## M4 – Check-in và báo cáo

| REQ | User Story | Màn hình / API | Business Rule | Test case dự kiến | Kết quả |
| --- | --- | --- | --- | --- | --- |
| REQ-21 | US-M4-01 | POST /api/events/:eventId/checkins/scan; Quét QR, Kết quả check-in | BR-19, BR-20, BR-28, BR-38 | TC-M4 dự kiến | Chưa chạy (BC2) |
| REQ-22 | US-M4-02 | POST /api/events/:eventId/checkins/resolve; Nhập mã thủ công | BR-19, BR-20, BR-28, BR-38 | TC-M4 dự kiến | Chưa chạy (BC2) |
| REQ-21, REQ-22 | US-M4-03 | GET /api/events/:eventId/checkins; Danh sách check-in | BR-19, BR-20, BR-38 | TC-M4 dự kiến | Chưa chạy (BC2) |
| REQ-23 | US-M4-04 | GET /api/events/:eventId/report; Báo cáo tham dự | BR-21, BR-38 | TC-M4 dự kiến | Chưa chạy (BC2) |

## M5 – Phản hồi, AI và email

| REQ | User Story | Màn hình / API | Business Rule | Test case dự kiến | Kết quả |
| --- | --- | --- | --- | --- | --- |
| REQ-24 | US-M5-01 | POST /api/events/:eventId/feedback; Gửi phản hồi sau sự kiện | BR-22 | TC-M5 dự kiến | Dự kiến – chờ FS/TC |
| REQ-25 | US-M5-02 | POST /api/events/:eventId/ai-summary; AI tổng hợp phản hồi | BR-23 | TC-M5 dự kiến | Dự kiến – chờ FS/TC |
| REQ-26 | US-M5-03 | POST /api/events/:eventId/email-drafts; AI soạn nháp email | BR-24 | TC-M5 dự kiến | Dự kiến – chờ FS/TC |
| REQ-27 | US-M5-04 | PATCH /api/email-drafts/:draftId, POST /api/email-drafts/:draftId/approve, POST /api/email-drafts/:draftId/send; Duyệt, sửa và gửi email | BR-24 | TC-M5 dự kiến | Dự kiến – chờ FS/TC |