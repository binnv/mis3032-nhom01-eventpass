# Quy trình AS-IS và TO-BE

Người viết: Nguyễn Đăng An (BA). Nguồn: đề bài MIS3032 cho biết EventPass tổ chức khoảng 4 hội thảo/tháng và đang dùng Google Form để đăng ký. Các bước còn lại là giả định của nhóm, không phải kết quả phỏng vấn doanh nghiệp.

## AS-IS – Quy trình hiện tại (Google Form và xử lý thủ công)

```mermaid
flowchart LR
  A[Nhân viên chuẩn bị thông tin sự kiện và phiên] --> B[Nhân viên tạo Google Form]
  B --> C[Người tham dự điền form]
  C --> D[Nhân viên xuất danh sách, kiểm tra trùng và số lượng - tốn thời gian]
  D --> E[Nhân viên gửi xác nhận, lập danh sách check-in]
  E --> F[Nhân viên dò tên/email và đánh dấu tại cửa - tốn thời gian]
  F --> G[Nhân viên đối chiếu số đăng ký và tham dự - tốn thời gian]
  G --> H[Nhân viên đọc, tổng hợp phản hồi - tốn thời gian]
  H --> I[Nhân viên lập báo cáo sau hội thảo]
```

*Các bước “tốn thời gian” là giả định của nhóm, chưa đo thực tế.*

| Bước | Vấn đề | Hậu quả |
| --- | --- | --- |
| A | Thông tin sự kiện và phiên được cập nhật thủ công | Dễ thiếu hoặc sai khi lịch, địa điểm thay đổi |
| B, C | Đăng ký qua Google Form, tách khỏi quản lý sự kiện | Phải đối chiếu dữ liệu giữa nhiều công cụ |
| D, E | Kiểm tra trùng, số lượng và lập danh sách bằng tay | Dễ sót đăng ký trùng, vượt sức chứa, dùng danh sách cũ |
| F | Tìm tên/email thủ công | Check-in chậm, dễ ghi nhận trùng |
| G, H, I | Đối chiếu số liệu và đọc phản hồi bằng tay | Báo cáo chậm, dễ sai |

## TO-BE – Quy trình với EventPass

```mermaid
flowchart LR
  A[Ban tổ chức tạo sự kiện và phiên] --> B{Hệ thống: thông tin hợp lệ?}
  B -- Không --> A
  B -- Có --> C[Ban tổ chức công bố sự kiện]
  C --> D[Người tham dự đăng ký]
  D --> E{Hệ thống: còn chỗ, email chưa trùng?}
  E -- Không --> X[Hệ thống báo lý do]
  E -- Có --> F[Hệ thống cấp vé QR]
  F --> G[Nhân viên check-in quét QR]
  G --> H{Hệ thống: vé hợp lệ, chưa dùng?}
  H -- Không --> Y[Nhân viên xử lý vé lỗi]
  H -- Có --> I[Hệ thống ghi nhận check-in]
  I --> J[Ban tổ chức xem báo cáo tham dự]
  I --> K[Người tham dự gửi phản hồi]
  K --> L[AI tổng hợp, Ban tổ chức kiểm tra]
  C --> M[AI soạn email, Ban tổ chức duyệt và gửi]
  C -.-> N[Ban tổ chức hủy sự kiện]
  N --> O[Hệ thống ngừng đăng ký và chặn check-in]
```

*Đường nét đứt: việc hủy có thể xảy ra bất kỳ lúc nào sau khi công bố. Sự kiện chưa công bố cũng có thể hủy.*

| Thay đổi | Giải quyết vấn đề | Module |
| --- | --- | --- |
| Quản lý sự kiện và phiên tập trung | Hạn chế thiếu, sai thông tin | M2 |
| Đăng ký trên EventPass, kiểm tra trùng và sức chứa | Giảm đối chiếu thủ công, không vượt sức chứa | M3 |
| Vé QR duy nhất, kiểm tra trạng thái khi quét | Check-in nhanh, một vé chỉ dùng một lần | M3, M4 |
| Báo cáo tự động số đăng ký, check-in, tỉ lệ vắng | Giảm thời gian tổng hợp | M4 |
| AI tổng hợp phản hồi và soạn email, người duyệt | Giảm công đọc và soạn, vẫn giữ kiểm soát | M5 |
| Phân quyền theo vai trò | Chặn thao tác ngoài nhiệm vụ | M1 |
| Hủy sự kiện trên hệ thống | Không nhận đăng ký, check-in cho sự kiện đã hủy | M2, M3, M4 |
