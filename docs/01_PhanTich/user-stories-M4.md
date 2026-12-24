# User Stories M4 – Check-in và báo cáo

**Căn cứ:** REQ-21, REQ-22, REQ-23; BR-19, BR-20, BR-21, BR-28, BR-38. M4 dùng thuật ngữ **sự kiện**, **phiên**, **người tham dự**, **vé QR** và **mã vé** theo M3.

**Quy ước mã vé:** BR-18/M3 yêu cầu mỗi đăng ký có một mã vé QR duy nhất nhưng chưa chốt format. `EP-EVT001-0001` là ví dụ cần xác nhận, không phải format đã chốt (**CẦN BA XÁC NHẬN**).

## US-M4-01 – Quét vé QR tại cửa

**Là** Nhân viên check-in (`CHECKIN_STAFF`) được giao sự kiện, **tôi muốn** quét vé QR của người tham dự **để** ghi nhận check-in đúng sự kiện.

- **AC1:** Given sự kiện `EVT-001` đang trong thời gian check-in và mã vé thuộc `EVT-001`, When tôi quét vé QR, Then hệ thống xác minh vé, ghi một bản ghi check-in và hiển thị thông tin người tham dự cùng thời điểm check-in.
- **AC2:** Given sự kiện bắt đầu lúc 08:00, When tôi quét vé lúc 07:00, Then hệ thống cho phép check-in; When tôi quét lúc 06:59, Then hệ thống từ chối theo BR-28. Câu thông báo từ chối: **CẦN BA XÁC NHẬN (E-M4-04)**.
- **AC3:** Given mã vé đã check-in lúc 08:05, When tôi quét lại mã đó, Then hệ thống không tạo check-in thứ hai theo BR-19 và hiển thị thời điểm check-in trước. Câu thông báo nguyên văn: **CẦN BA XÁC NHẬN (E-M4-01)**.
- **AC4:** Given mã vé không tồn tại hoặc thuộc sự kiện khác, When tôi quét vé tại `EVT-001`, Then hệ thống không ghi check-in theo BR-20. Câu thông báo nguyên văn: **CẦN BA XÁC NHẬN (E-M4-02/E-M4-03)**.

## US-M4-02 – Nhập mã vé thủ công khi QR lỗi

**Là** Nhân viên check-in (`CHECKIN_STAFF`) được giao sự kiện, **tôi muốn** nhập mã vé thủ công khi không quét được QR **để** xác minh vé và hỗ trợ người tham dự.

- **AC1:** Given camera không đọc được QR nhưng mã vé còn đọc được, When tôi nhập mã vé và chọn sự kiện `EVT-001`, Then hệ thống áp dụng cùng kiểm tra sự kiện, thời gian và trạng thái đã check-in như luồng quét QR.
- **AC2:** Given mã vé nhập tay không tồn tại, When tôi gửi yêu cầu kiểm tra, Then hệ thống không tạo check-in và hiển thị thông báo lỗi. Câu thông báo nguyên văn: **CẦN BA XÁC NHẬN (E-M4-02)**.
- **AC3:** Given mã vé thuộc `EVT-002` nhưng tôi đang xử lý `EVT-001`, When tôi xác minh mã, Then hệ thống từ chối theo BR-20 và không ghi check-in. Câu thông báo nguyên văn: **CẦN BA XÁC NHẬN (E-M4-03)**.

## US-M4-03 – Xem danh sách check-in theo sự kiện

**Là** Ban tổ chức (`ORGANIZER`) hoặc Nhân viên check-in (`CHECKIN_STAFF`), **tôi muốn** xem danh sách check-in của sự kiện trong phạm vi được giao **để** theo dõi người tham dự đã đến.

- **AC1:** Given sự kiện có 3 vé đã check-in, When tôi mở danh sách check-in của sự kiện, Then hệ thống hiển thị 3 bản ghi cùng mã vé, người tham dự và thời điểm check-in.
- **AC2:** Given tôi là ORGANIZER của đơn vị `ORG-A`, When tôi yêu cầu danh sách check-in của sự kiện thuộc `ORG-B`, Then hệ thống từ chối theo BR-38; câu thông báo nguyên văn: **CẦN BA XÁC NHẬN**.
- **AC3:** Given tôi là CHECKIN_STAFF chỉ được giao `EVT-001`, When tôi yêu cầu danh sách check-in của `EVT-002`, Then hệ thống từ chối truy cập. Quy tắc lưu và quản lý phân công sự kiện: **CẦN BA XÁC NHẬN với BA**.

## US-M4-04 – Xem báo cáo tham dự

**Là** Ban tổ chức (`ORGANIZER`) hoặc Quản trị (`ADMIN`), **tôi muốn** xem báo cáo tham dự sau khi kết thúc check-in **để** biết số đăng ký, số đã check-in và tỉ lệ vắng.

- **AC1:** Given sự kiện đã kết thúc check-in, có 100 lượt đăng ký và 80 lượt check-in, When ORGANIZER thuộc đơn vị của sự kiện mở báo cáo, Then hệ thống hiển thị tổng đăng ký `100`, đã check-in `80` và tỉ lệ vắng `20%` theo BR-21.
- **AC2:** Given sự kiện đã kết thúc check-in và có 0 lượt đăng ký, When ADMIN mở báo cáo, Then tỉ lệ vắng hiển thị `Chưa có dữ liệu` theo BR-21.
- **AC3:** Given ORGANIZER thuộc `ORG-A`, When người dùng yêu cầu báo cáo sự kiện thuộc `ORG-B`, Then hệ thống từ chối theo BR-38. ADMIN được xem báo cáo toàn hệ thống. Câu thông báo từ chối nguyên văn: **CẦN BA XÁC NHẬN**.
- **AC4:** Given check-in của sự kiện chưa kết thúc, When người dùng yêu cầu báo cáo cuối kỳ, Then hệ thống chỉ hiển thị báo cáo sau khi sự kiện kết thúc theo BR-28; thời điểm và thông báo cụ thể: **CẦN BA XÁC NHẬN**.

## Ghi chú cần BA xác nhận

- Format mã vé; ví dụ `EP-EVT001-0001` chưa được BR-18/M3 chốt.
- Nguyên văn thông báo lỗi và mã E-M4 được đặt để truy vết; nội dung thông báo còn **CẦN BA XÁC NHẬN**.
- Cách gán sự kiện cho CHECKIN_STAFF và quyền ADMIN thực hiện thao tác check-in: **CẦN BA XÁC NHẬN**.