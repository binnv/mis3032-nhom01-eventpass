# Danh sách Requirements

Người viết: Nguyễn Đăng An (BA). Phiên bản 22/12/2026.

## Yêu cầu chức năng

| Mã | Requirement | Ưu tiên | Module | Nguồn | User Story |
| --- | --- | --- | --- | --- | --- |
| REQ-01 | Chỉ người dùng được phân quyền mới được thao tác quản lý | Cao | M1 | Quản trị hệ thống (giả định) | US-M1-03 |
| REQ-02 | Người dùng đăng nhập và đăng xuất | Cao | M1 | Đề bài | US-M1-01 |
| REQ-03 | Quản trị hệ thống tạo người dùng và gán vai trò | Cao | M1 | Đề bài | US-M1-02 |
| REQ-04 | Quản trị hệ thống quản lý đơn vị tổ chức | Cao | M1 | Đề bài | US-M1-04 |
| REQ-05 | Cho phép người dùng có quyền tạo sự kiện với thông tin cơ bản | Cao | M2 | Đề bài | US-M2-01 |
| REQ-06 | Hiển thị danh sách sự kiện | Cao | M2 | Ban tổ chức (giả định) | US-M2-02 |
| REQ-07 | Tìm kiếm sự kiện theo tên hoặc mã sự kiện | Trung bình | M2 | Ban tổ chức (giả định) | US-M2-02 |
| REQ-08 | Xem thông tin chi tiết sự kiện và các phiên | Cao | M2 | Ban tổ chức (giả định) | US-M2-02 |
| REQ-09 | Cho phép cập nhật thông tin sự kiện chưa bị hủy | Cao | M2 | Ban tổ chức (giả định) | US-M2-01 |
| REQ-10 | Cho phép hủy sự kiện | Cao | M2 | Ban tổ chức (giả định) | US-M2-04 |
| REQ-11 | Cho phép thêm phiên vào sự kiện | Cao | M2 | Đề bài | US-M2-03 |
| REQ-12 | Cho phép cập nhật thông tin phiên | Cao | M2 | Ban tổ chức (giả định) | US-M2-03 |
| REQ-13 | Cho phép xóa phiên, trừ phiên cuối cùng của sự kiện đã công bố | Trung bình | M2 | Ban tổ chức (giả định) | US-M2-03 |
| REQ-14 | Quản lý trạng thái DRAFT, PUBLISHED, CANCELLED | Cao | M2 | Ban tổ chức (giả định) | US-M2-04 |
| REQ-15 | Kiểm tra dữ liệu sự kiện và phiên trước khi lưu/công bố | Cao | M2 | Ban tổ chức (giả định) | US-M2-01, US-M2-03, US-M2-04 |
| REQ-16 | Mỗi sự kiện được gắn với một đơn vị tổ chức | Trung bình | M2 | Ban tổ chức (giả định) | US-M2-01 |
| REQ-17 | Người tham dự xem sự kiện đã công bố | Cao | M3 | Người tham dự (giả định) | Chưa có |
| REQ-18 | Người tham dự đăng ký sự kiện bằng họ tên và email, không cần tài khoản | Cao | M3 | Đề bài | Chưa có |
| REQ-19 | Hệ thống cấp vé QR duy nhất và cho phép tra cứu lại vé đã đăng ký | Cao | M3 | Đề bài | Chưa có |
| REQ-20 | Ban tổ chức xem danh sách đăng ký của sự kiện | Cao | M3 | Ban tổ chức (giả định) | Chưa có |
| REQ-21 | Nhân viên check-in quét vé QR, mục tiêu dưới 15 giây/người | Cao | M4 | Đề bài | Chưa có |
| REQ-22 | Nhân viên check-in xử lý vé lỗi bằng cách tra cứu đăng ký | Trung bình | M4 | NV check-in (giả định) | Chưa có |
| REQ-23 | Xem báo cáo số đăng ký, số tham dự và tỉ lệ vắng | Cao | M4 | Đề bài | Chưa có |
| REQ-24 | Người tham dự gửi phản hồi sau sự kiện | Cao | M5 | Người tham dự (giả định) | Chưa có |
| REQ-25 | AI tổng hợp phản hồi của một sự kiện, mục tiêu dưới 10 phút | Cao | M5 | Đề bài | Chưa có |
| REQ-26 | AI soạn nháp email truyền thông | Cao | M5 | Đề bài | Chưa có |
| REQ-27 | Ban tổ chức duyệt, sửa và gửi email truyền thông | Trung bình | M5 | Ban tổ chức (giả định) | Chưa có |

## Yêu cầu phi chức năng

| Mã | Yêu cầu | Cách kiểm tra |
| --- | --- | --- |
| NFR-01 | Toàn bộ nhãn, nút và thông báo dùng tiếng Việt có dấu | Rà soát từng màn hình |
| NFR-02 | Dùng được trên máy tính và điện thoại, không tràn ngang ở bề rộng 390px | Thử trên trình duyệt ở 390px |
| NFR-03 | Mỗi thao tác lưu có thông báo thành công hoặc lỗi bằng tiếng Việt | Thử dữ liệu đúng và sai |
| NFR-04 | Dữ liệu không hợp lệ bị từ chối ở cả giao diện và server | Gửi dữ liệu sai qua API |
| NFR-05 | Khi AI lỗi hoặc không có dữ liệu, hệ thống báo rõ và cho làm thủ công | Tắt khóa API, thử lại chức năng M5 |
| NFR-06 | Không lưu API key, mật khẩu trong repo | Kiểm tra .gitignore và lịch sử commit |
