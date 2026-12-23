# AI Usage Log – Lê Viết Đạt (VT5 – M5)

> Log này ghi nhận việc dùng AI hỗ trợ soạn bộ tài liệu và prototype M5 từ repository nhóm. Cần bổ sung ngày/giờ và bằng chứng các lượt kiểm thử AI thật sau khi có backend/provider. Không tạo ra một lỗi AI giả để đủ yêu cầu môn học.

| STT | Công việc | Công cụ | Mục đích/prompt tóm tắt | Đầu ra được dùng | Kiểm tra và chỉnh sửa của Đạt | Bằng chứng |
|---|---|---|---|---|---|---|
| 1 | Đọc repo và xác định phạm vi | ChatGPT | Đọc AGENTS, project-context, requirements, business-rules, team-roles; chỉ làm M5 | Xác định REQ-24–27, BR-22–24 | Giữ nguyên mã nhóm; không đổi tài liệu M1–M4 | Repository ZIP |
| 2 | Thiết kế User Stories | ChatGPT | Viết US cho gửi feedback, AI summary, email draft và duyệt gửi; AC Given/When/Then | 4 User Stories, 14 AC | Đối chiếu BR-22 về check-in/sau kết thúc/một lần; BR-23 không dữ liệu; BR-24 phải duyệt | `docs/01_PhanTich/user-stories-M5.md` |
| 3 | Viết FS và guardrails | ChatGPT | Đặc tả luồng, schema, prompt, lỗi và bảo mật M5 | FS-M5 | Đánh dấu API/schema chưa có là đề xuất; không tuyên bố đã tích hợp AI thật | `docs/03_FS/FS-M5.md` |
| 4 | Thiết kế kiểm thử | ChatGPT | Thiết kế test case positive/negative/permission/AI quality | Test Plan và workbook | Để Actual/Status trống vì chưa chạy backend | `docs/04_Test/` |
| 5 | Prototype giao diện | ChatGPT | Tạo demo frontend M5 chạy độc lập, dữ liệu giả, có trạng thái duyệt email | Prototype M5 | Gắn nhãn rõ là mô phỏng, không gọi API thật/không gửi email | `docs/02_ThietKe/prototype/m5/` |

## Ghi nhận lỗi AI thực tế
**Chưa ghi nhận trong bộ tài liệu này.** Yêu cầu môn học cần tối thiểu một ví dụ AI output sai và cách người dùng phát hiện/sửa. Đạt cần chạy prompt với dữ liệu test có kiểm soát, lưu nguyên prompt + output + bản sửa; không được ghi một ví dụ giả như sự kiện đã xảy ra.

Mẫu ghi nhận:
- Ngày/model:
- Prompt và dữ liệu giả:
- Output sai nguyên văn:
- Vì sao sai (đối chiếu nguồn):
- Cách Đạt sửa prompt/logic:
- Output sau sửa:
- Bằng chứng:

## Nguyên tắc
Không đưa API key, mật khẩu, dữ liệu cá nhân thật hoặc email thật của người tham dự vào AI log.

| 6 | Xây dựng bộ 10 tình huống AI | ChatGPT hỗ trợ soạn; Đạt cần rà soát/duyệt | Tạo tình huống tích cực, tiêu cực, không dữ liệu, mẫu nhỏ, trái chiều, prompt injection, cô lập event và thiếu dữ liệu email | `docs/04_Test/AI-Test-Scenarios-M5.md` và worksheet `AI Scenarios` | Ghi rõ expected result và tiêu chí phát hiện sai; trạng thái Not Run, không giả lập output AI thực tế | Bộ tình huống trong repository |

## Phân biệt sản phẩm thiết kế và bằng chứng thực thi
- 10 tình huống là **test design**, không phải 10 lần AI đã chạy.
- Chưa có output sai thực tế được ghi nhận vì chưa có AI provider/backend trong gói nguồn.
- Sau khi có môi trường, Đạt cần chạy ít nhất các tình huống trọng yếu, lưu output nguyên văn và ghi nhận lỗi thật nếu phát sinh.
