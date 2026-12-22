# Design System v1

Người viết: Trần Thị Mỹ Cơ (VT3 – UI/UX Designer + Frontend). Nguồn sự thật token CSS: `src/app/globals.css` (bản prototype tĩnh đồng bộ trong `docs/02_ThietKe/prototype/styles.css`). Thiết kế đáp ứng `NFR-01` (tiếng Việt có dấu), `NFR-02` (không tràn ngang ở bề rộng `390px`) và `NFR-03` (mỗi thao tác lưu có thông báo rõ bằng tiếng Việt).

## Màu

| Token | Giá trị | Dùng cho |
| --- | --- | --- |
| `--mau-chinh` | #2563EB | Nút chính, thanh điều hướng, liên kết, viền focus |
| `--mau-chinh-dam` | #1D4ED8 | Nút chính khi rê chuột |
| `--mau-chinh-nhat` | #EFF6FF | Tiêu đề bảng, nền nút phụ khi rê chuột |
| `--mau-nen` | #F8FAFC | Nền trang |
| `--mau-the` | #FFFFFF | Nền thẻ, form, bảng, hộp thoại vé QR |
| `--mau-vien` | #E2E8F0 | Viền thẻ, đường kẻ bảng, viền ô nhập |
| `--mau-chu` / `--mau-chu-phu` | #0F172A / #475569 | Chữ chính / chữ phụ |
| `--mau-thanh-cong` | #10B981 | Thông báo thành công, đã check-in |
| `--mau-canh-bao` | #F59E0B | Cảnh báo sắp đầy, trùng đăng ký |
| `--mau-loi` | #EF4444 | Lỗi nhập liệu, sự kiện đã đủ sức chứa, đã hủy |

Màu trạng thái vé và sự kiện:
- Vé: `Vé hợp lệ – Chưa check-in` (xanh dương nhạt), `Đã check-in` (xanh lá nhạt).
- Sự kiện (`REQ-14`, `BR-15`, `BR-16`): `Còn chỗ` (xanh lá nhạt), `Sắp đầy` (vàng nhạt), `Đã đủ chỗ` / `Đã hủy` (`CANCELLED`) (đỏ nhạt), `Chưa có đăng ký` / `Đã bắt đầu` (xám nhạt) (class `.tt-<TRANG_THAI>`).

## Chữ và khoảng cách

- Font: `Be Vietnam Pro`, dự phòng `Segoe UI`, `Arial`. Chữ thân và ô nhập `16px`; tiêu đề trang `24px`; chữ phụ `14px`; không dùng chữ nhỏ hơn `13px`.
- Bo góc `10px`; khoảng cách theo bội số `8px`.
- Responsive: kiểm tra bắt buộc ở bề rộng **`390px`** (`NFR-02`) và desktop, không tràn ngang.

## Thành phần

| Thành phần | Class | Quy tắc |
| --- | --- | --- |
| Nút chính | `.nut` | Cao tối thiểu `44px`; mỗi màn hình 1 nút chính |
| Nút phụ | `.nut .nut-phu` | Viền xanh, nền trắng |
| Nút nguy hiểm | `.nut .nut-nguy` | Dùng cho thao tác cần cảnh báo mạnh, có hộp xác nhận (`BR-27`) |
| Nút lớn | `.nut-lon` | Cao `56px`, rộng `100%`: Hoàn tất đăng ký, Tra cứu vé |
| Ô nhập | `input`, `select` | Cao tối thiểu `44px`; nhãn đậm phía trên; trường tùy chọn ghi rõ *(không bắt buộc)*; lỗi đỏ ngay dưới ô (`.loi-truong`) |
| Thẻ | `.the` | Nền trắng, viền `#E2E8F0`, đệm `20px` |
| Thông báo | `.bao-ok`, `.bao-canh-bao`, `.bao-loi` | Đặt đầu vùng nội dung, sau thao tác (`NFR-03`) |
| Nhãn trạng thái | `.nhan .tt-*` | Bo tròn, chữ `13px` đậm |
| Tab lọc | `.tab` | Nút bo tròn, cao tối thiểu `44px`, tab đang chọn tô xanh |
| Bảng danh sách | `table`, `th`, `td` | Dạng bảng trên desktop; tự chuyển thành thẻ dọc dưới `768px` |
| Hộp thoại vé QR | `.lop-phu`, `.hop-thoai` | Nền mờ phía sau, hộp thoại trắng bo góc `14px` |

## Trạng thái màn hình bắt buộc

Mỗi màn hình có dữ liệu phải xử lý 3 trạng thái: **đang tải** (`"Đang tải..."`), **rỗng** (`.rong`, ví dụ `"Chưa có người đăng ký cho sự kiện này"`), **lỗi** (`.bao-loi` với thông báo tiếng Việt rõ ràng).

## In vé

Vé QR (`.ve-qr`, rộng tối đa `360px`). Khi in, ẩn thanh điều hướng và nút (`.khong-in`, `@media print`).
