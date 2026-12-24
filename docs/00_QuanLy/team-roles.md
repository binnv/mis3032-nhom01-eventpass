# Phân vai nhóm EventPass (Nhóm 1)

Nhóm 5 người, mỗi người giữ 1 vai trò chung và tự làm trọn 1 module (từ user story đến code và test). Chốt ngày 20/12/2026.

| Thành viên | Vai trò chung | Module cá nhân | Trách nhiệm chung với nhóm | Liên hệ |
| --- | --- | --- | --- | --- |
| Nguyễn Văn Bin (trưởng nhóm) | VT1 – Project Manager | M1 – Đăng nhập, người dùng, phân quyền, đơn vị tổ chức | Charter, kế hoạch, điều phối họp, bảng công việc, Release Note, bảng truy vết | 241121514106@due.edu.vn |
| Nguyễn Đăng An | VT2 – Business Analyst | M2 – Sự kiện và phiên | Quy trình AS-IS/TO-BE, Requirements, Business Rules, User Stories, User Guide | 241121514101@due.edu.vn |
| Trần Thị Mỹ Cơ | VT3 – UI/UX + Frontend | M3 – Đăng ký và vé QR | Design system, prototype, khung giao diện chung | 241121514107@due.edu.vn |
| Nguyễn Viết Gia Huân | VT4 – Backend + DevOps | M4 – Check-in và báo cáo | Kiến trúc, ERD, API, repo, seed dữ liệu, deploy | 231121514212@due.edu.vn |
| Lê Viết Đạt | VT5 – QA + AI Engineer | M5 – AI tổng hợp phản hồi, soạn email truyền thông | Test Plan, Test Cases, Test Report, Bug List, đánh giá AI | 241121514108@due.edu.vn |

> Huân (VT4, M4): Ngừng tham gia từ 24/12/2026 (D-05).
> Bin kiêm VT4 – Backend + DevOps, M4 – Check-in và báo cáo từ 24/12/2026.
> Đổi vai trò so với danh sách dự kiến ban đầu của môn học: nhóm thống nhất ngày 20/12/2026 (ghi tại decision-log D-01).

## Quy ước làm việc

- Họp nhóm: [CẦN CHỐT: ngày giờ cố định mỗi tuần, hình thức]; Bin ghi biên bản trong `bien-ban-hop.md`.
- Mỗi việc là 1 thẻ trên GitHub Projects, có người phụ trách và hạn. Không có thẻ = không tính đóng góp.
- Mỗi người code trên nhánh `feature/Mx-ten-chuc-nang`, mở Pull Request, 1 người khác review rồi mới merge vào `main`.
- Quyết định ảnh hưởng người khác (đổi API, đổi bảng, đổi quy tắc) ghi vào `decision-log.md` trước khi làm.
- Mọi lần dùng AI đáng kể ghi vào `06_AI_Log/AI_Usage_Log_<Ten>.md`.
- Definition of Done của 1 user story: code đã merge, có test case với kết quả Đạt, FS đã cập nhật, chạy được trên bản demo.
