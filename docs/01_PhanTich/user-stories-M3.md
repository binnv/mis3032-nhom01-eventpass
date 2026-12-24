# User Stories – M3

Người viết: Cơ

## M3 – Đăng ký và vé QR (Cơ)

**US-M3-01.** Là người tham dự, tôi muốn xem sự kiện đã công bố và đăng ký không cần tài khoản để giữ chỗ nhanh.
- AC1: Given sự kiện đã công bố, chưa bắt đầu, có 3/50 đăng ký, When nhập họ tên “Phạm Thị Lan”, email “phamthilan@example.com” và đăng ký, Then lưu, báo thành công, số đăng ký thành 4/50 (BR-15, BR-29).
- AC2: Given trống họ tên hoặc email, hoặc email “an.test.vn”, When đăng ký, Then không lưu và báo lỗi dưới ô nhập (BR-29).
- AC3: Given “nguyenvana@example.com” đã đăng ký, When đăng ký lại bằng “NGUYENVANA@example.com”, Then từ chối (BR-17).
- AC4: Given đã đủ 50/50, When mở trang chi tiết, Then form bị khóa, báo hết chỗ (BR-16).
- AC5: Given sự kiện đã hủy hoặc đã qua giờ bắt đầu, When mở bằng link trực tiếp, Then không cho đăng ký và nêu lý do (BR-15).

**US-M3-02.** Là người tham dự, tôi muốn nhận vé QR ngay sau khi đăng ký để check-in nhanh tại cửa.
- AC1: Given đăng ký thành công, When mở màn hình vé, Then hiện mã QR, mã vé không trùng, thông tin sự kiện, họ tên, email, trạng thái “Chưa check-in” (BR-18).
- AC2: Given đang mở vé, When bấm Sao chép mã vé hoặc Tải/In vé, Then sao chép được mã kèm thông báo, hoặc mở hộp thoại in.
- AC3: Given điện thoại rộng 390px, When mở vé, Then mã QR nằm gọn trên nền trắng, không tràn ngang, nút cao tối thiểu 44px.

**US-M3-03.** Là người tham dự, tôi muốn tra cứu lại vé để mở lại mã QR khi lỡ đóng trình duyệt.
- AC1: Given đã có vé, When nhập đúng cả email (không phân biệt hoa thường) hoặc mã vé, Then mở lại được vé QR.
- AC2: Given email hoặc mã vé không khớp, When tra cứu, Then báo “Không tìm thấy vé phù hợp”.

**US-M3-04.** Là nhân viên Ban tổ chức, tôi muốn xem và lọc danh sách đăng ký để theo dõi số người tham dự.
- AC1: Given mở danh sách đăng ký, Then hiện Tổng đăng ký, Đã check-in, Chưa check-in, Số chỗ còn lại.
- AC2: Given sự kiện có người đăng ký, When lọc “Chưa check-in” hoặc tìm “nguyenvana”, Then chỉ hiện bản ghi khớp.
- AC3: Given sự kiện có 0/40 đăng ký, When mở danh sách, Then hiện “Chưa có người đăng ký cho sự kiện này”.
- AC4: Given màn hình dưới 768px, When mở danh sách, Then bảng thành thẻ dọc, không tràn ngang.
- AC5: Given Ban tổ chức đơn vị A, When mở danh sách của sự kiện đơn vị B, Then trả lỗi 403 (BR-38).
