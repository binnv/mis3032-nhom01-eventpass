# User Stories M1 – EventPass

Module: M1 – Đăng nhập, người dùng, phân quyền, đơn vị tổ chức  
Phụ trách: Nguyễn Văn Bin (VT1 – PM) – Nhóm 1  
Phiên bản: Nháp v0.2 – 21/12/2026  
Các quy tắc và con số bên dưới là đề xuất để nhóm thống nhất.

## 1. Vai trò và quyền đề xuất

| Chức năng | Quản trị hệ thống | Ban tổ chức | Nhân viên check-in |
| --- | --- | --- | --- |
| Quản lý người dùng và gán vai trò (M1) | Có | Không | Không |
| Quản lý danh mục đơn vị tổ chức (M1) | Có | Không | Không |
| Tạo và sửa sự kiện (M2) | Có | Có, chỉ đơn vị của mình | Không |
| Xem báo cáo tham dự (M4) | Có | Có, chỉ đơn vị của mình | Không |
| Quét vé check-in (M4) | Có | Không | Có, chỉ sự kiện được giao |

Người tham dự không cần tài khoản đăng nhập; họ đăng ký qua trang công khai (M3).

## 2. Business Rules đề xuất cho M1

| Mã | Quy tắc | Ví dụ |
| --- | --- | --- |
| BR-32 | Mật khẩu tối thiểu 8 ký tự, có cả chữ và số | abc12345 hợp lệ; abcdefgh hoặc 12345678 bị từ chối |
| BR-33 | Đăng nhập sai 5 lần liên tiếp thì khóa tài khoản 15 phút | Sai lần thứ 5 lúc 09:00 thì đăng nhập lại được sau 09:15 |
| BR-26 | Email là duy nhất trong hệ thống | Đã có an@due.edu.vn thì không tạo thêm tài khoản cùng email |
| BR-34 | Mỗi người dùng thuộc đúng một vai trò và một đơn vị tổ chức | Ban tổ chức đơn vị A không thấy sự kiện của đơn vị B |
| BR-35 | Không xóa đơn vị đã có sự kiện; chỉ được chuyển sang trạng thái Ngừng hoạt động | Đơn vị có 3 sự kiện thì chỉ được tắt, không được xóa |
| BR-36 | Tên đơn vị tổ chức dài 2–100 ký tự và không trùng trong hệ thống | Nhập 1 ký tự hoặc trùng tên đơn vị đã có đều bị từ chối |
| BR-37 | Tài khoản ở trạng thái Khóa/Ngừng hoạt động không được đăng nhập | Tài khoản bị Admin khóa thì đăng nhập đúng mật khẩu vẫn bị chặn |

## 3. User Stories

### US-M1-01 – Đăng nhập

Là người dùng nội bộ (quản trị, ban tổ chức, nhân viên check-in), tôi muốn đăng nhập bằng email và mật khẩu để vào đúng chức năng dành cho vai trò của mình.

- **AC1:** Given tài khoản hợp lệ và mật khẩu đúng, When tôi bấm Đăng nhập, Then hệ thống chuyển tôi đến trang chủ theo vai trò.
- **AC2:** Given tôi nhập sai mật khẩu, When tôi bấm Đăng nhập, Then hệ thống báo “Email hoặc mật khẩu không đúng” và không cho biết trường nào sai (theo BR-33).
- **AC3:** Given tôi đã nhập sai 5 lần liên tiếp, When tôi thử lần thứ 6 trong vòng 15 phút, Then hệ thống báo “Tài khoản tạm khóa, vui lòng thử lại sau 15 phút” (BR-33).
- **AC4:** Given tài khoản của tôi đang ở trạng thái Khóa/Ngừng hoạt động, When tôi đăng nhập đúng mật khẩu, Then hệ thống báo “Tài khoản đã bị khóa” và không cho vào hệ thống (BR-37).
- **AC5:** Given tôi đã đăng nhập, When tôi bấm Đăng xuất, Then hệ thống xóa phiên và chuyển tôi về trang Đăng nhập; khi tôi mở lại đường dẫn khu quản trị, hệ thống yêu cầu đăng nhập lại.

---

### US-M1-02 – Tạo và quản lý người dùng, gán vai trò

Là quản trị hệ thống, tôi muốn tạo tài khoản, sửa thông tin, khóa/mở và gán vai trò, đơn vị cho từng người để nhân viên chỉ dùng được đúng chức năng của mình.

- **AC1:** Given tôi nhập email chưa tồn tại, họ tên, vai trò và đơn vị hợp lệ, When tôi bấm Lưu, Then tài khoản được tạo với trạng thái Hoạt động và hệ thống báo “Đã tạo người dùng”.
- **AC2:** Given email đã tồn tại, When tôi bấm Lưu, Then hệ thống báo “Email đã được sử dụng” và không tạo tài khoản (BR-26).
- **AC3:** Given mật khẩu không đạt quy tắc (dưới 8 ký tự, hoặc chỉ có chữ, hoặc chỉ có số), When tôi bấm Lưu, Then hệ thống báo “Mật khẩu tối thiểu 8 ký tự, gồm cả chữ và số” và không lưu (BR-32).
- **AC4:** Given một người dùng đang Hoạt động, When tôi đổi vai trò/đơn vị hoặc chuyển sang Khóa rồi bấm Lưu, Then thông tin được cập nhật và người dùng bị khóa không thể đăng nhập (BR-37).

