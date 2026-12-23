# Design System v1

Người viết: Trần Thị Mỹ Cơ (VT3 – UI/UX Designer + Frontend). Nguồn sự thật token CSS: `src/app/globals.css` (bản prototype tĩnh đồng bộ trong `docs/02_ThietKe/prototype/styles.css`). Thiết kế đáp ứng `NFR-01` (tiếng Việt có dấu), `NFR-02` (không tràn ngang ở bề rộng `390px`) và `NFR-03` (mỗi thao tác lưu có thông báo rõ bằng tiếng Việt).

## Màu

### Token chính (`:root`)

| Token | Giá trị | Dùng cho |
| --- | --- | --- |
| `--mau-chinh` | `#2563EB` | Nút chính, thanh điều hướng đang chọn, liên kết, biểu tượng meta, thanh tiến độ |
| `--mau-chinh-dam` | `#1D4ED8` | Nút chính và liên kết khi rê chuột, chữ nhãn trạng thái vé hợp lệ |
| `--mau-chinh-nhat` | `#EFF6FF` | Nền nút `.nut-phu` khi rê chuột, mục điều hướng đang chọn, phiên được chọn, thông báo thông tin |
| `--mau-chinh-vien` | `rgba(37, 99, 235, 0.16)` | Viền focus cho nút, ô nhập, ô chọn |
| `--mau-nen` | `#F8FAFC` | Nền trang, nền tiêu đề bảng `.bang-du-lieu th`, nền dòng bảng khi rê chuột |
| `--mau-the` | `#FFFFFF` | Nền thẻ, form, bảng desktop, hộp thoại, header, footer |
| `--mau-nen-phu` | `#F1F5F9` | Nền phụ khi rê chuột, ô nhập disabled, nhãn trung tính, khung mã vé, nền thanh tiến độ |
| `--mau-vien` | `#E2E8F0` | Viền thẻ, đường kẻ bảng, viền ô nhập, viền header/footer |
| `--mau-chu` | `#0F172A` | Chữ chính, nền thông báo nổi mặc định |
| `--mau-chu-phu` | `#475569` | Chữ phụ, nhãn thống kê, tiêu đề cột bảng, nhãn trung tính |
| `--mau-thanh-cong` | `#10B981` | Màu gốc trạng thái thành công |
| `--mau-thanh-cong-dam` | `#047857` | Chữ nhãn thành công, giá trị thống kê thành công |
| `--mau-thanh-cong-nhat` | `#ECFDF5` | Nền nhãn và thông báo thành công |
| `--mau-canh-bao` | `#F59E0B` | Màu gốc cảnh báo sắp đầy, trùng đăng ký |
| `--mau-canh-bao-dam` | `#B45309` | Chữ nhãn cảnh báo, giá trị thống kê cảnh báo |
| `--mau-canh-bao-nhat` | `#FFFBEB` | Nền nhãn và thông báo cảnh báo |
| `--mau-loi` | `#EF4444` | Viền ô nhập lỗi, dấu bắt buộc `*`, thanh tiến độ đầy |
| `--mau-loi-dam` | `#B91C1C` | Chữ nhãn lỗi, lỗi dưới ô nhập (`.loi-truong`), nền nút nguy hiểm `.nut-nguy` |
| `--mau-loi-nhat` | `#FEF2F2` | Nền nhãn lỗi, ô nhập `.loi-o`, thông báo lỗi |

Màu bổ trợ dùng trong thành phần:
- Thông báo (`.thong-bao`): thông tin (`#BFDBFE` / `#1E3A8A`), thành công (`#A7F3D0` / `#065F46`), cảnh báo (`#FDE68A` / `#92400E`), lỗi (`#FECACA` / `#991B1B`).
- Thông báo nổi (`.thong-bao-noi`, nền đậm, chữ trắng): mặc định `#0F172A`, `.ok` `#065F46`, `.canh-bao` `#92400E`, `.loi` `#991B1B`.
- Trạng thái phụ: thanh tiến độ rỗng `.muc-tien-do.rong-tien-do` (`#94A3B8`), chữ ô disabled (`#64748B`), viền thẻ vé khi in (`#CBD5E1`).

