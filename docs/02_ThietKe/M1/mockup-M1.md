# Mockup M1 – EventPass

Google Drive: [Bin điền link]
Figma: [Bin điền link]

Class tham chiếu theo prototype/styles.css thực tế; design-system.md đang lệch tên class, chờ Cơ đồng bộ.

| Màn hình | Trạng thái / nội dung | Truy vết | Mã lỗi | Component/class design system | Ảnh |
| --- | --- | --- | --- | --- | --- |
| Đăng nhập | Bình thường; sai mật khẩu; khóa tạm 15 phút; tài khoản bị khóa. Form email/mật khẩu và nút demo trạng thái. | US-M1-01 | E-M1-01, E-M1-02, E-M1-03 | `.card`, `.form-field`, `.form-label`, `.input`, `.btn`, `.btn-primary`, `.btn-secondary`, `.alert`, `.alert-error` | ![Đăng nhập](../../05_Release/hinh/M1/m1-01-dang-nhap.png) |
| Danh sách người dùng | Có dữ liệu; rỗng; lọc theo vai trò và đơn vị. Dưới 768px, bảng `.data-table` tự chuyển thành thẻ dọc. | US-M1-02 | Không có mã lỗi cụ thể trong Acceptance Criteria cho trạng thái rỗng/lọc; CẦN XÁC NHẬN | `.card`, `.filter-bar`, `.select`, `.data-table`, `.badge`, `.badge-success`, `.badge-error`, `.state-panel` | ![Danh sách người dùng](../../05_Release/hinh/M1/m1-02-nguoi-dung.png) |
| Tạo/sửa người dùng | Form trống; lỗi trùng email; lỗi mật khẩu yếu; đổi vai trò/đơn vị và khóa tài khoản. | US-M1-02 | E-M1-04 (thành công), E-M1-05, E-M1-06 | `.card`, `.form-field`, `.form-label`, `.input`, `.select`, `.btn`, `.btn-primary`, `.btn-secondary`, `.alert-success`, `.alert-error` | ![Tạo/sửa người dùng](../../05_Release/hinh/M1/m1-03-tao-sua-nguoi-dung.png) |
| Trang 403 | Hiển thị “Bạn không có quyền truy cập” và nút quay lại đăng nhập. | US-M1-03 | E-M1-07 | `.state-panel`, `.alert`, `.alert-error`, `.btn`, `.btn-primary` | ![Trang 403](../../05_Release/hinh/M1/m1-04-trang-403.png) |
| Danh mục đơn vị tổ chức | Có dữ liệu; rỗng; tên không hợp lệ; trùng tên; xóa đơn vị đã có sự kiện; trạng thái Ngừng hoạt động. Câu báo trùng tên: “Tên đơn vị đã tồn tại. Vui lòng nhập tên khác.” | US-M1-04 | E-M1-08, E-M1-09, E-M1-10 (thông báo chưa chốt) | `.card`, `.data-table`, `.badge`, `.badge-success`, `.badge-neutral`, `.btn`, `.btn-secondary`, `.alert-warning`, `.alert-error`, `.state-panel` | ![Đơn vị tổ chức](../../05_Release/hinh/M1/m1-05-don-vi-to-chuc.png) |

## Chi tiết trạng thái demo

- **Đăng nhập:** dùng nguyên văn “Email hoặc mật khẩu không đúng”, “Tài khoản tạm khóa, vui lòng thử lại sau 15 phút” và “Tài khoản đã bị khóa”.
- **Người dùng:** danh sách có thể lọc theo vai trò/đơn vị; lọc không có kết quả hiển thị trạng thái rỗng.
- **Tạo/sửa người dùng:** dùng nguyên văn “Email đã được sử dụng”, “Mật khẩu tối thiểu 8 ký tự, gồm cả chữ và số” và “Đã tạo người dùng”.
- **Trang 403:** dùng nguyên văn “Bạn không có quyền truy cập”.
- **Đơn vị tổ chức:** dùng nguyên văn “Vui lòng nhập tên đơn vị từ 2 đến 100 ký tự” và “Đơn vị đã có sự kiện, chỉ có thể ngừng hoạt động”. Câu thông báo trùng tên: “Tên đơn vị đã tồn tại. Vui lòng nhập tên khác.”