# FS-M4 – Check-in và báo cáo

**Căn cứ:** REQ-21–REQ-23; BR-19, BR-20, BR-21, BR-28, BR-38; US-M4-01–US-M4-04.  
**Trạng thái:** Đặc tả dự thảo; thông báo lỗi và một số quyền/schema cần BA xác nhận.

## 1. Mục tiêu và phạm vi

M4 ghi nhận check-in vé QR tại sự kiện, hỗ trợ nhập mã vé thủ công nếu QR lỗi, cho phép xem danh sách check-in theo phạm vi quyền và báo cáo tham dự sau khi kết thúc check-in.

**Trong phạm vi:** quét vé QR; nhập mã vé thủ công; kiểm tra vé đã check-in, không hợp lệ hoặc thuộc sự kiện khác; danh sách check-in; báo cáo tổng đăng ký, số check-in và tỉ lệ vắng.

**Ngoài phạm vi:** tạo/đăng ký sự kiện, phát hành/tra cứu vé (M2/M3), gửi phản hồi/AI (M5). Format mã vé chưa chốt; `EP-EVT001-0001` chỉ là ví dụ cần BA xác nhận.

## 2. Permission matrix

| Chức năng | ADMIN | ORGANIZER | CHECKIN_STAFF |
| --- | --- | --- | --- |
| Quét vé QR và ghi check-in | CẦN BA XÁC NHẬN có được trực tiếp check-in không | Không theo phạm vi hiện tại | Có, chỉ sự kiện được giao |
| Nhập mã vé thủ công và ghi check-in | CẦN BA XÁC NHẬN | Không theo phạm vi hiện tại | Có, chỉ sự kiện được giao |
| Xem danh sách check-in | Tất cả sự kiện | Chỉ sự kiện thuộc đơn vị mình (BR-38) | Chỉ sự kiện được giao; sự kiện phải thuộc đơn vị mình (BR-38) |
| Xem báo cáo tham dự | Tất cả sự kiện | Chỉ sự kiện thuộc đơn vị mình (BR-38) | Không |
| Xử lý vé sai sự kiện/đã check-in | Không sửa dữ liệu check-in; quyền vận hành khác CẦN BA XÁC NHẬN | Không sửa dữ liệu check-in | Xem kết quả; không ghi thêm check-in khi không hợp lệ |

**Ràng buộc:** role/organization lấy từ JWT và dữ liệu server, không tin role hoặc event id do client tự khai. Mô hình “sự kiện được giao” cho CHECKIN_STAFF chưa có trong ERD/BR; cần BA xác nhận trước khi triển khai.

## 3. Màn hình

| Màn hình | Nội dung/chức năng | Truy vết | Trạng thái |
| --- | --- | --- | --- |
| Quét QR check-in | Chọn/mở sự kiện được giao, đọc vé QR và gửi mã vé để xác minh | US-M4-01 | Dự kiến |
| Nhập mã vé thủ công | Nhập mã vé khi camera/QR lỗi; chạy cùng quy tắc kiểm tra như quét QR | US-M4-02 | Dự kiến |
| Kết quả check-in | Trạng thái hợp lệ, đã check-in, mã không hợp lệ hoặc vé thuộc sự kiện khác; hiển thị người tham dự/thời điểm nếu hợp lệ | US-M4-01, US-M4-02 | Dự kiến; nội dung lỗi CẦN BA XÁC NHẬN |
| Danh sách check-in | Danh sách theo sự kiện, gồm mã vé, người tham dự và thời điểm check-in trong phạm vi quyền | US-M4-03 | Dự kiến |
| Báo cáo tham dự | Tổng đăng ký, số đã check-in, tỉ lệ vắng; 0 đăng ký hiển thị “Chưa có dữ liệu” | US-M4-04 | Theo REQ-23/BR-21; thời điểm mở báo cáo CẦN BA XÁC NHẬN |

## 4. Luồng chính và thông báo

### 4.1 Quét vé QR

