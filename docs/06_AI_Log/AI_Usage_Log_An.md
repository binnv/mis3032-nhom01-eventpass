# AI Usage Log – Nguyễn Đăng An (VT2 BA, module M2)

| Ngày | Việc | Công cụ | Prompt tóm tắt | AI làm | Mình kiểm tra và sửa | Kết quả lưu ở |
| --- | --- | --- | --- | --- | --- | --- |
| 22/12/2026 | Quy trình AS-IS/TO-BE | Claude | Rà và làm lại quy trình theo yêu cầu đề | Sơ đồ AS-IS, TO-BE và bảng vấn đề | Bản đầu cho hủy sự kiện chỉ sau khi cấp vé, thiếu nhánh đăng ký trùng, vé lỗi → yêu cầu làm lại cả file; không thêm bước đăng nhập vì đề không bắt buộc | 01_PhanTich/quy-trinh-AS-IS-TO-BE.md |
| 22/12/2026 | Requirement | Claude | Làm REQ cho 5 module theo form mẫu của thầy | Danh sách REQ và NFR | Bản đầu thiếu cột Nguồn, User Story, không đúng form → đưa form mẫu để làm lại; bỏ mã story đã điền sẵn khi mình chưa chốt story | 01_PhanTich/requirements.md |
| 23/12/2026 | Business Rules | Claude | Làm BR theo form mẫu, bổ sung BR cho M1 theo góp ý PM | 38 BR | AI thiếu BR M1 và quy tắc giới hạn theo đơn vị → thêm BR-32..38; ví dụ BR-11 dùng “tài khoản Người tham dự” trái với BR-29 → đổi thành Nhân viên check-in | 01_PhanTich/business-rules.md |
| 23/12/2026 | User story M2 | Claude | Viết 4 story theo format mẫu | US-M2-01..04 kèm AC | Bản đầu khác format của thầy → đưa mẫu để viết lại | 01_PhanTich/user-stories-M2.md |
| 24/12/2026 | Mockup M2 | Claude | Làm mockup theo styles.css của nhóm | index.html bấm được | Thử thêm sự kiện mới, xem ô đơn vị tổ chức theo vai trò Ban tổ chức đơn vị A (BR-38): chạy đúng, chưa phát hiện lỗi | mockup M2 |
| 24/12/2026 | Gộp user story cả nhóm | Claude | Đối chiếu US M1, M3, M5 với REQ/BR, gộp theo form của thầy | Một file user-stories.md | AI chỉ ra M3 có chọn phiên, số điện thoại không nằm trong REQ/BR → giữ nguyên REQ/BR, bỏ hai phần này khỏi story | 01_PhanTich/user-stories.md |

**Bài học:** Phải đưa mẫu của thầy cho AI ngay từ đầu và đối chiếu chéo REQ, BR, US, vì AI có thể viết hai quy tắc mâu thuẫn nhau.
