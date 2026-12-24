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
| M4 | Check-in và báo cáo | Bin (VT1 – PM) kiêm nhiệm (Huân ngừng tham gia từ 24/12/2026) |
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

Nguồn chính: `requirements.md` và `business-rules.md`; khi hai file đó đổi thì cập nhật lại mục này.

### Requirements

| Mã | Requirement | Ưu tiên | Module |
| --- | --- | --- | --- |
| REQ-01 | Chỉ người dùng được phân quyền mới được thao tác quản lý | Cao | M1 |
| REQ-02 | Người dùng đăng nhập và đăng xuất | Cao | M1 |
| REQ-03 | Quản trị hệ thống tạo người dùng và gán vai trò | Cao | M1 |
| REQ-04 | Quản trị hệ thống quản lý đơn vị tổ chức | Cao | M1 |
| REQ-05 | Cho phép người dùng có quyền tạo sự kiện với thông tin cơ bản | Cao | M2 |
| REQ-06 | Hiển thị danh sách sự kiện | Cao | M2 |
| REQ-07 | Tìm kiếm sự kiện theo tên hoặc mã sự kiện | Trung bình | M2 |
| REQ-08 | Xem thông tin chi tiết sự kiện và các phiên | Cao | M2 |
| REQ-09 | Cho phép cập nhật thông tin sự kiện chưa bị hủy | Cao | M2 |
| REQ-10 | Cho phép hủy sự kiện | Cao | M2 |
| REQ-11 | Cho phép thêm phiên vào sự kiện | Cao | M2 |
| REQ-12 | Cho phép cập nhật thông tin phiên | Cao | M2 |
| REQ-13 | Cho phép xóa phiên, trừ phiên cuối cùng của sự kiện đã công bố | Trung bình | M2 |
| REQ-14 | Quản lý trạng thái DRAFT, PUBLISHED, CANCELLED | Cao | M2 |
| REQ-15 | Kiểm tra dữ liệu sự kiện và phiên trước khi lưu/công bố | Cao | M2 |
| REQ-16 | Mỗi sự kiện được gắn với một đơn vị tổ chức | Trung bình | M2 |
| REQ-17 | Người tham dự xem sự kiện đã công bố | Cao | M3 |
| REQ-18 | Người tham dự đăng ký sự kiện bằng họ tên và email, không cần tài khoản | Cao | M3 |
| REQ-19 | Hệ thống cấp vé QR cho mỗi đăng ký thành công | Cao | M3 |
| REQ-20 | Ban tổ chức xem danh sách đăng ký của sự kiện | Cao | M3 |
| REQ-21 | Nhân viên check-in quét vé QR, mục tiêu dưới 15 giây/người | Cao | M4 |
| REQ-22 | Nhân viên check-in xử lý vé lỗi bằng cách tra cứu đăng ký | Trung bình | M4 |
| REQ-23 | Xem báo cáo số đăng ký, số tham dự và tỉ lệ vắng | Cao | M4 |
| REQ-24 | Người tham dự gửi phản hồi sau sự kiện | Cao | M5 |
| REQ-25 | AI tổng hợp phản hồi của một sự kiện, mục tiêu dưới 10 phút | Cao | M5 |
| REQ-26 | AI soạn nháp email truyền thông | Cao | M5 |
| REQ-27 | Ban tổ chức duyệt, sửa và gửi email truyền thông | Trung bình | M5 |

| Mã | Yêu cầu | Cách kiểm tra ||
| --- | --- | --- ||
| NFR-01 | Toàn bộ nhãn, nút và thông báo dùng tiếng Việt có dấu | Rà soát từng màn hình ||
| NFR-02 | Dùng được trên máy tính và điện thoại, không tràn ngang ở bề rộng 390px | Thử trên trình duyệt ở 390px ||
| NFR-03 | Mỗi thao tác lưu có thông báo thành công hoặc lỗi bằng tiếng Việt | Thử dữ liệu đúng và sai ||
| NFR-04 | Dữ liệu không hợp lệ bị từ chối ở cả giao diện và server | Gửi dữ liệu sai qua API ||
| NFR-05 | Khi AI lỗi hoặc không có dữ liệu, hệ thống báo rõ và cho làm thủ công | Tắt khóa API, thử lại chức năng M5 ||
| NFR-06 | Không lưu API key, mật khẩu trong repo | Kiểm tra .gitignore và lịch sử commit ||

