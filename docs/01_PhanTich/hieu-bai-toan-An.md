# Hiểu bài toán – An (VT2 BA, module M2)

## 1. Doanh nghiệp đang đau ở đâu
EventPass tổ chức khoảng 4 hội thảo mỗi tháng và nhận đăng ký bằng Google Form (theo đề bài). Theo giả định của nhóm, thông tin sự kiện, lịch phiên và danh sách đăng ký nằm ở nhiều nơi, nên nhân viên mất thời gian đối chiếu và dễ sai.

Ví dụ giả định: hội thảo AI dời giờ bắt đầu từ 08:00 sang 09:30. Nhân viên phải tự sửa bài đăng, form và lịch phiên. Nếu quên, phiên 09:00 vẫn còn trong lịch và người tham dự đến sai giờ.

## 2. Phần của mình giải quyết gì
M2 là nơi duy nhất lưu sự kiện và phiên:
- Sự kiện mới ở trạng thái DRAFT, chỉ công bố khi có ít nhất 1 phiên hợp lệ.
- Hệ thống từ chối giờ sai, phiên nằm ngoài sự kiện, sức chứa nhỏ hơn số đã đăng ký.
- Sự kiện đã hủy thì không sửa hoặc công bố lại được.

M3, M4 và M5 dùng dữ liệu này để mở đăng ký, check-in, lập báo cáo và soạn email.

## 3. Ai dùng và làm theo bước nào
Người dùng chính là nhân viên Ban tổ chức, chỉ thao tác sự kiện của đơn vị mình: tạo sự kiện → thêm phiên → kiểm tra → công bố → sửa hoặc hủy khi cần. Người tham dự chỉ xem sự kiện đã công bố.

## 4. Đo thành công bằng gì
Đây là mục tiêu do nhóm đặt, chưa có số đo hiện trạng:
- 100% sự kiện mới được tạo và quản lý trên EventPass.
- 100% trường hợp dữ liệu sai trong test case bị từ chối.
- 0 sự kiện được công bố khi chưa có phiên.
- Đổi giờ sự kiện không để lại phiên nằm ngoài khung giờ.
