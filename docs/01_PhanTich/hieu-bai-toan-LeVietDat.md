# Hiểu bài toán – EventPass (M5)

Người thực hiện: Lê Viết Đạt – VT5 (QA + AI). Nhóm 1, MIS3032.

## 1. Doanh nghiệp đang gặp vấn đề gì?

Theo đề bài, EventPass là công ty tổ chức khoảng 4 hội thảo mỗi tháng và hiện đăng ký bằng Google Form. Theo `project-context.md`, các khó khăn như phản hồi nằm ở nhiều form/sheet, Ban tổ chức phải đọc thủ công và báo cáo chậm là **giả định của nhóm**, chưa được xác minh trực tiếp với EventPass. Vì vậy, khi trình bày cần phân biệt rõ thông tin từ đề bài và giả định nghiệp vụ.

## 2. Phần M5 giải quyết gì?

M5 hỗ trợ Ban tổ chức ở hai công việc sau:

- **AI tổng hợp phản hồi sau sự kiện:** gom các ý kiến thành chủ đề, chỉ ra điểm tích cực, vấn đề và đề xuất cải thiện; kèm số lượng phản hồi làm căn cứ để người phụ trách kiểm tra.
- **AI soạn email truyền thông:** tạo bản nháp theo sự kiện và mục đích do Ban tổ chức chọn, giúp tiết kiệm thời gian soạn nội dung.

M5 không thay thế quyết định của Ban tổ chức, không tự gửi email và không tự tạo dữ liệu sự kiện.

## 3. Ai sử dụng?

Người dùng chính là **Ban tổ chức** (nhân viên EventPass): tạo sự kiện, xem đăng ký, xem báo cáo và phụ trách truyền thông. Quản trị hệ thống quản lý tài khoản/quyền; nhân viên check-in và người tham dự không phải người dùng chính của màn hình M5 theo phạm vi hiện tại.

## 4. Đo thành công bằng gì?

Mục tiêu dự án trong `project-context.md` đặt ra việc tổng hợp phản hồi bằng AI dưới 10 phút cho mỗi sự kiện. Với riêng M5, đề xuất nghiệm thu thêm:

- Có thể tạo bản tổng hợp từ dữ liệu phản hồi hợp lệ trong thời gian mục tiêu dưới 10 phút/sự kiện.
- 100% số liệu hiển thị trong kết quả có thể đối chiếu với dữ liệu đầu vào.
- Không có thông tin nhận dạng cá nhân không cần thiết trong phần AI tổng hợp.
- Email tạo ra là bản nháp có thể chỉnh sửa; không tự gửi và không chứa thông tin sự kiện do AI tự bịa.
- Khi dữ liệu thiếu hoặc AI lỗi, hệ thống thông báo rõ và cho phép Ban tổ chức xử lý thủ công.

> Các chỉ tiêu bổ sung ở trên là đề xuất nghiệm thu của nhóm, không phải số liệu hiện trạng đã đo tại EventPass.
