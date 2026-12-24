# Kịch bản trình bày EventPass (Nhóm 1)

**Ghi chú chung:** Nhóm có 5 thành viên theo phân công dự kiến; Huân (VT4, M4) ngừng tham gia từ 24/12/2026, Bin (VT1) kiêm VT4/M4 theo D-05. Bốn thành viên còn tham gia trình bày, mỗi người 5 phút; sau đó nhóm dành 5 phút hỏi đáp với giảng viên. Tổng thời lượng dự kiến 25 phút. Mở tài liệu, đường dẫn hoặc demo thật để minh họa, không chỉ đọc slide. Thứ tự: Bin (VT1 + VT4) → An (VT2) → Cơ (VT3) → Đạt (VT5).

## Báo cáo lần 1 – 26/12/2026 (Điểm 1 + Điểm 2)

| Người | Mở file | Nội dung chính (nói) |
| --- | --- | --- |
| Bin (VT1 – PM, M1; kiêm VT4 – Backend, M4) | `docs/00_QuanLy/project-charter.md`, `ke-hoach.md`, `decision-log.md`, `bien-ban-hop.md`; `docs/01_PhanTich/user-stories.md` (M1, M4); `docs/03_FS/FS-M1.md`, `FS-M4.md`; `docs/02_ThietKe/M1/mockup-M1.md`, `M4/mockup-M4.md`; `docs/00_QuanLy/truy-vet.md` | Giới thiệu EventPass: theo Project Charter, nhóm xử lý quy trình đăng ký sự kiện hiện dùng Google Form, check-in giấy, tổng hợp phản hồi thủ công và thiếu số liệu tham dự nhanh; các số liệu chưa xác nhận được nêu là giả định/CẦN XÁC NHẬN. Trình bày mục tiêu MT-01–MT-06. Nêu vai PM: Charter, kế hoạch 6 tuần, D-01 đổi vai trò, D-02 chốt Next.js + Supabase, biên bản họp và GitHub Projects. Với M1: 3 vai trò nội bộ ADMIN, ORGANIZER, CHECKIN_STAFF; người tham dự không có tài khoản; 4 User Story, 7 BR chung (BR-26, BR-32–BR-37), permission matrix, bảng `organizations`/`users`, API và 5 màn mockup. Với phần VT4/M4: ERD, API, kiến trúc; 3 User Story khớp REQ-21–REQ-23; FS-M4 và 5 màn mockup gồm quét QR, nhập mã thủ công, kết quả, danh sách check-in phụ trợ, báo cáo. Nêu lần AI tự đặt số liệu giả định khi viết Charter và cách Bin giữ số liệu chưa có nguồn ở trạng thái CẦN XÁC NHẬN, sau đó đối chiếu lại với đề. |
| An (VT2 – BA, M2) | `docs/01_PhanTich/quy-trinh-AS-IS-TO-BE.md`, `business-rules.md`, `requirements.md`, `user-stories.md` (M2); FS-M2 nếu được bổ sung | Trình bày quy trình AS-IS/TO-BE cho sự kiện và phiên, BR-01–BR-16, các User Story M2 và những thay đổi/rủi ro đã được ghi trong tài liệu. FS-M2 hiện chưa có trong repo; AI_Usage_Log_An cũng chưa có trong repo, nên không nêu một lỗi AI cụ thể khi chưa có log đối chiếu. |
| Cơ (VT3 – UI/UX + Frontend, M3) | `docs/02_ThietKe/design-system.md`, `prototype.md`, `prototype/index.html`; `docs/01_PhanTich/user-stories.md` (M3) | Trình bày design system: màu #2563EB, font Be Vietnam Pro, nút cao tối thiểu 44px và giao diện responsive 390px; 5 màn M3 gồm danh sách sự kiện, chi tiết/đăng ký, vé QR, tra cứu vé và danh sách đăng ký. Nêu các thay đổi sau góp ý nếu có. AI_Usage_Log_Co chưa có trong repo, nên không gán một lỗi AI cụ thể khi chưa có log. |
| Đạt (VT5 – QA + AI Engineer, M5) | `docs/03_FS/FS-M5.md`, `docs/06_AI_Log/AI_Usage_Log_Dat.md`, `docs/01_PhanTich/user-stories.md` (M5); Test Plan M5 nếu được bổ sung | Trình bày 4 User Story M5: gửi phản hồi, AI tổng hợp phản hồi, soạn nháp email, duyệt và gửi email. Nêu nguyên tắc chỉ dùng dữ kiện đầu vào, kiểm tra số liệu/trích dẫn, để con người rà soát nội dung; trình bày Test Plan nếu đã có. Test-Plan-M5.md hiện chưa có trong repo. |

**Ghi chú phân công:** Huân (VT4, M4) ngừng tham gia từ 24/12/2026 (D-05); Bin trình bày gộp phần VT4/M4.

## Báo cáo lần 2 – 16/01/2027 (Điểm 3)

