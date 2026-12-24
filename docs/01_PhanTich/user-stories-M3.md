# User Stories

Người viết: mỗi thành viên viết story cho module của mình. Mẫu: **Là** [vai trò], **tôi muốn** [hành động] **để** [lợi ích]. Acceptance Criteria dạng Given/When/Then.

## M3 – Đăng ký và vé QR (Trần Thị Mỹ Cơ)
*Cập nhật M3: 24/12/2026 (đồng bộ `requirements.md` & `business-rules.md`).*

**US-M3-01.** Là người tham dự, tôi muốn xem sự kiện đã công bố cùng các phiên và đăng ký không cần tài khoản để giữ chỗ nhanh.
- AC1: Given sự kiện đã công bố, chưa bắt đầu, còn chỗ (3/50) và có 2 phiên, When tôi không đăng nhập, chọn ít nhất 1 phiên (kể cả trùng giờ), nhập họ tên "Phạm Thị Lan", email "phamthilan@example.com" rồi bấm Hoàn tất đăng ký, Then hệ thống lưu đăng ký, báo thành công bằng tiếng Việt, cập nhật thành 4/50 và hiện trong danh sách đăng ký.
- AC2: Given để trống họ tên hoặc email, nhập email sai ("an.test.vn"), nhập SĐT không đúng 10 số bắt đầu bằng 0, hoặc chưa chọn phiên nào, When bấm Hoàn tất đăng ký, Then không lưu và hiện thông báo lỗi tiếng Việt ngay dưới ô nhập.
- AC3: Given email "nguyenvana@example.com" đã đăng ký sự kiện đó, When đăng ký lại bằng "NGUYENVANA@example.com", Then bị từ chối và hiện cảnh báo kèm nút "Xem lại vé QR cũ".
- AC4: Given sự kiện đã đủ sức chứa (50/50), When mở trang chi tiết, Then form đăng ký bị khóa kèm thông báo sự kiện đã hết chỗ.
- AC5: Given sự kiện đã bị hủy hoặc đã qua giờ bắt đầu, When mở trang chi tiết (kể cả qua link trực tiếp), Then không cho đăng ký và hiện rõ lý do ("Sự kiện đã bị hủy" hoặc "Sự kiện đã bắt đầu, ngừng nhận đăng ký"); sự kiện bản nháp và đã hủy không hiện trên danh sách công khai.

**US-M3-02.** Là người tham dự, tôi muốn nhận vé QR duy nhất ngay sau khi đăng ký để check-in tại cửa dưới 15 giây.
- AC1: Given đăng ký thành công, When chuyển sang màn hình vé QR, Then hiện mã QR riêng, mã vé không trùng, thông tin sự kiện (mã, tên, thời gian, địa điểm), họ tên, email, các phiên đã chọn và trạng thái "Vé hợp lệ – Chưa check-in".
- AC2: Given đang mở vé QR, When bấm "Sao chép mã vé" hoặc "Tải vé/In vé", Then mã vé được lưu vào clipboard kèm thông báo xác nhận hoặc mở hộp thoại in / lưu PDF của trình duyệt.
- AC3: Given mở vé trên điện thoại rộng 390px, Then mã QR nằm gọn trên nền trắng dễ quét, nhãn tiếng Việt có dấu, chữ cơ bản 16px, không tràn ngang và nút bấm cao tối thiểu 44px.

**US-M3-03.** Là người tham dự, tôi muốn tra cứu lại vé bằng email hoặc mã vé để mở lại vé QR khi lỡ đóng trình duyệt.
- AC1: Given "nguyenvana@example.com" đã có vé trong hệ thống, When nhập đúng email (không phân biệt hoa thường) hoặc đúng mã vé, Then hiện thông tin tóm tắt và cho mở lại vé QR đầy đủ.
- AC2: Given nhập email hoặc mã vé không tồn tại, When bấm Tra cứu vé, Then báo "Không tìm thấy vé phù hợp" kèm nút quay lại danh sách sự kiện.

**US-M3-04.** Là ban tổ chức, tôi muốn xem, lọc danh sách đăng ký theo sự kiện và mở lại vé QR để theo dõi số lượng người tham dự.
- AC1: Given mở màn hình Danh sách đăng ký, Then hiện 4 thẻ thống kê tự cập nhật: Tổng đăng ký, Đã check-in, Chưa check-in, Số chỗ còn lại.
- AC2: Given đang xem sự kiện đã có người đăng ký, When lọc "Chưa check-in" hoặc tìm "nguyenvana", Then chỉ hiện bản ghi khớp; bấm "Xem vé" mở hộp thoại vé QR.
- AC3: Given chọn sự kiện chưa có ai đăng ký (0/40), Then hiện "Chưa có người đăng ký cho sự kiện này".
- AC4: Given xem trên màn hình nhỏ hơn 768px (như điện thoại 390px), Then bảng tự chuyển thành thẻ dọc dễ đọc, không tràn ngang.