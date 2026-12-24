# User Stories – M1

Người viết: Bin

## M1 – Đăng nhập, người dùng, phân quyền (Bin)

**US-M1-01.** Là người dùng nội bộ, tôi muốn đăng nhập bằng email và mật khẩu để vào đúng chức năng của vai trò mình.
- AC1: Given email và mật khẩu đúng, When bấm Đăng nhập, Then vào trang chủ theo vai trò.
- AC2: Given sai mật khẩu, When bấm Đăng nhập, Then hiện “Email hoặc mật khẩu không đúng” (không cho biết sai cái nào).
- AC3: Given đã sai 5 lần liên tiếp, When thử lại trong 15 phút, Then hiện “Tài khoản tạm khóa, vui lòng thử lại sau 15 phút” (BR-33).
- AC4: Given tài khoản Khóa/Ngừng hoạt động, When đăng nhập đúng mật khẩu, Then hiện “Tài khoản đã bị khóa” (BR-37).
- AC5: Given đã đăng nhập, When bấm Đăng xuất, Then về trang đăng nhập; mở lại trang quản trị phải đăng nhập lại.

**US-M1-02.** Là quản trị hệ thống, tôi muốn tạo, sửa, khóa/mở tài khoản và gán vai trò, đơn vị để nhân viên chỉ dùng đúng chức năng của mình.
- AC1: Given email chưa tồn tại, họ tên, vai trò, đơn vị hợp lệ, When bấm Lưu, Then tài khoản ở trạng thái Hoạt động, hiện “Đã tạo người dùng” (BR-34).
- AC2: Given email đã tồn tại, When bấm Lưu, Then hiện “Email đã được sử dụng” (BR-26).
- AC3: Given mật khẩu dưới 8 ký tự, chỉ có chữ hoặc chỉ có số, When bấm Lưu, Then hiện “Mật khẩu tối thiểu 8 ký tự, gồm cả chữ và số” (BR-32).
- AC4: Given người dùng đang Hoạt động, When đổi vai trò/đơn vị hoặc chuyển sang Khóa rồi lưu, Then thông tin được cập nhật, tài khoản bị khóa không đăng nhập được (BR-37).

**US-M1-03.** Là quản trị hệ thống, tôi muốn hệ thống chặn truy cập ngoài quyền để dữ liệu của từng đơn vị không bị xem hoặc sửa nhầm.
- AC1: Given Nhân viên check-in, When mở trang Tạo sự kiện, Then hiện “Bạn không có quyền truy cập” (403).
- AC2: Given Ban tổ chức đơn vị A, When mở danh sách sự kiện, Then chỉ thấy sự kiện của đơn vị A (BR-38).
- AC3: Given Ban tổ chức đơn vị A, When gọi API sự kiện của đơn vị B, Then trả lỗi 403 (BR-38).
- AC4: Given Ban tổ chức hoặc Nhân viên check-in, When gọi API tạo người dùng hoặc đơn vị, Then trả lỗi 403 (BR-25).

**US-M1-04.** Là quản trị hệ thống, tôi muốn quản lý danh mục đơn vị tổ chức để sự kiện được gắn đúng đơn vị phụ trách.
- AC1: Given tên 2–100 ký tự chưa trùng, When bấm Lưu, Then đơn vị xuất hiện với trạng thái Hoạt động (BR-36).
- AC2: Given đơn vị có 3 sự kiện, When bấm Xóa, Then hiện “Đơn vị đã có sự kiện, chỉ có thể ngừng hoạt động” (BR-35).
- AC3: Given tên trống hoặc 1 ký tự, When bấm Lưu, Then hiện “Vui lòng nhập tên đơn vị từ 2 đến 100 ký tự” (BR-36).
- AC4: Given đơn vị đang Hoạt động, When chuyển sang Ngừng hoạt động, Then không còn trong danh sách chọn khi tạo sự kiện, sự kiện cũ giữ nguyên; khôi phục thì xuất hiện lại.
- AC5: Given tên trùng đơn vị khác, When bấm Lưu, Then hiện “Tên đơn vị đã tồn tại. Vui lòng nhập tên khác.” (BR-36).
