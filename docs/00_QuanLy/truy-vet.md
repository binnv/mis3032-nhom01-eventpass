# Bảng truy vết M1

Ghi chú: M4 chuyển từ Huân sang Bin từ 24/12/2026 (D-05).


| REQ | User Story | Màn hình / API | Business Rule | Test case dự kiến | Kết quả |
| --- | --- | --- | --- | --- | --- |
| REQ-01 | US-M1-03 | requireRole; trang 403 | BR-38, BR-25 | TC-M1-08, TC-M1-09 | Chưa chạy (BC2) |
| REQ-02 | US-M1-01 | POST /api/auth/login, /logout, GET /api/auth/me; Đăng nhập | BR-33, BR-37 | TC-M1-01..03 | Chưa chạy (BC2) |
| REQ-03 | US-M1-02 | GET/POST /api/users, GET/PATCH /api/users/:id, PATCH /api/users/:id/status; Người dùng + Tạo/Sửa | BR-32, BR-26 | TC-M1-04..07 | Chưa chạy (BC2) |
| REQ-04 | US-M1-04 | GET/POST /api/organizations, GET/PATCH/DELETE /api/organizations/:id; Đơn vị tổ chức | BR-35, BR-36 | TC-M1-10..13 | Chưa chạy (BC2) |

| REQ-21 | US-M4-01, US-M4-02 | POST /api/events/:eventId/checkins/scan, /api/events/:eventId/checkins/resolve; Quét QR, Nhập mã thủ công | BR-19, BR-20, BR-28, BR-38 | TC-M4 dự kiến | Chưa chạy (BC2) |
| REQ-22 | US-M4-01, US-M4-02 | POST /api/events/:eventId/checkins/scan, /api/events/:eventId/checkins/resolve | BR-19, BR-20 | TC-M4 dự kiến | Chưa chạy (BC2) |
| REQ-23 | US-M4-04 | GET /api/events/:eventId/report | BR-21, BR-38 | TC-M4 dự kiến | Chưa chạy (BC2) |
| REQ-21, REQ-22 | US-M4-03 | GET /api/events/:eventId/checkins | BR-19, BR-38 | TC-M4 dự kiến | Chưa chạy (BC2) |
Ghi chú: M1 chưa code trong BC1; điền kết quả khi code BC2.