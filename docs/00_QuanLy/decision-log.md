# Nhật ký quyết định (Decision Log)

| Mã | Ngày | Quyết định | Lý do | Phương án đã loại | Người quyết |
| --- | --- | --- | --- | --- | --- |
| D-01 | 20/12/2026 | Đổi vai trò: Bin VT1, An VT2, Cơ VT3, Huân VT4, Đạt VT5 | [Bin điền lý do thật mà nhóm đã thống nhất] | Giữ danh sách dự kiến ban đầu (Huân VT1, An VT2, Cơ VT3, Bin VT4, Đạt VT5) | Cả nhóm |
| D-02 | 22/12/2026 | Next.js + Supabase (PostgreSQL, Auth, Storage); deploy Vercel | Giống bài mẫu giảng viên đưa; chạy được ngay không cần cài CSDL | Next.js + Prisma; SQLite/PostgreSQL | Huân (VT4) – cả nhóm thống nhất |
| D-03 | 23/12/2026 | Tách mockup-M1.md và prototype-m1.html vào thư mục riêng docs/02_ThietKe/M1/ | Tránh lẫn với design-system và prototype chung/M3 của VT3; giữ gọn docs/02_ThietKe; thuận tiện gộp giao diện ở BC2 | Để chung thư mục docs/02_ThietKe cùng cấp với file của VT3; hoặc gộp ngay vào prototype.md chung | Bin (VT1) – thống nhất với Cơ (VT3) |
| D-04 | 24/12/2026 | Mockup M1 dùng ảnh Figma/Drive, bỏ HTML rời | Dùng ảnh mockup M1 trong tài liệu và báo cáo | Tiếp tục giữ prototype HTML rời | Cơ đề xuất, Bin thực hiện |
| D-05 | 24/12/2026 | Huân (VT4, M4) ngừng tham gia từ 24/12/2026; Bin (VT1) kiêm nhiệm VT4 – Backend + DevOps và module M4 – Check-in và báo cáo | Huân không tiếp tục tham gia; cần giữ tiến độ BC1/BC2; đã thông báo giảng viên và nhóm | Chờ Huân; dồn M4 sang BC2; để trống phần VT4 | Cả nhóm thống nhất (Bin ghi) |
| D-06 | 24/12/2026 | ADMIN không trực tiếp check-in, chỉ xem danh sách/báo cáo; CHECKIN_STAFF check-in sự kiện được giao | Phân định quyền vận hành check-in và quyền xem; chờ BA xác nhận | CẦN BA XÁC NHẬN | Bin (kiêm VT4) – đề xuất, chờ BA xác nhận |
| D-07 | 24/12/2026 | Dùng bảng phân công event_staff (event_id, user_id) cho CHECKIN_STAFF (v1) | Lưu sự kiện được giao để giới hạn check-in; chờ BA xác nhận | CẦN BA XÁC NHẬN | Bin (kiêm VT4) – đề xuất, chờ BA xác nhận |
| D-08 | 24/12/2026 | ADMIN có organization_id = null; BR-34 áp dụng cho ORGANIZER/CHECKIN_STAFF | Tách tài khoản quản trị toàn hệ thống khỏi user gắn đơn vị; chờ BA xác nhận | CẦN BA XÁC NHẬN | Bin (kiêm VT4) – đề xuất, chờ BA xác nhận |
| D-09 | 24/12/2026 | Mockup M4 dùng ảnh Drive/Figma; đủ 5 ảnh đã lưu trong repo, bỏ HTML tạm | Theo hướng Cơ đề xuất; ảnh mockup đã được nhúng vào docs/02_ThietKe/M4/mockup-M4.md | Tiếp tục dùng HTML tạm trong docs/02_ThietKe/M4/ | Bin (kiêm VT4) – theo hướng Cơ đề xuất |
| D-10 | 24/12/2026 | Chốt mapping M4 theo user-stories.md của BA (US-M4-01..03 khớp REQ-21..23); bỏ file user-stories-M4.md trùng; màn Danh sách check-in là màn hình phụ trợ | Khớp 3 REQ M4 của BA và file tổng hợp user-stories.md; tránh trùng mã US-M4-04 | Giữ 4 story như bản nháp FS-M4 cũ | Bin (VT1, kiêm VT4) |
