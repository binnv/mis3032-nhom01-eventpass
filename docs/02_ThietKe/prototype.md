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
| 1 | Danh sách sự kiện | /su-kien | Người tham dự | Bổ sung ở BC lần 2 |
| 2 | Chi tiết sự kiện và đăng ký | /su-kien/{maSuKien} | Người tham dự | Bổ sung ở BC lần 2 |
| 3 | Vé QR điện tử | /ve/{maVe} | Người tham dự | Bổ sung ở BC lần 2 |
| 4 | Tra cứu vé | /tra-cuu | Người tham dự | Bổ sung ở BC lần 2 |
| 5 | Danh sách đăng ký | /quan-ly/dang-ky | Ban tổ chức | Bổ sung ở BC lần 2 |

## Bảng truy vết Module M3 (đối chiếu tài liệu hiện có ngày 24/12/2026)

| REQ | User Story (`user-stories.md`) | Màn hình / Route prototype | API dự kiến (`API.md`) | Business Rules liên quan | Dữ liệu mẫu / Ghi chú |
| --- | --- | --- | --- | --- | --- |
| `REQ-17` | `US-M3-01` | `#/su-kien` (Danh sách sự kiện) | `GET /api/public/events` | `BR-01`, `BR-15`, `BR-31` | Chỉ hiển thị sự kiện `PUBLISHED` (`EVT-001` 3/50 có 2 phiên, `EVT-002` 50/50 đầy, `EVT-003` 0/40 rỗng); ẩn `DRAFT` và `CANCELLED` |
| `REQ-18` | `US-M3-01` | `#/su-kien/{maSuKien}` (Chi tiết & đăng ký) | `GET /api/public/events/:eventId`, `POST /api/events/:eventId/registrations` | `BR-15`, `BR-16`, `BR-17`, `BR-29`, `BR-31`, `BR-40` *(đề xuất đã có trong `business-rules.md`)*, `BR-41` *(đề xuất đã có trong `business-rules.md`)* | Bắt buộc họ tên, email hợp lệ và ≥ 1 phiên; SĐT/đơn vị tùy chọn (nếu nhập SĐT: 10 số bắt đầu `0`). Chặn trùng email không phân biệt hoa/thường. Mở trực tiếp link `CANCELLED` (vd. `EVT-004` ở `BR-10`/`BR-41`), hết chỗ (`EVT-002`) hoặc đã bắt đầu sẽ khóa form và nêu rõ lý do |
| `REQ-19` | `US-M3-02`, `US-M3-03` | `#/ve/{maVe}` (Vé QR điện tử), `#/tra-cuu` (Tra cứu vé) | `POST /api/events/:eventId/registrations`, `GET /api/tickets/lookup` | `BR-18`, `BR-39` | Mã vé mẫu `EP-EVT001-0001`. Vé QR SVG nội tuyến, hỗ trợ sao chép mã và "Tải vé/In vé". **Chờ chốt BA:** `US-M3-03` AC1 ghi nhập *cả* email **và** mã vé, còn `BR-39` / `API.md` / prototype đang dùng email **hoặc** mã vé |
| `REQ-20` | `US-M3-04` | `#/quan-ly/dang-ky` (Danh sách đăng ký BTC) | `GET /api/events/:eventId/registrations` | `BR-31`, `BR-38` | 4 thẻ thống kê, lọc theo sự kiện/trạng thái, tìm kiếm, bảng responsive dưới `768px`, hộp thoại xem vé QR. Phân quyền đơn vị `BR-38` (403) sẽ kiểm tra ở backend/FS-M3 (prototype tĩnh không có auth) |

## Thay đổi sau khi đồng bộ tài liệu BA (VT2 – 22/12/2026)

