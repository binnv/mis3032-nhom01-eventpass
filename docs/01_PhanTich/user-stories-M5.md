# User Stories – M5 (Lê Viết Đạt, VT5)

Căn cứ mã REQ-24–REQ-27 và BR-22–BR-24 trong tài liệu BA của nhóm.

## US-M5-01 – Gửi phản hồi sau sự kiện
**Là** người tham dự đã check-in, **tôi muốn** gửi điểm đánh giá và nhận xét sau sự kiện, **để** ban tổ chức hiểu trải nghiệm của tôi.

- **AC1:** Given vé hợp lệ đã check-in và sự kiện đã kết thúc, When người tham dự nhập điểm nguyên từ 1 đến 5 và gửi phản hồi, Then hệ thống lưu phản hồi gắn đúng sự kiện và đăng ký.
- **AC2:** Given sự kiện chưa kết thúc hoặc vé chưa check-in, When người tham dự gửi phản hồi, Then hệ thống từ chối và không lưu.
- **AC3:** Given người tham dự đã gửi phản hồi cho sự kiện, When gửi lần thứ hai, Then hệ thống từ chối theo BR-22.
- **AC4:** Given điểm nhập là 0, 6 hoặc số thập phân, When gửi, Then hệ thống báo điểm phải từ 1 đến 5 và không lưu.

## US-M5-02 – AI tổng hợp phản hồi
**Là** Ban tổ chức, **tôi muốn** AI tổng hợp phản hồi theo từng sự kiện, **để** nắm nhanh điểm mạnh và vấn đề cần cải thiện.

- **AC1:** Given user có quyền với EVT-001 và sự kiện có feedback, When yêu cầu tổng hợp, Then chỉ feedback của EVT-001 được dùng và hiển thị overview, positive points, improvement points, themes, limitations.
- **AC2:** Given EVT-003 không có feedback, When yêu cầu tổng hợp, Then hiển thị “Chưa có phản hồi” và không gọi AI.
- **AC3:** Given feedback không nhắc diễn giả, When AI tổng hợp, Then kết quả không khẳng định người tham dự khen/chê diễn giả.
- **AC4:** Given AI provider timeout hoặc trả sai schema, When xử lý, Then hệ thống báo lỗi an toàn, không lưu kết quả lỗi như summary thành công.

## US-M5-03 – AI soạn nháp email truyền thông
**Là** Ban tổ chức, **tôi muốn** AI tạo email từ thông tin sự kiện, **để** giảm thời gian soạn nội dung.

- **AC1:** Given event có tên, thời gian, địa điểm và loại email, When tạo nháp, Then có subject/body đúng mục đích và chỉ dùng thông tin nguồn.
- **AC2:** Given event thiếu địa điểm hoặc link, When tạo nháp, Then AI không tự bịa và liệt kê trường còn thiếu.
- **AC3:** Given draft đã tạo, When người dùng chỉnh sửa nội dung, Then nội dung mới được lưu và trạng thái duyệt cũ bị hủy.

## US-M5-04 – Duyệt và gửi email
**Là** người có quyền phụ trách truyền thông, **tôi muốn** duyệt bản nháp trước khi gửi, **để** kiểm soát nội dung gửi tới người nhận.

- **AC1:** Given draft ở trạng thái DRAFT, When người dùng bấm Gửi, Then hệ thống chặn gửi theo BR-24.
- **AC2:** Given draft đã được duyệt và không bị chỉnh sửa sau duyệt, When người có quyền bấm Gửi, Then hệ thống chuyển trạng thái SENT và ghi nhận người gửi/thời điểm.
- **AC3:** Given draft được sửa sau duyệt, When người dùng bấm Gửi, Then hệ thống yêu cầu duyệt lại.

## Truy vết
| User Story | Requirement | Business Rule |
|---|---|---|
| US-M5-01 | REQ-24 | BR-22 |
| US-M5-02 | REQ-25 | BR-23 |
| US-M5-03 | REQ-26 | BR-24 |
| US-M5-04 | REQ-27 | BR-24 |
