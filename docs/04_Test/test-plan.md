# Test Plan – EventPass v1.0

Người viết: Lê Viết Đạt (VT5 – QA + AI). Phiên bản 1.0 – 24/12/2026.

## 1. Phạm vi

| Trong phạm vi | Ngoài phạm vi |
| --- | --- |
| M1: đăng nhập, người dùng, phân quyền, đơn vị tổ chức | Kiểm thử tải quy mô lớn khi chưa có yêu cầu tải được chốt |
| M2: quản lý sự kiện và phiên | Ứng dụng di động riêng |
| M3: đăng ký và vé QR | Thanh toán trực tuyến, bán vé có thu phí |
| M4: check-in và báo cáo | Livestream, quản lý nhà tài trợ và ngân sách |
| M5: AI tổng hợp phản hồi và soạn email truyền thông | Gửi email tự động/chiến dịch email hàng loạt |
| Kiểm tra tích hợp dữ liệu và quyền truy cập giữa các module | Kiểm thử các dịch vụ bên thứ ba chưa được nhóm lựa chọn |

## 2. Loại test

| Loại | Công cụ dự kiến | Ai viết | Chạy bằng | Tiêu chí |
| --- | --- | --- | --- | --- |
| Unit test | Vitest/Jest tùy framework nhóm chốt | Mỗi thành viên cho module mình; Đạt rà soát | Lệnh test trong repo | 100% test liên quan được chạy phải đạt trước phát hành |
| API test (tích hợp) | Postman hoặc script test API | Đạt phối hợp VT4 | Postman/script khi backend chạy | API trả đúng mã trạng thái, dữ liệu và xử lý lỗi |
| UI thủ công | Chrome DevTools | Đạt phối hợp VT3 | Theo test case UI | Đúng nội dung, trạng thái, thao tác; không vỡ giao diện ở viewport đã thống nhất |
| Kiểm thử phân quyền | Tài khoản giả lập theo vai trò | Đạt phối hợp VT1/VT4 | Đăng nhập từng vai trò và thử truy cập | Người dùng chỉ thao tác trong quyền được cấp |
| Đánh giá AI | Bộ 10 tình huống `ai-eval-set.json` | Đạt | Chạy thủ công hoặc script đánh giá sau khi tích hợp API | Không bịa dữ liệu; thiếu dữ liệu phải nói rõ; không lộ thông tin nhận dạng; email chỉ là bản nháp |
| Kiểm tra kiểu/lint/build | Công cụ theo stack nhóm chốt | Thành viên phụ trách code | Lệnh lint/build của repo | Không có lỗi chặn build |

> Tên framework, lệnh chạy và phiên bản môi trường sẽ được cập nhật sau khi nhóm chốt công nghệ. `project-context.md` hiện chỉ nêu React/Next.js, Supabase/PostgreSQL, Vercel và API AI là dự kiến, chưa phải quyết định cuối cùng.

## 3. Thiết kế test case

- Mỗi User Story và Acceptance Criteria cần được ánh xạ tới ít nhất một test case phù hợp.
- Bao phủ trường hợp đúng, sai, dữ liệu trống, dữ liệu biên, thao tác lặp và sai quyền.
- M1: đăng nhập sai, tài khoản bị khóa, truy cập chức năng không có quyền.
- M2: tạo/sửa sự kiện, sức chứa, ngày giờ và phiên không hợp lệ.
- M3: đăng ký trùng, dữ liệu đăng ký thiếu, vé QR không hợp lệ hoặc đã sử dụng.
- M4: check-in vé hợp lệ/không hợp lệ/đã check-in; đối chiếu số liệu báo cáo.
- M5: không có phản hồi; phản hồi trái chiều; dữ liệu chứa thông tin cá nhân; AI tạo số liệu không có trong input; thiếu thời gian/địa điểm khi soạn email; AI lỗi hoặc timeout; người dùng chưa duyệt bản nháp.
- Bộ 10 tình huống đánh giá AI của M5 được lưu tại `ai-eval-set.json`.
- Báo cáo lần 2 bổ sung tối thiểu 8 test case M5 mã `TC-M5-01` trở đi và kết quả chạy thực tế theo yêu cầu chung của môn học.

## 4. Môi trường

| Mục | Giá trị dự kiến |
| --- | --- |
| Ứng dụng | Web EventPass |
| Trình duyệt | Chrome phiên bản hiện hành |
| Thiết bị | Máy tính và viewport điện thoại |
| Frontend | React/Next.js (dự kiến, chờ nhóm chốt) |
| Backend/CSDL | Supabase/PostgreSQL (dự kiến, chờ nhóm chốt) |
| Deploy | Vercel (dự kiến, chờ nhóm chốt) |
| AI | OpenAI, Gemini hoặc Claude API (chưa chốt nhà cung cấp) |
| Dữ liệu | Dữ liệu giả; không dùng thông tin cá nhân thật |
| Tài khoản | Tài khoản giả lập theo vai trò: Quản trị hệ thống, Ban tổ chức, Nhân viên check-in, Người tham dự |

## 5. Quy trình lỗi

1. Phát hiện lỗi → ghi vào `bug-list.md`: mã BUG-xx, module, bước tái hiện, mong đợi/thực tế, mức độ, người sửa.
2. Mức độ:
   - **Nghiêm trọng:** lộ dữ liệu cá nhân, truy cập trái quyền, sai trạng thái vé/check-in ảnh hưởng vận hành, hệ thống không thể sử dụng.
   - **Cao:** sai nghiệp vụ chính, báo cáo sai đáng kể, AI bịa thông tin quan trọng nhưng không bị chặn.
   - **Trung bình:** lỗi xử lý có cách khắc phục hoặc thiếu thành phần không chặn luồng chính.
   - **Thấp:** lỗi hiển thị/căn chỉnh không ảnh hưởng nghiệp vụ.
3. Người sửa bổ sung hoặc sửa test để lỗi không quay lại, sau đó chạy lại test liên quan.
4. Chỉ đóng lỗi khi có bằng chứng kiểm thử đạt.

## 6. Tiêu chí nghiệm thu dự kiến

- Các test case ưu tiên cao của M1–M5 được chạy và đạt trước khi phát hành.
- Không còn lỗi Nghiêm trọng hoặc Cao chưa xử lý.
- Phân quyền được kiểm tra theo đúng vai trò.
- Check-in và báo cáo sử dụng dữ liệu nhất quán.
- M5 không tạo số liệu hoặc thông tin sự kiện không có trong dữ liệu đầu vào.
- Khi AI thiếu dữ liệu hoặc gặp lỗi, hệ thống thông báo rõ và cho phép người dùng xử lý thủ công.
- Email do AI tạo luôn ở trạng thái bản nháp; người dùng phải kiểm tra trước khi sử dụng.

> Đây là tiêu chí kiểm thử dự kiến của nhóm, chưa phải kết quả chạy test hay cam kết hiệu năng đã đo.