1. CHECKIN_STAFF mở sự kiện được giao và màn quét QR.
2. Trình duyệt đọc mã vé QR, gửi mã vé cùng event id tới API check-in.
3. Server xác thực user, quyền sự kiện, thời gian check-in theo BR-28, mã vé và quan hệ vé–đăng ký–sự kiện theo BR-20.
4. Nếu vé hợp lệ và chưa check-in, server ghi một dòng `checkins`, trả thông tin người tham dự và thời điểm.
5. Nếu vé đã check-in, không ghi lần thứ hai theo BR-19; trả thời điểm check-in cũ.

| Mã | Tình huống | Thông báo nguyên văn | HTTP |
| --- | --- | --- | --- |
| E-M4-01 | Vé đã check-in trước đó | CẦN BA XÁC NHẬN | CẦN BA XÁC NHẬN |
| E-M4-02 | Mã vé không tồn tại/không hợp lệ | CẦN BA XÁC NHẬN | CẦN BA XÁC NHẬN |
| E-M4-03 | Vé thuộc sự kiện khác hoặc sự kiện đã hủy (BR-20) | CẦN BA XÁC NHẬN | CẦN BA XÁC NHẬN |
| E-M4-04 | Check-in ngoài thời gian cho phép (BR-28) | CẦN BA XÁC NHẬN | CẦN BA XÁC NHẬN |
| E-M4-05 | Mã nhập thủ công không tìm thấy | CẦN BA XÁC NHẬN | CẦN BA XÁC NHẬN |
| E-M4-06 | User không có quyền/sự kiện không được giao | CẦN BA XÁC NHẬN | CẦN BA XÁC NHẬN |

Các mã E-M4 là mã truy vết dự thảo; không có câu thông báo nguyên văn tương ứng trong REQ/BR/US/FS đã đọc, nên chưa tự đặt thông báo.

### 4.2 Nhập mã vé thủ công

1. Khi QR không đọc được, CHECKIN_STAFF nhập mã vé nhìn thấy trên vé QR và xác nhận sự kiện đang xử lý.
2. API gọi cùng quy trình xác minh vé/thời gian/trạng thái như 4.1; không tạo luồng bỏ qua kiểm tra QR.
3. Mã hợp lệ chưa check-in tạo một bản ghi check-in; mã sai, vé đã check-in hoặc vé sự kiện khác trả lỗi tương ứng E-M4-01–E-M4-05.
4. Câu thông báo nguyên văn cho lỗi nhập tay: **CẦN BA XÁC NHẬN**.

### 4.3 Xem danh sách check-in

1. User chọn một sự kiện; server kiểm tra role và phạm vi tổ chức/phân công.
2. Server lấy các bản ghi check-in và thông tin liên quan tới vé, đăng ký.
3. ADMIN xem tất cả; ORGANIZER chỉ xem sự kiện thuộc đơn vị mình theo BR-38; CHECKIN_STAFF chỉ xem sự kiện được giao trong đơn vị mình.
4. Không tìm thấy bản ghi thì trả danh sách rỗng; thông báo trạng thái rỗng: **CẦN BA XÁC NHẬN**.

### 4.4 Xem báo cáo tham dự

1. User chọn sự kiện; server kiểm tra quyền ORGANIZER/ADMIN và quan hệ đơn vị theo BR-38.
2. Sau khi check-in kết thúc, server tính tổng đăng ký và số đã check-in từ dữ liệu M3/M4.
3. Tỉ lệ vắng = `(tổng đăng ký − số đã check-in) / tổng đăng ký` theo BR-21. Ví dụ 100 đăng ký, 80 check-in → 20%.
4. Nếu 0 đăng ký, hiển thị `Chưa có dữ liệu` theo BR-21. Cách làm tròn tỉ lệ và thời điểm mở báo cáo: **CẦN BA XÁC NHẬN**.
5. CHECKIN_STAFF không có quyền xem báo cáo; câu lỗi nguyên văn khi bị từ chối: **CẦN BA XÁC NHẬN**.

## 5. API M4

