# Hiểu bài toán – Bin (VT1 – PM, module M1)

> Số liệu đánh dấu CẦN XÁC NHẬN là giả định của nhóm, chưa có xác nhận từ doanh nghiệp.

## 1. Doanh nghiệp đang đau ở đâu

EventPass tổ chức khoảng 4 hội thảo mỗi tháng và nhận đăng ký bằng Google Form. Dữ liệu nằm rải rác trong nhiều Form và Sheet, nên:

- Khó tổng hợp số người đăng ký, dễ trùng, và mất thời gian đối chiếu khi sự kiện diễn ra (CẦN XÁC NHẬN: số giờ tổng hợp mỗi sự kiện).
- Ai có đường dẫn Sheet là xem và sửa được; không phân biệt được ai được làm gì, và không biết ai đã sửa dữ liệu (CẦN XÁC NHẬN).
- Khi nhiều đơn vị cùng tổ chức sự kiện, dữ liệu của đơn vị này dễ bị đơn vị khác nhìn thấy hoặc sửa nhầm (CẦN XÁC NHẬN).

## 2. Phần mình giải quyết (M1)

Mình phụ trách nền tảng tài khoản của cả hệ thống: đăng nhập, quản lý người dùng, phân quyền theo vai trò và quản lý danh mục đơn vị tổ chức. Nhờ M1:

- Mỗi người chỉ vào được chức năng đúng với vai trò của mình.
- Ban tổ chức của đơn vị nào chỉ thấy và sửa sự kiện của đơn vị đó.
- Mọi module khác (M2 đến M5) dùng chung phiên đăng nhập và quyền do M1 cung cấp, nên M1 phải xong sớm để cả nhóm không bị chặn.

## 3. Ai dùng

| Người dùng | Việc chính với M1 |
| --- | --- |
| Quản trị hệ thống | Tạo tài khoản, gán vai trò và đơn vị, khóa/mở tài khoản, quản lý danh mục đơn vị tổ chức |
| Ban tổ chức | Đăng nhập và chỉ làm việc trong đơn vị của mình |
| Nhân viên check-in | Đăng nhập và chỉ vào chức năng quét vé cho sự kiện được giao |

Người tham dự không cần tài khoản (đăng ký qua trang công khai ở M3).

## 4. Đo thành công bằng gì

| Chỉ số | Hiện tại | Đích | Cách đo |
| --- | --- | --- | --- |
| Truy cập sai quyền lọt qua | Chưa kiểm soát (CẦN XÁC NHẬN) | 0 trường hợp trong bộ test phân quyền | Test case trả 403 đúng cho từng vai trò (US-M1-03) |
| Đăng nhập đúng đến trang chủ | — | Dưới 3 giây | Đo khi test (US-M1-01 AC1) |
| Tài khoản bị khóa sau 5 lần sai liên tiếp | Không có | 100% trường hợp | Test case BR-M1-02 |
| Thời gian quản trị tạo 1 tài khoản mới | Chưa đo (CẦN XÁC NHẬN) | Dưới 1 phút | Bấm giờ khi demo |
| Số test case M1 có kết quả | 0 | Tối thiểu 8, đều Đạt | File test-cases, bảng truy vết |