---

### US-M1-03 – Phân quyền theo vai trò

Là quản trị hệ thống, tôi muốn hệ thống chặn truy cập vào chức năng ngoài quyền để dữ liệu của từng đơn vị không bị xem hoặc sửa nhầm.

- **AC1:** Given tôi đăng nhập bằng tài khoản Nhân viên check-in, When tôi mở trang Tạo sự kiện, Then hệ thống báo “Bạn không có quyền truy cập” (mã 403) và không hiển thị dữ liệu.
- **AC2:** Given tôi là Ban tổ chức của đơn vị A, When tôi mở danh sách sự kiện, Then tôi chỉ thấy sự kiện của đơn vị A (BR-34).
- **AC3:** Given tôi là Ban tổ chức của đơn vị A, When tôi gọi trực tiếp đường dẫn API của một sự kiện thuộc đơn vị B, Then hệ thống trả lỗi 403.
- **AC4:** Given tôi là Ban tổ chức hoặc Nhân viên check-in, When tôi gọi trực tiếp API tạo người dùng hoặc thêm đơn vị tổ chức của M1, Then hệ thống trả lỗi 403.

---

### US-M1-04 – Quản lý danh mục đơn vị tổ chức

Là quản trị hệ thống, tôi muốn thêm, sửa, ngừng hoạt động/khôi phục các đơn vị tổ chức để sự kiện được gắn đúng đơn vị phụ trách.

- **AC1:** Given tôi nhập tên đơn vị từ 2 đến 100 ký tự và chưa trùng, When tôi bấm Lưu, Then đơn vị xuất hiện trong danh sách với trạng thái Hoạt động.
- **AC2:** Given đơn vị đã có 3 sự kiện, When tôi bấm Xóa, Then hệ thống báo “Đơn vị đã có sự kiện, chỉ có thể ngừng hoạt động” và không xóa (BR-35).
- **AC3:** Given tôi để trống tên đơn vị hoặc nhập tên chỉ 1 ký tự, When tôi bấm Lưu, Then hệ thống báo “Vui lòng nhập tên đơn vị từ 2 đến 100 ký tự” (BR-36).
- **AC4:** Given đơn vị đang Hoạt động, When tôi chuyển sang Ngừng hoạt động, Then đơn vị không còn xuất hiện trong danh sách chọn khi tạo sự kiện mới, nhưng các sự kiện cũ vẫn giữ nguyên; When tôi khôi phục Hoạt động, Then đơn vị xuất hiện trở lại trong danh sách chọn.
- **AC5:** Given tôi sửa tên đơn vị trùng với một đơn vị khác, When tôi bấm Lưu, Then hệ thống báo “Tên đơn vị đã tồn tại. Vui lòng nhập tên khác.” và không lưu.

## 4. Màn hình cần vẽ mockup

| Màn hình | Trạng thái cần có | Truy vết |
| --- | --- | --- |
| Đăng nhập | Bình thường, lỗi sai mật khẩu, tài khoản bị khóa tạm 15 phút, tài khoản bị Admin khóa | US-M1-01 |
| Danh sách người dùng | Có dữ liệu, rỗng, bộ lọc theo vai trò/đơn vị | US-M1-02 |
| Tạo/sửa người dùng | Form trống, lỗi trùng email, lỗi mật khẩu yếu, đổi vai trò/khóa tài khoản | US-M1-02 |
| Thông báo không có quyền | Trang 403 | US-M1-03 |
| Danh mục đơn vị tổ chức | Có dữ liệu, rỗng, lỗi trùng tên, lỗi khi xóa đơn vị đã có sự kiện, trạng thái Ngừng hoạt động | US-M1-04 |

## 5. Truy vết sơ bộ

| Story | Business Rule | Màn hình | Mã REQ |
| --- | --- | --- | --- |
| US-M1-01 | BR-33, BR-37 | Đăng nhập | REQ-02 |
| US-M1-02 | BR-32, BR-26, BR-37 | Danh sách và form người dùng | REQ-03 |
| US-M1-03 | BR-34 | Trang 403, danh sách sự kiện | REQ-01 |
| US-M1-04 | BR-35, BR-36 | Danh mục đơn vị tổ chức | REQ-04 |

Mã REQ theo requirements.md của BA; An xác nhận lại mapping.

## 6. Ghi chú phối hợp nhóm và AI Usage Log

- Phối hợp với BA (An – M2): Chốt lại mã REQ-xx, BR-xx chung cho toàn nhóm; thống nhất thuật ngữ “đơn vị tổ chức”, “sự kiện”, “phiên”, “vé QR” với M2 (An), M3 (Cơ), M4 (Huân).
- Phối hợp với UI/UX (Cơ – M3): Dùng bảng mục 4 để vẽ mockup/prototype M1.
- AI Usage Log (bắt buộc theo môn học): Khi đưa file này vào báo cáo, cần đính kèm nhật ký AI cá nhân của Bin, trong đó ghi rõ ít nhất 01 lần AI đề xuất sai/chưa đủ và cách Bin đã sửa (ví dụ: AI ban đầu chỉ viết 3 AC cho US-M1-04, thiếu AC sửa tên trùng và ngừng hoạt động; Bin đã bổ sung AC4, AC5 và BR-36, BR-37).