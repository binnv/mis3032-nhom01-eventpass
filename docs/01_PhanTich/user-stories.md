# User Stories

Người viết: mỗi thành viên viết story cho module của mình; An rà soát. Mẫu: **Là** [vai trò], **tôi muốn** [hành động] **để** [lợi ích]. Acceptance Criteria dạng Given/When/Then.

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

## M2 – Sự kiện và phiên (An)

**US-M2-01.** Là nhân viên Ban tổ chức, tôi muốn tạo và cập nhật sự kiện để quản lý thông tin ở một nơi.
- AC1: Given đã nhập tên, giờ 08:00–17:00 ngày 12/01/2027, sức chứa 100 và chọn đơn vị tổ chức, When bấm Lưu, Then sự kiện có mã duy nhất, trạng thái DRAFT (BR-01, BR-08).
- AC2: Given tên chỉ gồm 3 dấu cách hoặc chưa chọn đơn vị, When bấm Lưu, Then báo lỗi và không lưu (BR-02, BR-31).
- AC3: Given giờ bắt đầu 15:00, When nhập giờ kết thúc 14:00 hoặc sức chứa 0 rồi lưu, Then báo lỗi đúng trường bị sai (BR-03, BR-04).
- AC4: Given đã có 50 đăng ký, When sửa sức chứa thành 40, Then từ chối và giữ sức chứa cũ (BR-14).
- AC5: Given có phiên 09:00–10:00, When đổi giờ bắt đầu sự kiện thành 09:30, Then từ chối (BR-12).
- AC6: Given tài khoản Nhân viên check-in, When gọi chức năng tạo sự kiện, Then trả lỗi 403 (BR-11).

**US-M2-02.** Là nhân viên Ban tổ chức, tôi muốn xem và tìm sự kiện để mở nhanh sự kiện cần xử lý.
- AC1: Given đơn vị tôi có 2 sự kiện, When mở danh sách, Then mỗi dòng hiện mã, tên, thời gian, trạng thái.
- AC2: Given có “Hội thảo AI” (EVT-001), When tìm “ai” hoặc “EVT-001”, Then sự kiện này xuất hiện.
- AC3: Given không có sự kiện khớp “xyz”, When tìm, Then hiện “Không tìm thấy sự kiện”.
- AC4: Given EVT-001 có 2 phiên, When mở chi tiết, Then hiện thông tin sự kiện và đủ 2 phiên.
- AC5: Given tôi thuộc đơn vị A, When mở sự kiện của đơn vị B qua API, Then trả lỗi 403 (BR-38).

**US-M2-03.** Là nhân viên Ban tổ chức, tôi muốn thêm, sửa, xóa phiên để quản lý lịch trình hội thảo.
- AC1: Given sự kiện 08:00–17:00 chưa bị hủy, When thêm phiên 09:00–10:00, Then phiên xuất hiện trong chi tiết.
- AC2: Given sự kiện 08:00–17:00, When lưu phiên 10:00–09:00 hoặc 16:30–17:30, Then báo lỗi và không lưu (BR-06, BR-07).
- AC3: Given đã có phiên 09:00–10:00, When sửa thành 10:00–11:00, Then giờ mới được lưu.
- AC4: Given đã có phiên 09:00–10:00, When thêm phiên khác cùng giờ, Then cho lưu (BR-30).
- AC5: Given sự kiện PUBLISHED chỉ còn 1 phiên, When xóa phiên đó, Then từ chối (BR-13).
- AC6: Given sự kiện CANCELLED, When thêm, sửa hoặc xóa phiên, Then từ chối (BR-10).

**US-M2-04.** Là nhân viên Ban tổ chức, tôi muốn công bố hoặc hủy sự kiện để kiểm soát việc mở đăng ký.
- AC1: Given sự kiện DRAFT có 1 phiên hợp lệ, When bấm Công bố, Then trạng thái thành PUBLISHED (BR-09).
- AC2: Given sự kiện DRAFT có 0 phiên, When bấm Công bố, Then từ chối và nêu lý do (BR-05).
- AC3: Given sự kiện DRAFT hoặc PUBLISHED, When bấm Hủy và xác nhận, Then trạng thái thành CANCELLED (BR-27).
- AC4: Given hộp xác nhận hủy đang mở, When chọn “Không”, Then trạng thái giữ nguyên (BR-27).
- AC5: Given sự kiện CANCELLED, When công bố hoặc chỉnh sửa, Then từ chối (BR-10).

## M3 – Đăng ký và vé QR (Cơ)