| Hạng mục | Trước | Sau |
| --- | --- | --- |
| Mã sự kiện | `EV-2026-01`, `EV-2026-02`, `EV-2026-03` | `EVT-001`, `EVT-002`, `EVT-003` (mẫu `CANCELLED` dùng `EVT-004` theo `BR-10`/`BR-41`) |
| Mã vé mẫu | `EP-SK01-0001` | `EP-EVT001-0001` (nhất quán với `EVT-001`) |
| Trường Số điện thoại | Bắt buộc nhập, lỗi nếu bỏ trống | Không bắt buộc (chỉ bắt buộc họ tên và email); nếu có nhập thì kiểm tra 10 chữ số bắt đầu bằng `0` (`BR-29`) |
| Trạng thái sự kiện | Chưa có trường `status` và giờ bắt đầu | Có `status` (`DRAFT`/`PUBLISHED`/`CANCELLED`) và `startAt`/`endAt`; chỉ hiển thị `PUBLISHED` và chặn đăng ký nếu `CANCELLED`, hết chỗ hoặc đã qua giờ bắt đầu (`BR-15`, `BR-16`, `BR-41`) |
| Mục tiêu responsive | Ghi `360–430px` | Ghi rõ **`390px`** (`NFR-02`) |

## Cập nhật đồng bộ (24/12/2026)
- **Tra cứu vé (`BR-39`):** Bổ sung mã `BR-39` cho `#/tra-cuu`; nếu 1 email đăng ký nhiều sự kiện khác nhau thì hiển thị toàn bộ vé tương ứng. *(Lưu ý chờ BA xác nhận sự khác biệt giữa `BR-39` "email hoặc mã vé" và `US-M3-03` AC1 "email và mã vé".)*
- **Đơn vị tổ chức, SĐT và cỡ chữ:** Hiển thị đơn vị tổ chức (`BR-31`); SĐT là tùy chọn, nếu có nhập thì kiểm tra 10 chữ số bắt đầu bằng `0` (đã đồng bộ vào `BR-29`); cỡ chữ cơ bản `16px` (`Be Vietnam Pro`, `#2563EB`, nút ≥ `44px`).
- **Ẩn/hiện sự kiện `DRAFT` và `CANCELLED` (`BR-15`, `BR-16`, `BR-41`):** Danh sách `#/su-kien` chỉ hiện sự kiện `PUBLISHED` (ẩn `DRAFT` và `CANCELLED`); nếu mở thẳng link `#/su-kien/{maSuKien}` của sự kiện `CANCELLED`, đã hết chỗ hoặc đã qua giờ bắt đầu thì khóa form và báo rõ lý do.
- **Chọn phiên (`BR-40`) & Tải vé/In vé:** Bắt buộc chọn ít nhất 1 phiên hợp lệ trước khi đăng ký (`BR-40`); nút "Tải vé/In vé" hỗ trợ tải hoặc in vé qua trình duyệt.
- **Trạng thái giao diện:** Prototype tĩnh thể hiện trạng thái thành công, rỗng và lỗi *(không mô phỏng trạng thái loading)*, khớp `design-system.md`.
- **Mã `EVT-003` và `EVT-004`:** Trong prototype M3 (`docs/02_ThietKe/prototype/data.js`), `EVT-003` là sự kiện `PUBLISHED` rỗng (`0/40`); ví dụ sự kiện `CANCELLED` ở `BR-10` và `BR-41` trong `business-rules.md` dùng mã `EVT-004` (chưa có trong `data.js` tĩnh).
- **Trạng thái đồng bộ tài liệu chéo:** `BR-40` và `BR-41` đã có mặt trong `docs/01_PhanTich/business-rules.md`, nhưng chưa được đồng bộ sang `docs/00_QuanLy/project-context.md` và `docs/02_ThietKe/API.md`; cột `User Story` của `REQ-17..REQ-20` trong `docs/01_PhanTich/requirements.md` vẫn đang ghi `"Chưa có"`. Các mục này giữ nguyên để BA (`Nguyễn Đăng An`) và nhóm xác nhận.