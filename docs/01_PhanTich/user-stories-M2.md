# User Stories

Người viết: Nguyễn Đăng An (BA). Mẫu: **Là** [vai trò], **tôi muốn** [hành động] **để** [lợi ích]. Acceptance Criteria dạng Given/When/Then.

## M2 – Sự kiện và phiên (An)

**US-M2-01.** Là nhân viên Ban tổ chức, tôi muốn tạo và cập nhật sự kiện để quản lý thông tin ở một nơi.
- AC1: Given đã nhập tên, giờ 08:00–17:00 ngày 12/01/2027, sức chứa 100 và chọn đơn vị tổ chức, When bấm Lưu, Then sự kiện có mã duy nhất, trạng thái DRAFT (BR-01, BR-08).
- AC2: Given tên chỉ gồm 3 dấu cách hoặc chưa chọn đơn vị, When bấm Lưu, Then báo lỗi và không lưu (BR-02, BR-31).
- AC3: Given giờ bắt đầu 15:00, When nhập giờ kết thúc 14:00 hoặc sức chứa 0 rồi lưu, Then báo lỗi đúng trường bị sai (BR-03, BR-04).
- AC4: Given đã có 50 đăng ký, When sửa sức chứa thành 40, Then từ chối và giữ sức chứa cũ (BR-14).
- AC5: Given có phiên 09:00–10:00, When đổi giờ bắt đầu sự kiện thành 09:30, Then từ chối (BR-12).
- AC6: Given tài khoản Nhân viên check-in, When gọi chức năng tạo sự kiện, Then trả lỗi 403 (BR-11).

**US-M2-02.** Là nhân viên Ban tổ chức, tôi muốn xem và tìm sự kiện để mở nhanh sự kiện cần xử lý.
- AC1: Given đơn vị tôi có 2 sự kiện, When mở danh sách, Then mỗi dòng hiện mã, tên, thời gian, trạng thái.
- AC2: Given có “Hội thảo AI” (EVT-001), When tìm “ai” hoặc “EVT-001”, Then sự kiện này xuất hiện.
- AC3: Given không có sự kiện khớp “xyz”, When tìm, Then hiện “Không tìm thấy sự kiện”.
- AC4: Given EVT-001 có 2 phiên, When mở chi tiết, Then hiện thông tin sự kiện và đủ 2 phiên.
- AC5: Given tôi thuộc đơn vị A, When mở sự kiện của đơn vị B qua API, Then trả lỗi 403 (BR-38).

**US-M2-03.** Là nhân viên Ban tổ chức, tôi muốn thêm, sửa, xóa phiên để quản lý lịch trình hội thảo.
- AC1: Given sự kiện 08:00–17:00 chưa bị hủy, When thêm phiên 09:00–10:00, Then phiên xuất hiện trong chi tiết.
- AC2: Given sự kiện 08:00–17:00, When lưu phiên 10:00–09:00 hoặc 16:30–17:30, Then báo lỗi và không lưu (BR-06, BR-07).
- AC3: Given đã có phiên 09:00–10:00, When sửa thành 10:00–11:00, Then giờ mới được lưu.
- AC4: Given đã có phiên 09:00–10:00, When thêm phiên khác cùng giờ, Then cho lưu (BR-30).
- AC5: Given sự kiện PUBLISHED chỉ còn 1 phiên, When xóa phiên đó, Then từ chối (BR-13).
- AC6: Given sự kiện CANCELLED, When thêm, sửa hoặc xóa phiên, Then từ chối (BR-10).

**US-M2-04.** Là nhân viên Ban tổ chức, tôi muốn công bố hoặc hủy sự kiện để kiểm soát việc mở đăng ký.
- AC1: Given sự kiện DRAFT có 1 phiên hợp lệ, When bấm Công bố, Then trạng thái thành PUBLISHED (BR-09).
- AC2: Given sự kiện DRAFT có 0 phiên, When bấm Công bố, Then từ chối và nêu lý do (BR-05).
- AC3: Given sự kiện DRAFT hoặc PUBLISHED, When bấm Hủy và xác nhận, Then trạng thái thành CANCELLED (BR-27).
- AC4: Given hộp xác nhận hủy đang mở, When chọn “Không”, Then trạng thái giữ nguyên (BR-27).
- AC5: Given sự kiện CANCELLED, When công bố hoặc chỉnh sửa, Then từ chối (BR-10).