**US-M3-01.** Là người tham dự, tôi muốn xem sự kiện đã công bố và đăng ký không cần tài khoản để giữ chỗ nhanh.
- AC1: Given sự kiện đã công bố, chưa bắt đầu, có 3/50 đăng ký, When nhập họ tên “Phạm Thị Lan”, email “phamthilan@example.com” và đăng ký, Then lưu, báo thành công, số đăng ký thành 4/50 (BR-15, BR-29).
- AC2: Given trống họ tên hoặc email, hoặc email “an.test.vn”, When đăng ký, Then không lưu và báo lỗi dưới ô nhập (BR-29).
- AC3: Given “nguyenvana@example.com” đã đăng ký, When đăng ký lại bằng “NGUYENVANA@example.com”, Then từ chối (BR-17).
- AC4: Given đã đủ 50/50, When mở trang chi tiết, Then form bị khóa, báo hết chỗ (BR-16).
- AC5: Given sự kiện đã hủy hoặc đã qua giờ bắt đầu, When mở bằng link trực tiếp, Then không cho đăng ký và nêu lý do (BR-15).

**US-M3-02.** Là người tham dự, tôi muốn nhận vé QR ngay sau khi đăng ký để check-in nhanh tại cửa.
- AC1: Given đăng ký thành công, When mở màn hình vé, Then hiện mã QR, mã vé không trùng, thông tin sự kiện, họ tên, email, trạng thái “Chưa check-in” (BR-18).
- AC2: Given đang mở vé, When bấm Sao chép mã vé hoặc Tải/In vé, Then sao chép được mã kèm thông báo, hoặc mở hộp thoại in.
- AC3: Given điện thoại rộng 390px, When mở vé, Then mã QR nằm gọn trên nền trắng, không tràn ngang, nút cao tối thiểu 44px.

**US-M3-03.** Là người tham dự, tôi muốn tra cứu lại vé để mở lại mã QR khi lỡ đóng trình duyệt.
- AC1: Given đã có vé, When nhập đúng cả email (không phân biệt hoa thường) hoặc mã vé, Then mở lại được vé QR.
- AC2: Given email hoặc mã vé không khớp, When tra cứu, Then báo “Không tìm thấy vé phù hợp”.

**US-M3-04.** Là nhân viên Ban tổ chức, tôi muốn xem và lọc danh sách đăng ký để theo dõi số người tham dự.
- AC1: Given mở danh sách đăng ký, Then hiện Tổng đăng ký, Đã check-in, Chưa check-in, Số chỗ còn lại.
- AC2: Given sự kiện có người đăng ký, When lọc “Chưa check-in” hoặc tìm “nguyenvana”, Then chỉ hiện bản ghi khớp.
- AC3: Given sự kiện có 0/40 đăng ký, When mở danh sách, Then hiện “Chưa có người đăng ký cho sự kiện này”.
- AC4: Given màn hình dưới 768px, When mở danh sách, Then bảng thành thẻ dọc, không tràn ngang.
- AC5: Given Ban tổ chức đơn vị A, When mở danh sách của sự kiện đơn vị B, Then trả lỗi 403 (BR-38).

## M4 – Check-in và báo cáo (Bin kiêm VT4)

**US-M4-01.** Là nhân viên check-in, tôi muốn quét vé QR tại cửa để xác nhận người tham dự nhanh chóng.
- AC1: Given vé hợp lệ chưa dùng của đúng sự kiện, When quét mã, Then trong dưới 15 giây hiện họ tên và “Check-in thành công”.
- AC2: Given vé đã check-in lúc 08:05, When quét lại, Then báo “Vé đã được check-in lúc 08:05” và không tạo bản ghi mới (BR-19, E-M4-01).
- AC3: Given vé của EVT-001, When quét tại EVT-002 hoặc sự kiện đã hủy, Then từ chối với thông báo “Vé không thuộc sự kiện này hoặc sự kiện đã hủy.” (BR-20, E-M4-03).
- AC4: Given sự kiện 08:00–17:00, When quét lúc 06:59, Then từ chối; When quét lúc 07:00, Then được check-in (BR-28, E-M4-04: “Ngoài thời gian check-in của sự kiện.”).
- AC5: Given nhân viên không được giao sự kiện hoặc không đúng đơn vị, When quét, Then trả lỗi 403 “Bạn không có quyền check-in sự kiện này.” (BR-38, E-M4-06).

**US-M4-02.** Là nhân viên check-in, tôi muốn tra cứu đăng ký khi vé lỗi và xem danh sách check-in để người tham dự hợp lệ vẫn được vào và theo dõi được người đã đến.
- AC1: Given mã QR không quét được, When nhập mã vé hoặc email đã đăng ký, Then hiện thông tin đăng ký và cho check-in sau khi xác nhận.
- AC2: Given không có đăng ký khớp, When tra cứu, Then hiện “Mã vé không hợp lệ hoặc không tìm thấy đăng ký.” (E-M4-02/E-M4-05).
- AC3: Given đăng ký đã check-in, When tra cứu, Then hiện giờ check-in và không cho check-in lại (BR-19, E-M4-01).
- AC4: Given nhân viên đơn vị A, When tra cứu sự kiện của đơn vị B, Then trả lỗi 403 (BR-38, E-M4-06).
- AC5: Given sự kiện có N vé đã check-in, When mở danh sách check-in (màn phụ trợ của M4), Then hiển thị mã vé, họ tên, email, giờ check-in và người thực hiện; lọc theo sự kiện; 0 bản ghi hiển thị “Chưa có dữ liệu check-in.”

