# User Stories – M4 Check-in và báo cáo

Người viết: Nguyễn Văn Bin (VT1 – PM, kiêm VT4 – Backend), module M4 – Check-in và báo cáo. Cập nhật 24/12/2026, đồng bộ FS-M4, requirements.md và business-rules.md.

Ghi chú căn cứ: REQ-21, REQ-22, REQ-23; BR-19, BR-20, BR-21, BR-28, BR-38; US-M4-01..03. Màn Danh sách check-in là màn phụ trợ thuộc US-M4-02, không tách story riêng. Các câu E-M4-01..06 là đề xuất, chờ BA xác nhận.

**US-M4-01.** Là nhân viên check-in, tôi muốn quét vé QR tại cửa để xác nhận người tham dự nhanh chóng.
- AC1: Given vé hợp lệ chưa dùng của đúng sự kiện, When quét mã, Then trong dưới 15 giây hiện họ tên và “Check-in thành công”.
- AC2: Given vé đã check-in lúc 08:05, When quét lại, Then báo “Vé đã được check-in lúc 08:05” và không tạo bản ghi mới (BR-19, E-M4-01).
- AC3: Given vé của EVT-001, When quét tại EVT-002 hoặc sự kiện đã hủy, Then từ chối với thông báo “Vé không thuộc sự kiện này hoặc sự kiện đã hủy.” (BR-20, E-M4-03).
- AC4: Given sự kiện 08:00–17:00, When quét lúc 06:59, Then từ chối; When quét lúc 07:00, Then được check-in (BR-28, E-M4-04: “Ngoài thời gian check-in của sự kiện.”).
- AC5: Given nhân viên không được giao sự kiện hoặc không đúng đơn vị, When quét, Then trả lỗi 403 “Bạn không có quyền check-in sự kiện này.” (BR-38, E-M4-06).

**US-M4-02.** Là nhân viên check-in, tôi muốn tra cứu đăng ký khi vé lỗi và xem danh sách check-in để người tham dự hợp lệ vẫn được vào và theo dõi được người đã đến.
- AC1: Given mã QR không quét được, When nhập mã vé hoặc email đã đăng ký, Then hiện thông tin đăng ký và cho check-in sau khi xác nhận.
- AC2: Given không có đăng ký khớp, When tra cứu, Then hiện “Mã vé không hợp lệ hoặc không tìm thấy đăng ký.” (E-M4-02/E-M4-05).
- AC3: Given đăng ký đã check-in, When tra cứu, Then hiện giờ check-in và không cho check-in lại (BR-19, E-M4-01).
- AC4: Given nhân viên đơn vị A, When tra cứu sự kiện của đơn vị B, Then trả lỗi 403 (BR-38, E-M4-06).
- AC5: Given sự kiện có N vé đã check-in, When mở danh sách check-in (màn phụ trợ của M4), Then hiển thị mã vé, họ tên, email, giờ check-in và người thực hiện; lọc theo sự kiện; 0 bản ghi hiển thị “Chưa có dữ liệu check-in.”

**US-M4-03.** Là nhân viên Ban tổ chức, tôi muốn xem báo cáo tham dự để biết số người đến và vắng.
- AC1: Given 100 đăng ký và 80 check-in, When mở báo cáo, Then hiện Tổng đăng ký 100, Đã check-in 80, Vắng 20, Tỉ lệ vắng 20% (BR-21).
- AC2: Given 0 đăng ký, When mở báo cáo, Then hiển thị “Chưa có dữ liệu” (BR-21).
- AC3: Given đã kết thúc check-in, When mở báo cáo, Then có số liệu trong dưới 5 phút.
- AC4: Given Ban tổ chức đơn vị A, When mở báo cáo của đơn vị B, Then trả lỗi 403 (BR-38); ADMIN xem được tất cả.