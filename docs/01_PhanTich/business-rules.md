# Business Rules

Người viết: Nguyễn Đăng An (BA). Phiên bản 22/12/2026. Quy tắc do nhóm đặt ra, chưa được EventPass xác nhận. Hai cột cuối điền khi có code và test case.

| Mã | Quy tắc | Ví dụ | Áp dụng trong code | Test |
| --- | --- | --- | --- | --- |
| BR-01 | Mỗi sự kiện phải có mã định danh duy nhất do hệ thống tạo | Sự kiện A: EVT-001, sự kiện B: EVT-002 | Chưa có | Chưa có |
| BR-02 | Tên sự kiện là thông tin bắt buộc | Tên gồm 0 ký tự hoặc 3 dấu cách → không lưu | Chưa có | Chưa có |
| BR-03 | Thời điểm kết thúc sự kiện phải sau thời điểm bắt đầu | 15:00 đến 14:00 là không hợp lệ | Chưa có | Chưa có |
| BR-04 | Sức chứa phải là số nguyên dương | 0 hoặc -5 không hợp lệ | Chưa có | Chưa có |
| BR-05 | Sự kiện phải có ít nhất một phiên hợp lệ trước khi công bố | 0 phiên → không công bố; 1 phiên hợp lệ → được | Chưa có | Chưa có |
| BR-06 | Thời điểm bắt đầu phiên phải trước thời điểm kết thúc phiên | 10:00 đến 09:00 không hợp lệ | Chưa có | Chưa có |
| BR-07 | Thời gian phiên phải nằm trong khoảng thời gian sự kiện | Sự kiện 08:00–17:00, phiên 16:30–17:30 → từ chối | Chưa có | Chưa có |
| BR-08 | Sự kiện mới được tạo có trạng thái DRAFT | Lưu sự kiện mới lúc 10:00 → trạng thái DRAFT | Chưa có | Chưa có |
| BR-09 | Chỉ sự kiện DRAFT mới được chuyển sang PUBLISHED | Sự kiện đã CANCELLED, bấm công bố → từ chối | Chưa có | Chưa có |
| BR-10 | Sự kiện CANCELLED không thể chỉnh sửa hoặc công bố lại | EVT-004 đã hủy, sửa sức chứa 80 → 100: từ chối | Chưa có | Chưa có |
| BR-11 | Chỉ người dùng được phân quyền quản lý sự kiện mới được thao tác | Tài khoản Nhân viên check-in tạo sự kiện → 403 | Chưa có | Chưa có |
| BR-12 | Sửa thời gian sự kiện không được làm phiên nằm ngoài khung giờ | Có phiên 09:00–10:00, đổi giờ bắt đầu sự kiện thành 09:30 → từ chối | Chưa có | Chưa có |
| BR-13 | Không xóa phiên cuối cùng của sự kiện PUBLISHED | Còn 1 phiên, bấm xóa → từ chối | Chưa có | Chưa có |
| BR-14 | Sức chứa mới không nhỏ hơn số đã đăng ký | Đã đăng ký 50, sửa thành 40 → từ chối | Chưa có | Chưa có |
| BR-15 | Chỉ đăng ký được sự kiện PUBLISHED, trước giờ bắt đầu | Sự kiện DRAFT/CANCELLED hoặc bắt đầu 08:00 nhưng đăng ký lúc 08:01 → từ chối | Chưa có | Chưa có |
| BR-16 | Số đăng ký không vượt sức chứa | Sức chứa 100, người thứ 101 → báo hết chỗ | Chưa có | Chưa có |
| BR-17 | Mỗi email chỉ đăng ký 1 lần cho 1 sự kiện (không phân biệt hoa thường) | a@test.vn rồi A@test.vn → từ chối lần 2 | Chưa có | Chưa có |
| BR-18 | Mỗi đăng ký có đúng 1 mã vé QR duy nhất | 100 đăng ký → 100 mã khác nhau | Chưa có | Chưa có |
| BR-19 | Mỗi vé chỉ check-in 1 lần | Quét lần 2 → báo đã check-in lúc 08:05 | Chưa có | Chưa có |
| BR-20 | Vé chỉ hợp lệ cho đúng sự kiện, sự kiện chưa bị hủy | Vé EVT-001 quét tại EVT-002 → từ chối | Chưa có | Chưa có |
| BR-21 | Tỉ lệ vắng = (đăng ký − check-in) / đăng ký; 0 đăng ký thì ghi “Chưa có dữ liệu” | 100 đăng ký, 80 check-in → 20% | Chưa có | Chưa có |
| BR-22 | Chỉ người đã check-in được gửi phản hồi bằng mã vé, sau khi sự kiện kết thúc, 1 lần/sự kiện, điểm 1–5 | Sự kiện kết thúc 17:00: gửi lúc 16:00, chấm điểm 6 hoặc gửi lần 2 → từ chối | Chưa có | Chưa có |
| BR-23 | AI chỉ dùng phản hồi của sự kiện đã chọn; không có dữ liệu thì không tổng hợp | 0 phản hồi → “Chưa có phản hồi” | Chưa có | Chưa có |
| BR-24 | Email do AI soạn phải được người duyệt trước khi gửi | Bản nháp chưa duyệt → nút Gửi bị khóa | Chưa có | Chưa có |
| BR-25 | Chỉ Quản trị hệ thống được tạo tài khoản và gán quyền | BTC mở trang gán quyền → 403 | Chưa có | Chưa có |
| BR-26 | Email tài khoản là duy nhất | Tạo 2 tài khoản btc@test.vn → từ chối lần 2 | Chưa có | Chưa có |
| BR-27 | Chỉ hủy được sự kiện DRAFT hoặc PUBLISHED, phải xác nhận trước khi hủy | Bấm Hủy rồi chọn “Không” → trạng thái giữ nguyên | Chưa có | Chưa có |
| BR-28 | Check-in mở từ 60 phút trước giờ bắt đầu đến khi sự kiện kết thúc | Sự kiện 08:00–17:00: quét lúc 06:59 → từ chối, 07:00 → được | Chưa có | Chưa có |
| BR-29 | Đăng ký phải có họ tên và email đúng định dạng, không cần tài khoản (SĐT và đơn vị tùy chọn; nếu nhập SĐT phải gồm 10 chữ số bắt đầu bằng `0`) | Email “an.test.vn” hoặc SĐT “09123” → từ chối | Chưa có | Chưa có |
| BR-30 | Các phiên trong cùng sự kiện được phép trùng giờ | Phiên A và B cùng 09:00–10:00 → hợp lệ | Chưa có | Chưa có |
| BR-31 | Mỗi sự kiện phải thuộc đúng 1 đơn vị tổ chức | Chưa chọn đơn vị → không lưu | Chưa có | Chưa có |
| BR-32 | Mật khẩu tối thiểu 8 ký tự, có cả chữ và số | “abc12345” → được; “abc123” hoặc “12345678” → từ chối | Chưa có | Chưa có |
| BR-33 | Đăng nhập sai 5 lần liên tiếp thì khóa 15 phút | Sai lần 5 lúc 09:00 → nhập đúng lúc 09:10 vẫn bị từ chối, 09:15 được đăng nhập | Chưa có | Chưa có |
| BR-34 | Mỗi user thuộc đúng 1 vai trò và 1 đơn vị tổ chức | Tạo user chưa chọn đơn vị → không lưu | Chưa có | Chưa có |
| BR-35 | Không xóa đơn vị đã có sự kiện, chỉ chuyển Ngừng hoạt động | Đơn vị có 1 sự kiện, bấm xóa → từ chối | Chưa có | Chưa có |
| BR-36 | Tên đơn vị dài 2–100 ký tự, không trùng | Tên 1 ký tự hoặc 101 ký tự → từ chối | Chưa có | Chưa có |
| BR-37 | Tài khoản Khóa hoặc Ngừng hoạt động không đăng nhập được | Tài khoản đang Khóa, nhập đúng mật khẩu → từ chối | Chưa có | Chưa có |
| BR-38 | Ban tổ chức và Nhân viên check-in chỉ xem, thao tác sự kiện thuộc đơn vị mình (Ban tổ chức gồm cả báo cáo) | Ban tổ chức đơn vị A gọi API sự kiện của đơn vị B → 403 | Chưa có | Chưa có |
| BR-39 | Người tham dự tra cứu lại vé bằng email hoặc mã vé; nếu 1 email có nhiều đăng ký ở các sự kiện khác nhau thì hiển thị toàn bộ vé tương ứng | Tra cứu bằng mã vé không tồn tại → báo không tìm thấy | Chưa có | Chưa có |
| BR-40 | Khi đăng ký sự kiện có phiên, người tham dự phải chọn ít nhất 1 phiên hợp lệ | Chưa chọn phiên nào, bấm Hoàn tất đăng ký → từ chối | Chưa có | Chưa có |
| BR-41 | Mở trực tiếp liên kết sự kiện `CANCELLED`, đã hết chỗ hoặc đã qua giờ bắt đầu phải khóa form đăng ký và hiển thị lý do | Truy cập thẳng link `EVT-004` (`CANCELLED`) → ẩn/khóa nút gửi, báo rõ lý do | Chưa có | Chưa có |