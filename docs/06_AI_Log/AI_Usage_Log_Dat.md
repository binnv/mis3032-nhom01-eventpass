# AI Usage Log – Lê Viết Đạt (VT5 QA + AI, module M5)

Phiên bản 1.1 – Báo cáo lần 1. Nhật ký chỉ ghi những công việc đã thực hiện trong quá trình soạn và rà soát tài liệu này. Cần cập nhật thêm khi lập trình và chạy kiểm thử thực tế.

| Ngày | Việc | Công cụ | Prompt tóm tắt | AI làm | Mình kiểm tra và sửa | Kết quả lưu ở |
| --- | --- | --- | --- | --- | --- | --- |
| 24/12/2026 | Đọc bối cảnh EventPass và xác định phạm vi M5 | ChatGPT | Đọc `project-context.md`, xác định người dùng, mục tiêu, phạm vi và phần việc VT5 | Tóm tắt M5 gồm AI tổng hợp phản hồi và soạn email truyền thông | Đối chiếu nội dung với file nhóm; giữ rõ thông tin từ đề bài và giả định của nhóm; không thêm chức năng gửi email tự động | `docs/07_BaoCao/hieu-bai-toan.md`, `docs/03_FS/thiet-ke-ai-m5.md` |
| 24/12/2026 | Viết User Stories và Acceptance Criteria | ChatGPT | Viết 2–4 User Stories M5, AC dạng Given/When/Then | Đề xuất 4 User Stories cho hai chức năng AI | Kiểm tra vai trò người dùng là Ban tổ chức; bổ sung trường hợp dữ liệu rỗng, trái chiều, thiếu dữ kiện và duyệt bản nháp | `docs/01_PhanTich/user-stories.md` |
| 24/12/2026 | Thiết kế prompt và tình huống kiểm thử AI | ChatGPT | Thiết kế input, prompt, output mẫu, cách xử lý AI sai và 10 tình huống thử | Đề xuất prompt, output JSON và các trường hợp rủi ro | Đối chiếu dữ liệu EventPass; yêu cầu AI chỉ dùng input; không bịa số liệu; email thiếu thông tin phải dùng placeholder | `docs/03_FS/thiet-ke-ai-m5.md`, `docs/04_Test/ai-eval-set.json` |
| 24/12/2026 | Đối chiếu tài liệu với dự án mẫu WashGo | ChatGPT | So sánh cấu trúc tài liệu M5 đã soạn với các file mẫu trong ZIP WashGo | Bản nháp đầu chưa theo đúng định dạng bộ đánh giá JSON và Test Plan mới giới hạn M5 | Phát hiện điểm chưa khớp; sửa bộ tình huống từ Markdown sang JSON theo cấu trúc `ai-eval-set.json` của mẫu; mở rộng Test Plan để bao phủ M1–M5; bổ sung bảng đầu tài liệu FS | `docs/04_Test/test-plan.md`, `docs/04_Test/ai-eval-set.json`, `docs/03_FS/thiet-ke-ai-m5.md` |

## Ghi nhận một lỗi AI và cách sửa

- **Lỗi AI:** Bản nháp đầu tiên tự đánh giá bộ tài liệu đã bám cấu trúc WashGo, nhưng khi mở ZIP mẫu để đối chiếu, bộ tình huống AI vẫn ở dạng Markdown trong khi mẫu dùng JSON có các trường cấu trúc riêng; Test Plan cũng chỉ mô tả M5 thay vì phạm vi kiểm thử chung M1–M5.
- **Cách phát hiện:** Mở trực tiếp `docs/04_Test/ai-eval-set.json` và `docs/04_Test/test-plan.md` trong ZIP WashGo, so sánh với bản EventPass.
- **Cách sửa:** Chuyển 10 tình huống sang JSON theo cấu trúc tương tự mẫu; mở rộng Test Plan toàn dự án; bổ sung thông tin truy vết cho FS và ghi rõ REQ/BR đang chờ BA chốt.
- **Giới hạn:** Đây là lỗi về độ khớp tài liệu/cấu trúc do AI tạo, không phải lỗi mô hình AI đã được chạy trên dữ liệu phản hồi EventPass. Chưa có kết quả chạy 10 tình huống AI nên không khẳng định đã kiểm thử mô hình thành công.

## Bài học

Không chỉ đọc phần nội dung AI tạo ra; phải mở tài liệu mẫu, đối chiếu cấu trúc và kiểm tra từng tuyên bố. Kết quả AI tạo ra là bản nháp, người làm phải chịu trách nhiệm xác minh trước khi nộp.