| Người | Demo trên bản deploy | Mở tài liệu | Mở code (nếu đã triển khai; giảng viên có thể hỏi) |
| --- | --- | --- | --- |
| Bin (VT1 + VT4) | Dự kiến: đăng nhập ADMIN, tạo/khóa user và tạo đơn vị; đăng nhập CHECKIN_STAFF, quét QR vé mẫu, nhập mã thủ công, xem danh sách check-in và báo cáo; minh họa 403 khi gọi chức năng ngoài quyền. Chỉ trình diễn chức năng đã hoàn tất và có thể chạy trên bản deploy. | `FS-M1.md`, `FS-M4.md`, `truy-vet.md`, Release Note nếu đã lập | `src/middleware.ts`, `src/lib/auth.ts`, `src/lib/supabase.ts`; các route auth/users/organizations/check-ins/report nếu đã triển khai. |
| An (VT2, M2) | Dự kiến: tạo/cập nhật sự kiện và phiên; công bố hoặc hủy sự kiện nếu chức năng đã triển khai. | FS-M2, test case M2, User Guide phần sự kiện nếu đã có | API events/sessions nếu đã triển khai. |
| Cơ (VT3, M3) | Dự kiến: đăng ký sự kiện không cần tài khoản, nhận vé QR, tra cứu vé và lọc danh sách đăng ký nếu chức năng đã triển khai. | FS-M3 nếu đã có, design system, prototype | Trang đăng ký/tra cứu và API registrations/tickets nếu đã triển khai. |
| Đạt (VT5, M5) | Dự kiến: gửi phản hồi, tổng hợp phản hồi bằng AI, soạn nháp email, duyệt và gửi; chỉ trình diễn phần đã triển khai. | `FS-M5.md`, test report, bug list, kết quả đánh giá AI nếu đã có | `src/lib/ai/*` và API feedback/ai-summary/email-drafts nếu đã triển khai; chạy `npm test`/`ai:eval` nếu các script đã được tạo. |

> Tại thời điểm chuẩn bị báo cáo lần 1, tài liệu ghi M1/M4 chưa code trong BC1; các demo, bản deploy và đường dẫn code nghiệp vụ ở báo cáo lần 2 là nội dung dự kiến BC2, cần cập nhật theo trạng thái thực tế trước ngày trình bày.

## Câu hỏi giảng viên hay hỏi – chuẩn bị trước

- **Vì sao chọn Supabase thay vì Prisma/SQLite?** D-02 chốt Next.js + Supabase (PostgreSQL, Auth, Storage), deploy Vercel; phương án Next.js + Prisma và SQLite/PostgreSQL đã bị loại.
- **Vì sao mockup dùng ảnh thay cho HTML rời?** D-03/D-04/D-09 ghi nhận việc tách mockup và dùng ảnh Drive/Figma; ảnh mockup M1/M4 được nhúng trong tài liệu, HTML tạm M4 đã bỏ.
- **Huân ngừng tham gia thì tiến độ xử lý thế nào?** D-05 ghi nhận Huân ngừng tham gia từ 24/12/2026; Bin kiêm VT4/M4. Nhóm đã cập nhật phân công và ghi nhận việc đã báo giảng viên trong tài liệu quản lý.
- **Phân quyền theo đơn vị hoạt động thế nào?** M1/M4 căn cứ BR-38 và kiểm tra quyền ở server. ADMIN có quyền toàn hệ thống theo phân quyền đã mô tả; ORGANIZER bị giới hạn theo đơn vị. CHECKIN_STAFF chỉ check-in sự kiện được giao. Quyết định D-06 về ADMIN không trực tiếp check-in đang là đề xuất chờ BA xác nhận.
- **M4 chống check-in trùng thế nào?** BR-19 quy định mỗi vé chỉ check-in một lần; lần quét sau trả thời điểm cũ và không tạo bản ghi mới. BR-20 kiểm tra vé đúng sự kiện và sự kiện chưa hủy; BR-28 quy định thời gian check-in từ 60 phút trước giờ bắt đầu đến khi sự kiện kết thúc.
- **M4 tính tỉ lệ vắng thế nào?** Theo BR-21: `(tổng đăng ký − số đã check-in) / tổng đăng ký`; 0 đăng ký hiển thị “Chưa có dữ liệu”. Việc xem báo cáo tuân theo BR-38.
- **M5 hạn chế AI tự bịa dữ kiện ra sao?** FS-M5 yêu cầu chỉ dùng dữ liệu đầu vào, kiểm tra số liệu/tên/thời gian/địa điểm trong kết quả so với nguồn; kết quả cần Ban tổ chức rà soát. Không trình bày chế độ hoặc guardrail chưa được xác nhận trong tài liệu.
- **Các mã E-M4 và quyền ADMIN đã chốt chưa?** E-M4-01..06 là mã dự thảo, câu thông báo còn chờ BA xác nhận theo FS-M4 và User Stories. D-06 ghi ADMIN không trực tiếp check-in, chỉ xem danh sách/báo cáo; CHECKIN_STAFF check-in sự kiện được giao; đây là quyết định đề xuất chờ BA xác nhận.