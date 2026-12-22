# project-context.md – EventPass (MIS3032, Nhóm 1)

> File này đưa cho AI (Claude, ChatGPT, Gemini) ở đầu mỗi cuộc trò chuyện hoặc đưa vào Project/Gem của nhóm.
> Đề bài chỉ cho biết: EventPass tổ chức khoảng 4 hội thảo mỗi tháng và đăng ký bằng Google Form. Mọi thông tin khác là **giả định của nhóm**, chưa có nguồn từ EventPass, và được ghi rõ là giả định.
> Cập nhật file này mỗi khi nhóm chốt thêm requirement.

## 1. Bối cảnh doanh nghiệp

EventPass là công ty tổ chức sự kiện và hội thảo, khoảng 4 hội thảo mỗi tháng. Hiện nay người tham dự đăng ký bằng Google Form. (Thông tin từ đề bài.)

Giả định của nhóm về các khó khăn hiện tại (suy ra từ cách làm bằng Google Form, chưa kiểm chứng với EventPass):
- Danh sách đăng ký nằm rải rác nhiều Google Form/Sheet, khó tổng hợp, dễ trùng.
- Không có vé định danh; check-in bằng danh sách giấy, chậm và dễ sai.
- Phản hồi sau sự kiện thu bằng form riêng, ban tổ chức đọc thủ công nên báo cáo chậm.
- Không có số liệu nhanh về số đăng ký, số tham dự thực tế, tỉ lệ vắng mặt.

## 2. Mục tiêu dự án

- G1: Check-in bằng vé QR, dưới 15 giây mỗi người.
- G2: Gom 100% đăng ký sự kiện mới vào một hệ thống.
- G3: Có báo cáo tham dự dưới 5 phút sau khi kết thúc check-in.
- G4: Tổng hợp phản hồi bằng AI dưới 10 phút cho mỗi sự kiện.

Các mức mục tiêu là do nhóm đặt ra làm tiêu chí nghiệm thu, chưa có số đo hiện trạng của EventPass.

## 3. Phạm vi

**Trong phạm vi:** đăng nhập và phân quyền; quản lý sự kiện và phiên; đăng ký và vé QR; check-in và báo cáo; tính năng AI tổng hợp phản hồi và soạn email truyền thông.

**Ngoài phạm vi (nhóm đặt ra để giới hạn phạm vi):** thanh toán trực tuyến, bán vé có thu phí, ứng dụng di động riêng, livestream, quản lý nhà tài trợ và ngân sách.

## 4. Người dùng (vai trò trong hệ thống)

| Vai trò | Mô tả | Việc chính |
| --- | --- | --- |
| Quản trị hệ thống | Quản lý tài khoản | Tạo người dùng, gán quyền, quản lý đơn vị tổ chức |
| Ban tổ chức | Nhân viên EventPass | Tạo sự kiện, xem đăng ký, xem báo cáo, gửi email truyền thông |
| Nhân viên check-in | Làm việc tại cửa sự kiện | Quét vé QR, xử lý vé lỗi |
| Người tham dự | Khách đăng ký hội thảo | Đăng ký, nhận vé QR, gửi phản hồi |

## 5. Module và người phụ trách

| Module | Nội dung | Phụ trách |
| --- | --- | --- |
| M1 | Đăng nhập, người dùng, phân quyền, đơn vị tổ chức | Bin (VT1 – PM) |
| M2 | Sự kiện và phiên | An (VT2 – BA) |
| M3 | Đăng ký và vé QR | Cơ (VT3 – UI/UX + Frontend) |
| M4 | Check-in và báo cáo | Huân (VT4 – Backend + DevOps) |
| M5 | AI tổng hợp phản hồi, soạn email truyền thông | Đạt (VT5 – QA + AI Engineer) |

## 6. Thuật ngữ

- **Đơn vị tổ chức**: tổ chức hoặc phòng ban đứng ra tổ chức sự kiện.
- **Sự kiện**: một hội thảo, có ngày giờ, địa điểm, sức chứa.
- **Phiên (session)**: một phần trong sự kiện, có diễn giả và khung giờ riêng.
- **Vé QR**: mã QR duy nhất gắn với một lượt đăng ký của một người cho một sự kiện.
- **Check-in**: quét vé QR tại cửa để xác nhận người tham dự có mặt.
- **Phản hồi**: nhận xét và đánh giá của người tham dự sau sự kiện.

## 7. Quy ước đặt mã

- Requirement: `REQ-01`, `REQ-02`...
- Business Rule: `BR-01`, `BR-02`...
- User Story: `US-M1-01` (M1 là module, 01 là số thứ tự).
- Test case: `TC-M1-01`.
- Mã sự kiện, mã vé: nhóm chốt định dạng và ghi vào decision-log.

## 8. Requirement và Business Rule đã chốt

(Chưa có. BA điền khi chốt. Dán bảng REQ và BR vào đây để AI luôn dùng bản mới nhất.)

## 9. Công nghệ dự kiến (nhóm chưa chốt)

Frontend React/Next.js; backend và CSDL Supabase (PostgreSQL); deploy Vercel; AI qua API của OpenAI, Gemini hoặc Claude. Chỉ dùng web, chạy được trên điện thoại.

## 10. Quy tắc cho AI khi làm việc với nhóm

1. Trả lời bằng tiếng Việt, đúng bối cảnh EventPass ở trên.
2. Không bịa số liệu. Chỗ nào là giả định thì ghi rõ "giả định của nhóm", không trình bày như số liệu thật của EventPass.
3. Không đề xuất tính năng ngoài phạm vi ở mục 3.
4. Mọi mã REQ, BR, US phải theo quy ước ở mục 7.
5. Acceptance Criteria viết dạng Given/When/Then, có số liệu hoặc ví dụ cụ thể để kiểm tra được.
6. Dùng dữ liệu giả, không đưa dữ liệu cá nhân thật vào.
7. Tính năng AI chỉ trả lời dựa trên dữ liệu được cung cấp, báo rõ khi không chắc chắn, và cho phép người làm thủ công.
