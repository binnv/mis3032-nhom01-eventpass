# Prototype – Module M3 (Đăng ký và vé QR)

Người viết: Trần Thị Mỹ Cơ (VT3 – UI/UX Designer + Frontend).  
**Vị trí chạy prototype (Báo cáo lần 1):** `docs/02_ThietKe/prototype/index.html` (mở trực tiếp trên trình duyệt, không cần backend hay cài đặt).  
**Ảnh chụp màn hình bản cuối:** lưu tại `docs/05_Release/hinh/` ở Báo cáo lần 2.

## Prompt đã dùng (Antigravity, 22/12/2026)

> Xây dựng prototype web tiếng Việt (`NFR-01`) cho Module M3 – Đăng ký và vé QR của EventPass, ưu tiên hiển thị trên điện thoại (không tràn ngang ở `390px` theo `NFR-02`, nút cao ≥ `44px`), màu chủ đạo `#2563EB`, font `Be Vietnam Pro`. Gồm 5 màn hình:
> 1. Danh sách sự kiện `PUBLISHED` (3 sự kiện mẫu: `EVT-001` còn chỗ `3/50` có 2 phiên kèm diễn giả, `EVT-002` đầy `50/50`, `EVT-003` rỗng `0/40`; ẩn sự kiện `DRAFT`).
> 2. Chi tiết sự kiện và form đăng ký không cần tài khoản (`REQ-18`, `BR-29`): bắt buộc họ tên và email đúng định dạng (SĐT và đơn vị tùy chọn), chặn trùng email không phân biệt hoa thường kèm nút xem lại vé cũ (`BR-17`), khóa khi đủ chỗ (`BR-16`), `CANCELLED` (`BR-10`) hoặc đã qua giờ bắt đầu (`BR-15`).
> 3. Vé QR điện tử duy nhất vẽ SVG nội tuyến (`REQ-19`, `BR-18`), hỗ trợ sao chép mã vé và in vé.
> 4. Tra cứu vé theo email hoặc mã vé.
> 5. Danh sách đăng ký cho Ban tổ chức (`REQ-20`): 4 thẻ thống kê, lọc, tìm kiếm, bảng tự chuyển thành thẻ dưới `768px`, hộp thoại xem vé QR.

## Cách mở và kiểm thử nhanh

1. Mở file `docs/02_ThietKe/prototype/index.html` bằng Chrome/Edge.
2. **Thử đăng ký hợp lệ (`EVT-001`):** chọn ít nhất 1 phiên, nhập họ tên và email chưa trùng (có thể để trống SĐT) → bấm **Hoàn tất đăng ký** → xem vé QR mới sinh (`EP-EVT001-0004`).
3. **Thử chặn trùng email (`BR-17`):** quay lại `EVT-001`, nhập `NGUYENVANA@example.com` → bị từ chối và hiện nút **"Xem lại vé QR cũ"** (`EP-EVT001-0001`).
4. **Thử sự kiện đầy (`EVT-002`):** mở chi tiết → form bị khóa (`50/50`).
5. **Thử sự kiện rỗng (`EVT-003`):** mở **Danh sách đăng ký** → lọc `EVT-003` → hiện trạng thái rỗng `"Chưa có người đăng ký cho sự kiện này"`.
6. **Thử tra cứu vé:** vào **Tra cứu vé** → nhập `nguyenvana@example.com` hoặc `EP-EVT001-0001` → mở vé QR.
7. **Thử mobile `390px` (`NFR-02`):** bật DevTools (`F12`) → Device Toolbar → đặt bề rộng `390px`, kiểm tra không tràn ngang.

## Danh sách màn hình

| # | Màn hình | Đường dẫn (hash prototype) | Người dùng | Requirement / BR | Ảnh bản cuối |
| --- | --- | --- | --- | --- | --- |
| 1 | Danh sách sự kiện | `#/su-kien` | Người tham dự | `REQ-17`, `BR-01`, `BR-15`, `BR-31` | Bổ sung ở BC lần 2 |
| 2 | Chi tiết sự kiện và đăng ký | `#/su-kien/{maSuKien}` | Người tham dự | `REQ-18`, `BR-10`, `BR-15..17`, `BR-29`, `BR-30` | Bổ sung ở BC lần 2 |
| 3 | Vé QR điện tử | `#/ve/{maVe}` | Người tham dự | `REQ-19`, `BR-18`, `NFR-01`, `NFR-02` | Bổ sung ở BC lần 2 |
| 4 | Tra cứu vé | `#/tra-cuu` | Người tham dự | `REQ-19`, `NFR-01`, `NFR-02` | Bổ sung ở BC lần 2 |
| 5 | Danh sách đăng ký | `#/quan-ly/dang-ky` | Ban tổ chức | `REQ-20`, `BR-21`, `NFR-02` | Bổ sung ở BC lần 2 |

## Thay đổi sau khi đồng bộ tài liệu BA (VT2 – 22/12/2026)

| Hạng mục | Trước (bản nháp đầu) | Sau (khớp tài liệu VT2) |
| --- | --- | --- |
| Mã sự kiện | `EV-2026-01`, `EV-2026-02`, `EV-2026-03` | `EVT-001`, `EVT-002`, `EVT-003` (`BR-01`) |
| Mã vé mẫu | `EP-SK01-0001` | `EP-EVT001-0001` (nhất quán với `EVT-001`) |
| Trường Số điện thoại | Bắt buộc nhập, lỗi nếu bỏ trống | Không bắt buộc (`BR-29` chỉ bắt buộc họ tên và email); nếu có nhập thì kiểm tra 10 chữ số bắt đầu bằng `0` |
| Trạng thái sự kiện | Chưa có trường `status` và giờ bắt đầu | Có `status` (`DRAFT`/`PUBLISHED`/`CANCELLED`) và `startAt`/`endAt`; chỉ hiển thị `PUBLISHED` và chặn đăng ký nếu `CANCELLED` hoặc đã qua giờ bắt đầu (`BR-10`, `BR-15`) |
| Mục tiêu responsive | Ghi `360–430px` | Ghi rõ **`390px`** theo `NFR-02` |