### Business Rules

| Mã | Quy tắc |
| --- | --- |
| BR-01 | Mỗi sự kiện phải có mã định danh duy nhất do hệ thống tạo |
| BR-02 | Tên sự kiện là thông tin bắt buộc |
| BR-03 | Thời điểm kết thúc sự kiện phải sau thời điểm bắt đầu |
| BR-04 | Sức chứa phải là số nguyên dương |
| BR-05 | Sự kiện phải có ít nhất một phiên hợp lệ trước khi công bố |
| BR-06 | Thời điểm bắt đầu phiên phải trước thời điểm kết thúc phiên |
| BR-07 | Thời gian phiên phải nằm trong khoảng thời gian sự kiện |
| BR-08 | Sự kiện mới được tạo có trạng thái DRAFT |
| BR-09 | Chỉ sự kiện DRAFT mới được chuyển sang PUBLISHED |
| BR-10 | Sự kiện CANCELLED không thể chỉnh sửa hoặc công bố lại |
| BR-11 | Chỉ người dùng được phân quyền quản lý sự kiện mới được thao tác |
| BR-12 | Sửa thời gian sự kiện không được làm phiên nằm ngoài khung giờ |
| BR-13 | Không xóa phiên cuối cùng của sự kiện PUBLISHED |
| BR-14 | Sức chứa mới không nhỏ hơn số đã đăng ký |
| BR-15 | Chỉ đăng ký được sự kiện PUBLISHED, trước giờ bắt đầu |
| BR-16 | Số đăng ký không vượt sức chứa |
| BR-17 | Mỗi email chỉ đăng ký 1 lần cho 1 sự kiện (không phân biệt hoa thường) |
| BR-18 | Mỗi đăng ký có đúng 1 mã vé QR duy nhất |
| BR-19 | Mỗi vé chỉ check-in 1 lần |
| BR-20 | Vé chỉ hợp lệ cho đúng sự kiện, sự kiện chưa bị hủy |
| BR-21 | Tỉ lệ vắng = (đăng ký − check-in) / đăng ký; 0 đăng ký thì ghi “Chưa có dữ liệu” |
| BR-22 | Chỉ người đã check-in được gửi phản hồi bằng mã vé, sau khi sự kiện kết thúc, 1 lần/sự kiện, điểm 1–5 |
| BR-23 | AI chỉ dùng phản hồi của sự kiện đã chọn; không có dữ liệu thì không tổng hợp |
| BR-24 | Email do AI soạn phải được người duyệt trước khi gửi |
| BR-25 | Chỉ Quản trị hệ thống được tạo tài khoản và gán quyền |
| BR-26 | Email tài khoản là duy nhất |
| BR-27 | Chỉ hủy được sự kiện DRAFT hoặc PUBLISHED, phải xác nhận trước khi hủy |
| BR-28 | Check-in mở từ 60 phút trước giờ bắt đầu đến khi sự kiện kết thúc |
| BR-29 | Đăng ký phải có họ tên và email đúng định dạng, không cần tài khoản |
| BR-30 | Các phiên trong cùng sự kiện được phép trùng giờ |
| BR-31 | Mỗi sự kiện phải thuộc đúng 1 đơn vị tổ chức |
| BR-32 | Mật khẩu tối thiểu 8 ký tự, có cả chữ và số |
| BR-33 | Đăng nhập sai 5 lần liên tiếp thì khóa 15 phút |
| BR-34 | Mỗi user thuộc đúng 1 vai trò và 1 đơn vị tổ chức |
| BR-35 | Không xóa đơn vị đã có sự kiện, chỉ chuyển Ngừng hoạt động |
| BR-36 | Tên đơn vị dài 2–100 ký tự, không trùng |
| BR-37 | Tài khoản Khóa hoặc Ngừng hoạt động không đăng nhập được |
| BR-38 | Ban tổ chức và Nhân viên check-in chỉ xem, thao tác sự kiện thuộc đơn vị mình (Ban tổ chức gồm cả báo cáo) |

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
