# Mockup M4 – Check-in và báo cáo

Ảnh mockup M4 (Drive): [Bin điền link Drive 02_ThietKe/mockup/M4]

Theo quyết định nhóm, mockup là ảnh chụp lưu Drive `02_ThietKe/mockup/M4` và nhúng vào `docs/05_Release/hinh/M4/`.

| Màn hình | Trạng thái / nội dung | Truy vết | Mã lỗi | Class/component theo `prototype/styles.css` |
| --- | --- | --- | --- | --- |
| Quét QR check-in | Chọn sự kiện `EVT-001 – Hội thảo AI`; khung quét QR; ô nhập mã dự phòng. Trạng thái vé hợp lệ; vé đã check-in; vé thuộc sự kiện khác; check-in ngoài giờ. | US-M4-01 | E-M4-01, E-M4-03, E-M4-04 | `.the`, `.o-chon`, `.o-nhap`, `.nut`, `.nut-chinh`, `.bao-ok`, `.bao-canh-bao`, `.bao-loi`, `.nhan` |
| Nhập mã thủ công / tra cứu đăng ký | Nhập mã vé hoặc email; hiện kết quả đăng ký và nút xác nhận check-in. | US-M4-02 | E-M4-02, E-M4-05 | `.the`, `.truong`, `.nhan-truong`, `.o-nhap`, `.nut`, `.nut-chinh`, `.bao-loi`, `.bao-thong-tin` |
| Kết quả check-in | Thẻ xanh thành công hiển thị tên, mã vé và giờ check-in; có trạng thái lỗi/cảnh báo cho các kết quả không hợp lệ. Câu thông báo lỗi nguyên văn đang chờ BA xác nhận theo FS-M4. | US-M4-01, US-M4-02 | E-M4-01, E-M4-02, E-M4-03, E-M4-04, E-M4-05, E-M4-06 | `.the`, `.thong-bao`, `.bao-ok`, `.bao-canh-bao`, `.bao-loi`, `.nhan`, `.chu-ma` |
| Danh sách check-in | Màn hình phụ trợ M4: lọc theo sự kiện; bảng gồm mã vé, họ tên, email, giờ check-in và người thực hiện; có trạng thái rỗng. | Màn hình phụ trợ M4 (thuộc US-M4-02) | Không có mã lỗi riêng trong FS-M4; trạng thái rỗng là đề xuất | `.the`, `.thanh-loc`, `.o-chon`, `.khung-bang`, `.bang-du-lieu`, `.rong`, `.nhan` |
| Báo cáo tham dự | Thẻ Tổng đăng ký 100, Đã check-in 80, Vắng 20, Tỉ lệ vắng 20%; khi có 0 đăng ký hiển thị “Chưa có dữ liệu”. | US-M4-03 | Không có mã lỗi riêng trong FS-M4 | `.luoi-thong-ke`, `.the-thong-ke`, `.gia-tri-thong-ke`, `.bao-thong-tin`, `.rong` |

**Ghi chú:** Các câu E-M4-01, E-M4-03 và E-M4-04 trong ảnh là đề xuất, chờ BA xác nhận.

## Ảnh mockup M4

### Quét QR check-in

![Quét QR check-in](../../05_Release/hinh/M4/m4-01-quet-qr.png)

### Nhập mã thủ công

![Nhập mã thủ công](../../05_Release/hinh/M4/m4-02-nhap-ma-thu-cong.png)

### Kết quả check-in

![Kết quả check-in](../../05_Release/hinh/M4/m4-03-ket-qua-check-in.png)

### Danh sách check-in

![Danh sách check-in](../../05_Release/hinh/M4/m4-04-danh-sach-check-in.png)

### Báo cáo tham dự

![Báo cáo tham dự](../../05_Release/hinh/M4/m4-05-bao-cao-tham-du.png)