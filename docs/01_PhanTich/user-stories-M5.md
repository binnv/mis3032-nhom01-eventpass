# User Stories – M5

Người viết: Đạt

## M5 – AI phản hồi và email (Đạt)

**US-M5-01.** Là người tham dự đã check-in, tôi muốn gửi điểm và nhận xét sau sự kiện để Ban tổ chức hiểu trải nghiệm của tôi.
- AC1: Given đã check-in và sự kiện đã kết thúc, When nhập mã vé, điểm nguyên 1–5 và gửi, Then lưu phản hồi đúng sự kiện (BR-22).
- AC2: Given sự kiện chưa kết thúc hoặc vé chưa check-in, When gửi, Then từ chối (BR-22).
- AC3: Given đã gửi phản hồi, When gửi lần hai, Then từ chối (BR-22).
- AC4: Given điểm 0, 6 hoặc 3,5, When gửi, Then báo điểm phải là số nguyên 1–5 (BR-22).

**US-M5-02.** Là nhân viên Ban tổ chức, tôi muốn AI tổng hợp phản hồi theo sự kiện để nắm nhanh điểm mạnh và vấn đề.
- AC1: Given EVT-001 có phản hồi, When yêu cầu tổng hợp, Then trong dưới 10 phút hiện tổng quan, điểm tốt, điểm cần cải thiện, chủ đề, hạn chế, chỉ từ phản hồi EVT-001 (BR-23).
- AC2: Given EVT-003 không có phản hồi, When yêu cầu tổng hợp, Then hiện “Chưa có phản hồi” và không gọi AI (BR-23).
- AC3: Given phản hồi không nhắc diễn giả, When AI tổng hợp, Then không khẳng định người tham dự khen hay chê diễn giả.
- AC4: Given AI timeout hoặc trả sai định dạng, When xử lý, Then báo lỗi, không lưu như kết quả thành công, cho tự tổng hợp thủ công.

**US-M5-03.** Là nhân viên Ban tổ chức, tôi muốn AI soạn email từ thông tin sự kiện để giảm thời gian soạn.
- AC1: Given có tên, thời gian, địa điểm, loại email, When tạo nháp, Then có tiêu đề, nội dung đúng mục đích, chỉ dùng thông tin nguồn.
- AC2: Given thiếu địa điểm hoặc link, When tạo nháp, Then AI không tự bịa và liệt kê trường thiếu.
- AC3: Given bản nháp đã tạo, When sửa nội dung, Then lưu nội dung mới và hủy trạng thái duyệt cũ.
- AC4: Given AI lỗi, When tạo nháp, Then báo lỗi và cho tự soạn thủ công.

**US-M5-04.** Là nhân viên Ban tổ chức, tôi muốn duyệt bản nháp trước khi gửi để kiểm soát nội dung đến người nhận.
- AC1: Given bản nháp chưa duyệt, When bấm Gửi, Then bị chặn (BR-24).
- AC2: Given đã duyệt và không sửa sau duyệt, When bấm Gửi, Then trạng thái SENT, ghi người gửi và thời điểm.
- AC3: Given sửa sau khi duyệt, When bấm Gửi, Then yêu cầu duyệt lại (BR-24).