### Ánh xạ màu trạng thái vé và sự kiện

- **Vé:**
  - `Vé hợp lệ – Chưa check-in` → `.nhan.tt-HOP_LE` (`.nhan-chinh`, xanh dương nhạt `#EFF6FF`, chữ `#1D4ED8`)
  - `Đã check-in` → `.nhan.tt-DA_CHECK_IN` (`.nhan-thanh-cong`, xanh lá nhạt `#ECFDF5`, chữ `#047857`)
- **Sự kiện (`REQ-14`, `BR-15`, `BR-16`):**
  - `Còn chỗ` → `.nhan.tt-CON_CHO` (xanh lá nhạt)
  - `Sắp đầy` → `.nhan.tt-SAP_DAY` (vàng nhạt)
  - `Đã đủ chỗ` / `Đã hủy` (`CANCELLED`) → `.nhan.tt-DA_DAY` / `.nhan.tt-DA_HUY` (đỏ nhạt)
  - `Chưa có đăng ký` / `Đã bắt đầu` → `.nhan.tt-RONG` (xám nhạt)

## Chữ, khoảng cách và bố cục

- **Font:** `--font` (`'Be Vietnam Pro', 'Segoe UI', system-ui, -apple-system, Arial, sans-serif`); font mã vé/ID: `--font-ma` (`ui-monospace, SFMono-Regular, 'JetBrains Mono', Menlo, Consolas, monospace`).
- **Cỡ chữ:** thân trang và ô nhập `16px` (`1rem`), `line-height: 1.55`; tiêu đề `h1` `22px–28px`, `h2` `18px–22px`, `h3` `1.05rem`; chữ phụ `.chu-nho` `14px`; cỡ chữ tối thiểu **`13px` (`0.8125rem`)** (`.chu-rat-nho`, `.nhan`, `.nhan-phu-thuong-hieu`, `.goi-y-truong`, `.loi-truong`, tiêu đề bảng).
- **Bo góc:** `--bo-goc-nho: 8px`, `--bo-goc: 10px` (mặc định), `--bo-goc-lon: 14px`, `--bo-goc-rat-lon: 18px`, `--bo-goc-tron: 999px`.
- **Đổ bóng:** `--bong-nhe`, `--bong-vua`, `--bong-dam`.
- **Khoảng cách & vùng chạm:** nhịp cơ sở `--khoang: 8px` (`.mt-8`..`.mt-24`, `.mb-0`..`.mb-16`). Vùng chạm tối thiểu `--cham-toi-thieu: 44px` cho nút, ô nhập, tab, liên kết điều hướng và chọn phiên. Khung `.khung`: `max-width: var(--khung-toi-da)` (`1120px`), đệm ngang `16px`.
- **Responsive (mobile-first):**
  - Kiểm tra bắt buộc ở **`390px`** (`NFR-02`) và desktop, không tràn ngang (`body { overflow-x: hidden; }`).
  - `< 768px`: bảng `.bang-du-lieu` tự chuyển sang thẻ dọc hiển thị nhãn bằng thuộc tính `data-label`.
  - `≥ 640px`: lưới sự kiện 2 cột, nút thao tác vé 2 cột, form tra cứu 2 cột, `.hop-thoai` chuyển thành hộp thoại giữa màn hình (`max-width: 480px`).
  - `≥ 768px`: `.the` tăng đệm lên `20px`, `.luoi-thong-ke` 4 cột, `.thanh-loc` 3 cột, `.bo-cuc-chi-tiet` 2 cột, `.khung-bang` bọc khung thẻ.
  - `≥ 1024px`: hiện `.dieu-huong-may-tinh`, ẩn `.nut-menu-di-dong`, lưới sự kiện 3 cột.

## Thành phần

