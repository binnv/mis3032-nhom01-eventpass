# Prototype – Module M3 (Đăng ký và vé QR)

Người viết: Trần Thị Mỹ Cơ (VT3 – UI/UX Designer + Frontend). Prototype báo cáo lần 1 chạy trực tiếp tại `docs/02_ThietKe/prototype/index.html` (mở trên trình duyệt, không cần backend hay cài đặt); ảnh chụp màn hình bản cuối lưu tại `docs/05_Release/hinh/` ở Báo cáo lần 2.
- **Link chạy thử (GitHub Pages):** https://binnv.github.io/mis3032-nhom01-eventpass/02_ThietKe/prototype/

## Prompt đã dùng (Antigravity, 22/12/2026)

> Xây dựng prototype web tiếng Việt cho Module M3 – Đăng ký và vé QR của EventPass, ưu tiên hiển thị trên điện thoại (không tràn ngang ở `390px`, nút cao ≥ `44px`), màu chủ đạo `#2563EB`, font `Be Vietnam Pro`. Gồm 5 màn hình:
> 1. Danh sách sự kiện `PUBLISHED` (3 sự kiện mẫu: `EVT-001` còn chỗ `3/50` có 2 phiên kèm diễn giả, `EVT-002` đầy `50/50`, `EVT-003` rỗng `0/40`; ẩn sự kiện `DRAFT`).
> 2. Chi tiết sự kiện và form đăng ký không cần tài khoản: bắt buộc họ tên và email đúng định dạng (SĐT và đơn vị tùy chọn), chặn trùng email không phân biệt hoa thường kèm nút xem lại vé cũ, khóa khi đủ chỗ, `CANCELLED` hoặc đã qua giờ bắt đầu.
> 3. Vé QR điện tử duy nhất vẽ SVG nội tuyến, hỗ trợ sao chép mã vé và tải vé/in vé.
> 4. Tra cứu vé theo email hoặc mã vé.
> 5. Danh sách đăng ký cho Ban tổ chức: 4 thẻ thống kê, lọc, tìm kiếm, bảng tự chuyển thành thẻ dưới `768px`, hộp thoại xem vé QR.

## Danh sách màn hình

| # | Màn hình | Đường dẫn | Người dùng | Ảnh |
| --- | --- | --- | --- | --- |
| 1 | Danh sách sự kiện | `#/su-kien` | Người tham dự | Bổ sung ở BC lần 2 |
| 2 | Chi tiết sự kiện và đăng ký | `#/su-kien/{maSuKien}` | Người tham dự | Bổ sung ở BC lần 2 |
| 3 | Vé QR điện tử | `#/ve/{maVe}` | Người tham dự | Bổ sung ở BC lần 2 |
| 4 | Tra cứu vé | `#/tra-cuu` | Người tham dự | Bổ sung ở BC lần 2 |
| 5 | Danh sách đăng ký | `#/quan-ly/dang-ky` | Ban tổ chức | Bổ sung ở BC lần 2 |

## Thay đổi sau khi đồng bộ tài liệu BA (VT2 – 22/12/2026)

| Hạng mục | Trước | Sau |
| --- | --- | --- |
| Mã sự kiện | `EV-2026-01`, `EV-2026-02`, `EV-2026-03` | `EVT-001`, `EVT-002`, `EVT-003` |
| Mã vé mẫu | `EP-SK01-0001` | `EP-EVT001-0001` (nhất quán với `EVT-001`) |
| Trường Số điện thoại | Bắt buộc nhập, lỗi nếu bỏ trống | Không bắt buộc (chỉ bắt buộc họ tên và email); nếu có nhập thì kiểm tra 10 chữ số bắt đầu bằng `0` |
| Trạng thái sự kiện | Chưa có trường `status` và giờ bắt đầu | Có `status` (`DRAFT`/`PUBLISHED`/`CANCELLED`) và `startAt`/`endAt`; chỉ hiển thị `PUBLISHED` và chặn đăng ký nếu `CANCELLED` hoặc đã qua giờ bắt đầu |
| Mục tiêu responsive | Ghi `360–430px` | Ghi rõ **`390px`** |

## Cập nhật đồng bộ (24/12/2026)
- **Tra cứu vé (`BR-32`):** Bổ sung mã `BR-32` cho `#/tra-cuu`; nếu 1 email đăng ký nhiều sự kiện khác nhau thì hiển thị toàn bộ vé tương ứng.
- **Đơn vị tổ chức, SĐT và cỡ chữ:** Hiển thị đơn vị tổ chức (`BR-31`); SĐT là tùy chọn, nếu có nhập thì kiểm tra 10 chữ số bắt đầu bằng `0` (đã đồng bộ vào `BR-29`); cỡ chữ cơ bản `16px` (`Be Vietnam Pro`, `#2563EB`, nút ≥ `44px`).
- **Ẩn/hiện sự kiện `DRAFT` và `CANCELLED`:** Danh sách `#/su-kien` chỉ hiện sự kiện `PUBLISHED` (ẩn `DRAFT` và `CANCELLED`); nếu mở thẳng link `#/su-kien/{maSuKien}` của sự kiện `CANCELLED` hoặc đã qua giờ bắt đầu thì khóa form và báo rõ lý do.
- **Chọn phiên & Tải vé/In vé:** *(chỉnh lại cho khớp code thực tế: bắt buộc chọn ít nhất 1 phiên hay tùy chọn)*; nút "Tải vé/In vé" hỗ trợ tải hoặc in vé qua trình duyệt.
- **Trạng thái giao diện:** Prototype tĩnh thể hiện trạng thái thành công, rỗng và lỗi *(không mô phỏng trạng thái loading)*.
- **Mã `EVT-003`:** Trong prototype M3, `EVT-003` là sự kiện `PUBLISHED` rỗng (`0/40`); ví dụ sự kiện `CANCELLED` ở `BR-10` trong `business-rules.md` đã đổi sang `EVT-004`.