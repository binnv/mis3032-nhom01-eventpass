# Project Charter – EventPass

| Mục | Nội dung |
| --- | --- |
| Tên dự án | EventPass – Hệ thống quản lý sự kiện và hội thảo |
| Khách hàng | Công ty tổ chức sự kiện EventPass (giả định theo đề bài) |
| Người duyệt phía khách hàng | [CẦN XÁC NHẬN: chức danh người đại diện doanh nghiệp] |
| Nhóm thực hiện | Nhóm 1 MIS3032 – Bin (PM), An (BA), Cơ (UI/UX + Frontend), Huân (Backend + DevOps), Đạt (QA + AI) |
| Thời gian | 19/12/2026 – 30/01/2027 (6 tuần) |
| Phiên bản | 0.2 – 22/12/2026 |

> Cập nhật 24/12/2026: Huân ngừng tham gia; chuyển giao VT4 + M4 cho Bin (D-05).

> Các số liệu ghi **CẦN XÁC NHẬN** là giả định của nhóm, chưa có xác nhận từ doanh nghiệp. Sửa lại khi có thông tin thật.

## 1. Vấn đề

EventPass tổ chức khoảng 4 hội thảo mỗi tháng và nhận đăng ký bằng Google Form. Ban tổ chức gặp các khó khăn sau:

- Danh sách đăng ký nằm rải rác trong nhiều Form và Sheet, khó tổng hợp và dễ trùng lặp.
- Không có vé định danh, check-in bằng danh sách giấy nên chậm và dễ sai (CẦN XÁC NHẬN: thời gian check-in hiện tại, giả định khoảng 2 phút mỗi người).
- Phản hồi sau sự kiện thu bằng form riêng và đọc thủ công, báo cáo chậm (CẦN XÁC NHẬN: giả định khoảng 1 ngày).
- Không có số liệu nhanh về số đăng ký, số tham dự thực tế, tỉ lệ vắng mặt.
- Dữ liệu không phân quyền: ai có đường dẫn Sheet đều xem và sửa được (CẦN XÁC NHẬN).

## 2. Mục tiêu (đo được sau khi đưa vào dùng thử)

| Mã | Mục tiêu | Chỉ số | Hiện tại | Đích |
| --- | --- | --- | --- | --- |
| MT-01 | Rút ngắn check-in bằng vé QR | Thời gian check-in trung bình mỗi người | ~2 phút (CẦN XÁC NHẬN) | < 15 giây |
| MT-02 | Gom đăng ký vào một hệ thống | Tỉ lệ sự kiện mới quản lý trên hệ thống | 0% (Google Form) | 100% |
| MT-03 | Có báo cáo tham dự ngay sau sự kiện | Thời gian có báo cáo (đăng ký, tham dự, vắng) | Chưa có báo cáo tự động | < 5 phút sau khi kết thúc check-in |
| MT-04 | Tổng hợp phản hồi nhanh bằng AI | Thời gian tổng hợp phản hồi 1 sự kiện | ~1 ngày (CẦN XÁC NHẬN) | < 10 phút |
| MT-05 | Kiểm soát quyền truy cập | Số trường hợp truy cập sai quyền lọt qua trong bộ test phân quyền | Chưa kiểm soát | 0 |
| MT-06 | Thời gian đăng nhập đến trang chủ | Giây | Chưa đo | < 3 giây (mục tiêu của nhóm, chưa xác nhận với doanh nghiệp) |

## 3. Phạm vi

**Trong phạm vi (v1.0):**

1. M1 – Đăng nhập, phân quyền 3 vai trò (quản trị hệ thống, ban tổ chức, nhân viên check-in), quản lý người dùng và danh mục đơn vị tổ chức.
2. M2 – Tạo và quản lý sự kiện, các phiên (session) trong sự kiện.
3. M3 – Đăng ký tham dự và phát vé có mã QR.
4. M4 – Check-in bằng quét QR, báo cáo tham dự.
5. M5 – AI tổng hợp phản hồi sau sự kiện và soạn email truyền thông.