| Thành phần | Class | Quy tắc |
| --- | --- | --- |
| Nút chính | `.nut .nut-chinh` | Cao tối thiểu `44px`; mỗi màn hình 1 nút chính |
| Nút phụ trung tính | `.nut .nut-trung-tinh` | Nền trắng, viền `#E2E8F0`, chữ `#0F172A` |
| Nút phụ viền xanh | `.nut .nut-phu` | Nền trắng, viền `#2563EB`, chữ `#2563EB`, hover `#EFF6FF` |
| Nút nguy hiểm | `.nut .nut-nguy` | Nền `#B91C1C`, chữ trắng; bắt buộc có hộp xác nhận (`BR-27`) |
| Nút lớn / toàn chiều rộng | `.nut-lon`, `.nut-rong`, `.nut-nho`, `.nut-bieu-tuong`, `.nhom-nut` | Cao tối thiểu `44px` (`48px` với `.nut-lon`) |
| Ô nhập | `.truong`, `.nhan-truong`, `.o-nhap`, `.o-chon` | Cao tối thiểu `44px`; nhãn đậm phía trên; dấu `.dau-bat-buoc` cho trường bắt buộc; lỗi gắn `.loi-o` và `.loi-truong` |
| Chọn phiên sự kiện | `.ds-phien`, `.chon-phien` | Checkbox `20px × 20px`; trạng thái `.da-chon`, `.bi-khoa` |
| Thẻ | `.the` | Nền trắng, viền `#E2E8F0`, bo `14px`, đệm `16px` mobile / `20px` từ `768px` |
| Thông báo đầu vùng nội dung | `.thong-bao` + `.bao-thong-tin` / `.bao-ok` / `.bao-canh-bao` / `.bao-loi` | Gồm `.noi-dung-bao` và `.tieu-de-bao` (`NFR-03`) |
| Thông báo nổi | `.khung-toast`, `.thong-bao-noi` (`.ok`, `.canh-bao`, `.loi`) | Ghim đáy màn hình, phản hồi nhanh |
| Nhãn trạng thái | `.nhan .tt-*` | Bo tròn pill, chữ `13px` đậm (`600`) |
| Tab lọc | `.tab`, `button`, `.chon` | `.tab` là khung `flex` bọc các nút `button` bo tròn pill (cao tối thiểu `44px`), nút đang chọn gắn `.chon` |
| Thống kê & bộ lọc | `.luoi-thong-ke`, `.the-thong-ke`, `.thanh-loc` | 2 cột trên mobile, 4 cột từ `768px` |
| Bảng danh sách | `.khung-bang`, `.bang-du-lieu` | Dạng bảng desktop; tự chuyển thẻ dọc dưới `768px` qua `data-label` |
| Hộp thoại (vé QR / xác nhận) | `.lop-phu`, `.hop-thoai` (`.dau-hop-thoai`, `.than-hop-thoai`) | Nền mờ phía sau; bottom-sheet mobile, giữa màn hình từ `640px` |
| Điều hướng & khung trang | `.dau-trang`, `.dieu-huong-may-tinh`, `.lien-ket-nav`, `.ngan-keo-di-dong`, `.lien-ket-nav-di-dong`, `.duong-dan`, `.chan-trang` | Header sticky `64px`; ngăn kéo mobile rộng tối đa `300px` |
| Trạng thái rỗng / tải / lỗi | `.rong`, `.bieu-tuong-rong` | Bo `18px`, căn giữa, `max-width: 560px` |

## Trạng thái màn hình bắt buộc

Mỗi màn hình có dữ liệu phải xử lý 3 trạng thái: **đang tải** (`"Đang tải..."`), **rỗng** (`.rong`, ví dụ `"Chưa có người đăng ký cho sự kiện này"`), **lỗi** (`.thong-bao .bao-loi` với thông báo tiếng Việt rõ ràng).

## In vé

Vé QR (`.ve-qr`, rộng tối đa `480px`). Khi in, ẩn thanh điều hướng, nút và hộp thoại (`.khong-in`, `@media print`).