Các đường dẫn dưới đây đồng bộ với `docs/02_ThietKe/API.md`; chúng vẫn là dự kiến do chưa có US/FS-M4 trước tài liệu này.

| Method | Đường dẫn | Chức năng | Quyền |
| --- | --- | --- | --- |
| POST | `/api/events/:eventId/checkins/scan` | Gửi mã đọc từ QR và thực hiện xác minh/check-in | CHECKIN_STAFF được giao sự kiện; ADMIN trực tiếp check-in CẦN BA XÁC NHẬN |
| POST | `/api/events/:eventId/checkins/resolve` | Nhập tay/tra cứu mã vé khi QR lỗi và xử lý kết quả | CHECKIN_STAFF được giao sự kiện |
| GET | `/api/events/:eventId/checkins` | Danh sách check-in theo sự kiện | ADMIN toàn hệ thống; ORGANIZER cùng đơn vị; CHECKIN_STAFF sự kiện được giao |
| GET | `/api/events/:eventId/report` | Báo cáo đăng ký, đã check-in, tỉ lệ vắng | ADMIN toàn hệ thống; ORGANIZER cùng đơn vị; CHECKIN_STAFF không có quyền |

**Payload dự kiến:** `scan` và `resolve` nhận `{ "ticket_code": "<ma-ve>" }`. Mã vé, response schema, HTTP status M4 và câu lỗi cụ thể đều **CẦN BA XÁC NHẬN**.

## 6. Bảng dữ liệu sử dụng

Chỉ tham chiếu các bảng trong `docs/02_ThietKe/ERD.md`; không định nghĩa lại schema tại đây.

| Bảng ERD | Mục đích trong M4 | Quan hệ/ghi chú |
| --- | --- | --- |
| `checkins` | Ghi nhận một lần check-in thành công | Liên kết `ticket_id`, `checked_in_by`, `checked_in_at`; `ticket_id` duy nhất theo BR-19 |
| `tickets` | Kiểm tra mã vé QR và lấy đăng ký tương ứng | Mã vé duy nhất theo BR-18; `registration_id` duy nhất theo ERD |
| `registrations` | Lấy người tham dự, sự kiện và tổng số đăng ký | Tổng số đăng ký là đầu vào báo cáo REQ-23/BR-21 |
| `events` | Kiểm tra sự kiện, đơn vị sở hữu và thời gian | BR-20, BR-28, BR-38; sự kiện hủy không nhận check-in |

Phân công sự kiện cho CHECKIN_STAFF chưa có bảng trong ERD và cần xác nhận trước khi thiết kế migration.

## 7. Truy vết

| User Story | REQ / BR | API | Màn hình |
| --- | --- | --- | --- |
| US-M4-01 | REQ-21; BR-19, BR-20, BR-28, BR-38 | POST `/api/events/:eventId/checkins/scan` | Quét QR; kết quả check-in |
| US-M4-02 | REQ-22; BR-19, BR-20, BR-28, BR-38 | POST `/api/events/:eventId/checkins/resolve` | Nhập mã vé thủ công; kết quả check-in |
| US-M4-03 | REQ-21, REQ-22; BR-19, BR-20, BR-38 | GET `/api/events/:eventId/checkins` | Danh sách check-in |
| US-M4-04 | REQ-23; BR-21, BR-38 | GET `/api/events/:eventId/report` | Báo cáo tham dự |

## 8. Điểm cần xác nhận với BA

- Câu thông báo nguyên văn cho E-M4-01–E-M4-06 và HTTP status tương ứng.
- Format mã vé (BR-18/M3 mới chốt tính duy nhất, chưa chốt `EP-EVT001-0001`).
- Cách gán sự kiện cho CHECKIN_STAFF; ADMIN có trực tiếp check-in hay chỉ quản trị/xem.
- Thời điểm chốt báo cáo, làm tròn tỉ lệ vắng, và chính sách khi dữ liệu đăng ký thay đổi.
- Schema response, pagination/lọc danh sách check-in và chính sách lưu lịch sử check-in.