**Ngoài phạm vi:** thanh toán trực tuyến và bán vé có thu phí (CẦN XÁC NHẬN), ứng dụng di động riêng, livestream hoặc họp trực tuyến, quản lý nhà tài trợ và ngân sách, gửi email thật hàng loạt (v1 chỉ soạn nội dung, người dùng duyệt trước khi gửi).

## 4. Người dùng

| Vai trò | Số người | Thiết bị | Nhu cầu chính |
| --- | --- | --- | --- |
| Quản trị hệ thống | [CẦN XÁC NHẬN] | Laptop | Tạo tài khoản, gán vai trò và đơn vị, quản lý danh mục đơn vị |
| Ban tổ chức | [CẦN XÁC NHẬN] | Laptop | Tạo sự kiện, xem đăng ký, xem báo cáo, soạn email truyền thông |
| Nhân viên check-in | [CẦN XÁC NHẬN] | Điện thoại / máy tính bảng ở cửa sự kiện | Quét vé QR nhanh, xử lý vé lỗi |
| Người tham dự | [CẦN XÁC NHẬN] mỗi sự kiện | Điện thoại | Đăng ký, nhận vé QR, gửi phản hồi |

## 5. Mốc thời gian

| Mốc | Ngày | Output |
| --- | --- | --- |
| Kick-off, chốt nhóm và vai trò | 19–21/12/2026 | team-roles, project-context |
| Hạn nộp bài lần 1 | 24/12/2026 23:59 | Charter, kế hoạch, Requirements, User Stories, mockup/prototype, ERD, API, khung repo |
| **Báo cáo lần 1** | 26/12/2026 | Điểm 1 + Điểm 2 |
| Code xong luồng chính | 02/01/2027 | M1–M5 chạy được luồng chính |
| Báo cáo tiến độ (không chấm điểm) | 09/01/2027 | Demo code 20 phút |
| Hạn nộp bài lần 2 | 14/01/2027 23:59 | Code, FS, Test Report, Release Note, bản deploy |
| **Báo cáo lần 2** | 16/01/2027 | Điểm 3 |
| **Demo Day** | 30/01/2027 | Demo sản phẩm 10 phút |

## 6. Rủi ro

| Mã | Rủi ro | Khả năng | Ảnh hưởng | Cách giảm |
| --- | --- | --- | --- | --- |
| R-01 | Chỉ có khoảng 3 tuần giữa hai lần báo cáo để làm sản phẩm | Cao | Cao | Chốt phạm vi tối thiểu ngay sau 26/12; làm xong luồng chính của mỗi module trước, tính năng phụ làm sau |
| R-02 | Khung repo và ERD của Huân chậm, cả nhóm không code được | Trung bình | Cao | Đây là output lần 1 của VT4 (hạn 24/12); Bin kiểm tra tiến độ mỗi ngày đến 24/12 |
| R-03 | Thành viên chưa quen Next.js | Cao | Trung bình | Huân dựng khung, dùng AI giải thích code, review chéo trong Pull Request |
| R-04 | Quét QR không ổn định (ánh sáng yếu, màn hình mờ) | Trung bình | Trung bình | Có ô nhập mã vé thủ công làm phương án dự phòng |
| R-05 | AI tóm tắt phản hồi sai hoặc bịa nội dung | Trung bình | Cao | AI chỉ dùng phản hồi được cung cấp, hiển thị kèm phản hồi gốc, người dùng duyệt trước khi gửi email |
| R-06 | Hết hạn mức API AI miễn phí | Trung bình | Thấp | Có chế độ dự phòng không cần API key |
| R-07 | Lộ API key hoặc mật khẩu trên GitHub | Thấp | Cao | Dùng `.env.local` và `.gitignore`, kiểm tra trước mỗi lần commit |

## 7. Xác nhận

| Vai trò | Họ tên | Ngày |
| --- | --- | --- |
| Đại diện doanh nghiệp (giả định) | [CẦN XÁC NHẬN] | |
| Project Manager | Nguyễn Văn Bin | |
