# Hiểu bài toán – Nguyễn Văn Bin

**Phân công:** VT1 – PM (M1); kiêm VT4 – Backend + DevOps và M4 từ 24/12/2026 theo D-05.

## Phần 1: M1 – Đăng nhập, người dùng, phân quyền, đơn vị tổ chức

### Doanh nghiệp đang đau ở đâu

- EventPass tổ chức khoảng 4 hội thảo mỗi tháng và hiện nhận đăng ký bằng Google Form (thông tin từ đề bài).
- Danh sách đăng ký có thể nằm rải rác ở nhiều Form và Sheet, khó tổng hợp và dễ trùng lặp; đây là giả định của nhóm, CẦN XÁC NHẬN với doanh nghiệp.
- Chưa có cơ chế quản lý tài khoản và quyền truy cập thống nhất được xác nhận. Nhận định rằng người có đường dẫn Sheet có thể xem hoặc sửa dữ liệu là giả định của nhóm, CẦN XÁC NHẬN.

### M1 giải quyết gì

- Quản lý đăng nhập và tài khoản cho ba vai trò nội bộ: `ADMIN`, `ORGANIZER`, `CHECKIN_STAFF`.
- Cho `ADMIN` tạo và quản lý user, gán vai trò và đơn vị tổ chức; kiểm soát quyền truy cập theo vai trò và phạm vi đơn vị.
- Quản lý danh mục đơn vị tổ chức, gồm trạng thái hoạt động và quy tắc không xóa đơn vị đã có sự kiện.
- Người tham dự không cần tài khoản nội bộ; họ đăng ký qua trang công khai thuộc M3.

### Ai dùng M1

- `ADMIN`: quản lý tài khoản, vai trò và đơn vị tổ chức.
- `ORGANIZER`: đăng nhập để sử dụng phần việc được phân quyền trong đơn vị mình.
- `CHECKIN_STAFF`: đăng nhập để sử dụng phần việc được phân quyền cho nhân viên check-in.
- Người tham dự không dùng tài khoản M1.

### Đo thành công bằng gì

- Bộ test phân quyền không để lọt trường hợp truy cập sai quyền; đây là mục tiêu MT-05 của nhóm.
- Đăng nhập hợp lệ chuyển người dùng đến trang chủ theo vai trò theo US-M1-01.
- Trong BC2, nhóm đặt mục tiêu có tối thiểu 8 test case cho M1; đây là mục tiêu kiểm thử của nhóm, chưa phải kết quả đã đo.

## Phần 2: M4 – Check-in và báo cáo

### Vấn đề hiện tại

- Theo giả định của nhóm, check-in bằng danh sách giấy có thể chậm và dễ sai; thời gian hiện tại chưa được doanh nghiệp xác nhận.
- Chưa có báo cáo tham dự nhanh gồm số đăng ký, số đã check-in và tỉ lệ vắng; hiện trạng cụ thể CẦN XÁC NHẬN.

### M4 giải quyết gì

- Quét vé QR tại cửa để ghi nhận check-in.
- Khi QR lỗi, nhập mã vé hoặc tra cứu đăng ký để xác minh trước khi check-in.
- Xem danh sách check-in theo sự kiện trong phạm vi quyền.
- Xem báo cáo tổng đăng ký, số đã check-in và tỉ lệ vắng sau khi kết thúc check-in.

### Ai dùng M4

- `CHECKIN_STAFF`: quét QR hoặc nhập mã/tra cứu vé để check-in sự kiện được giao.
- `ORGANIZER`: xem danh sách check-in và báo cáo của sự kiện thuộc đơn vị mình.
- `ADMIN`: xem danh sách và báo cáo toàn hệ thống theo FS-M4.

### Đo thành công bằng gì

- Mục tiêu thời gian check-in QR dưới 15 giây/người theo project-context và MT-01; cần kiểm thử để xác nhận.
- Báo cáo có trong dưới 5 phút sau khi kết thúc check-in theo project-context và MT-03; cần kiểm thử để xác nhận.
- Không tạo check-in trùng cho cùng một vé theo BR-19.
- Tỉ lệ vắng tính theo BR-21: `(đăng ký − check-in) / đăng ký`; nếu có 0 đăng ký thì hiển thị “Chưa có dữ liệu”.
