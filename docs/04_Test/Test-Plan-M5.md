# Test Plan – M5 EventPass

**QA owner:** Lê Viết Đạt (VT5) · **Version:** 1.0 · **Status:** Test design, chưa thực thi trên backend.

## 1. Mục tiêu
Kiểm tra gửi feedback theo BR-22; AI chỉ tổng hợp đúng sự kiện theo BR-23; email draft không bịa dữ kiện và chỉ gửi sau duyệt theo BR-24.

## 2. Phạm vi
Feedback submission, AI summary, AI email drafting, approval/send, validation, authorization, error handling, privacy, responsive UI. Không bao gồm kiểm thử tải quy mô lớn hoặc dịch vụ email thật nếu nhóm chưa tích hợp.

## 3. Loại kiểm thử
Functional, negative, boundary, permission/security, integration, AI quality, usability/responsive, regression.

## 4. Môi trường
Prototype: Chrome/Edge desktop và viewport 390px. Backend/DB/AI provider/email service: **chưa có trong ZIP**, cần cập nhật sau khi tích hợp. Dữ liệu test phải là dữ liệu giả.

## 5. Dữ liệu
- EVT-001: feedback giả lập có cả nhận xét tích cực và cần cải thiện.
- EVT-002: feedback giả lập chỉ tích cực.
- EVT-003: không có feedback.
- Vé đã check-in/chưa check-in; sự kiện đã kết thúc/chưa kết thúc.
- Event data thiếu địa điểm/link.
- Tài khoản BTC có quyền/không có quyền với event.

## 6. Entry criteria
Có build M5; REQ/BR được BA chốt; tài khoản test và dữ liệu seed; mock AI hoặc sandbox; xác định API và quyền.

## 7. Exit criteria
100% test permission, BR-22, BR-23, BR-24 đạt; không còn lỗi Critical/High; test AI hallucination và dữ liệu chéo event đạt; các lỗi khác có owner và kế hoạch xử lý.

## 8. Severity
Critical: lộ dữ liệu/ gửi email trái phép; High: sai event, bypass duyệt, feedback trái BR-22; Medium: sai nội dung/validation; Low: hiển thị/UX.

## 9. Tình huống AI
Bộ 10 tình huống mẫu và tiêu chí đánh giá được lưu tại `docs/04_Test/AI-Test-Scenarios-M5.md` và worksheet `AI Scenarios` trong workbook. Các tình huống đang ở trạng thái thiết kế, chưa thực thi.

## 10. Báo cáo
Ghi build, môi trường, actual result, Pass/Fail/Blocked, bằng chứng và bug ID. Không điền kết quả giả trước khi chạy.