**US-M4-03.** Là nhân viên Ban tổ chức, tôi muốn xem báo cáo tham dự để biết số người đến và vắng.
- AC1: Given 100 đăng ký và 80 check-in, When mở báo cáo, Then hiện Tổng đăng ký 100, Đã check-in 80, Vắng 20, Tỉ lệ vắng 20% (BR-21).
- AC2: Given 0 đăng ký, When mở báo cáo, Then hiển thị “Chưa có dữ liệu” (BR-21).
- AC3: Given đã kết thúc check-in, When mở báo cáo, Then có số liệu trong dưới 5 phút.
- AC4: Given Ban tổ chức đơn vị A, When mở báo cáo của đơn vị B, Then trả lỗi 403 (BR-38); ADMIN xem được tất cả.

**Ghi chú M4:**
- Các câu thông báo E-M4-01..06 là đề xuất của M4, chờ BA xác nhận lại (An đã off; đã ghi decision-log).
- Màn hình Danh sách check-in là màn phụ trợ thuộc US-M4-02, không tách thành User Story riêng.
- Căn cứ: REQ-21, REQ-22, REQ-23; BR-19, BR-20, BR-21, BR-28, BR-38.
## M5 – AI phản hồi và email (Đạt)

**US-M5-01.** Là người tham dự đã check-in, tôi muốn gửi điểm và nhận xét sau sự kiện để Ban tổ chức hiểu trải nghiệm của tôi.
- AC1: Given đã check-in và sự kiện đã kết thúc, When nhập mã vé, điểm nguyên 1–5 và gửi, Then lưu phản hồi đúng sự kiện (BR-22).
- AC2: Given sự kiện chưa kết thúc hoặc vé chưa check-in, When gửi, Then từ chối (BR-22).
- AC3: Given đã gửi phản hồi, When gửi lần hai, Then từ chối (BR-22).
- AC4: Given điểm 0, 6 hoặc 3,5, When gửi, Then báo điểm phải là số nguyên 1–5 (BR-22).

**US-M5-02.** Là nhân viên Ban tổ chức, tôi muốn AI tổng hợp phản hồi theo sự kiện để nắm nhanh điểm mạnh và vấn đề.
- AC1: Given EVT-001 có phản hồi, When yêu cầu tổng hợp, Then trong dưới 10 phút hiện tổng quan, điểm tốt, điểm cần cải thiện, chủ đề, hạn chế, chỉ từ phản hồi EVT-001 (BR-23).
- AC2: Given EVT-003 không có phản hồi, When yêu cầu tổng hợp, Then hiện “Chưa có phản hồi” và không gọi AI (BR-23).
- AC3: Given phản hồi không nhắc diễn giả, When AI tổng hợp, Then không khẳng định người tham dự khen hay chê diễn giả.
- AC4: Given AI timeout hoặc trả sai định dạng, When xử lý, Then báo lỗi, không lưu như kết quả thành công, cho tự tổng hợp thủ công.

**US-M5-03.** Là nhân viên Ban tổ chức, tôi muốn AI soạn email từ thông tin sự kiện để giảm thời gian soạn.
- AC1: Given có tên, thời gian, địa điểm, loại email, When tạo nháp, Then có tiêu đề, nội dung đúng mục đích, chỉ dùng thông tin nguồn.
- AC2: Given thiếu địa điểm hoặc link, When tạo nháp, Then AI không tự bịa và liệt kê trường thiếu.
- AC3: Given bản nháp đã tạo, When sửa nội dung, Then lưu nội dung mới và hủy trạng thái duyệt cũ.
- AC4: Given AI lỗi, When tạo nháp, Then báo lỗi và cho tự soạn thủ công.

**US-M5-04.** Là nhân viên Ban tổ chức, tôi muốn duyệt bản nháp trước khi gửi để kiểm soát nội dung đến người nhận.
- AC1: Given bản nháp chưa duyệt, When bấm Gửi, Then bị chặn (BR-24).
- AC2: Given đã duyệt và không sửa sau duyệt, When bấm Gửi, Then trạng thái SENT, ghi người gửi và thời điểm.
- AC3: Given sửa sau khi duyệt, When bấm Gửi, Then yêu cầu duyệt lại (BR-24).
