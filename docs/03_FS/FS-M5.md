# FS – M5 AI tổng hợp phản hồi và soạn email truyền thông

| Mục | Nội dung |
| --- | --- |
| Người viết | Lê Viết Đạt (VT5 – QA + AI) |
| Phiên bản | 1.0 – 24/12/2026 |
| Màn hình | Khu vực quản lý AI của Ban tổ chức EventPass (prototype) |
| Truy vết | US-M5-01..04; REQ/BR: chờ BA và nhóm chốt |
| Code | Chưa triển khai ở báo cáo lần 1 |

> Tài liệu thiết kế chức năng ở mức phân tích – thiết kế cho báo cáo lần 1; không phải bằng chứng chức năng đã được lập trình hoặc triển khai.

Người viết: Lê Viết Đạt (VT5 – QA + AI). Phiên bản: 1.0 – Báo cáo lần 1 (Phân tích và thiết kế).

## 1. Mục tiêu và giới hạn

M5 hỗ trợ Ban tổ chức thực hiện hai công việc:

1. Tổng hợp phản hồi sau sự kiện thành các chủ đề, điểm tích cực, vấn đề và đề xuất cải thiện.
2. Soạn bản nháp email truyền thông dựa trên thông tin sự kiện và mục đích do Ban tổ chức cung cấp.

AI chỉ hỗ trợ phân tích và tạo nội dung nháp. Kết quả phải có thể kiểm tra, chỉnh sửa bởi con người. M5 không tự gửi email, không tự tạo dữ kiện sự kiện và không biến ý kiến cá nhân thành kết luận đại diện cho toàn bộ người tham dự.

## 2. Người dùng và đầu vào

| Chức năng | Input | Nguồn dữ liệu | Kiểm tra trước khi gọi AI |
| --- | --- | --- | --- |
| Tổng hợp phản hồi | Mã/tên sự kiện; danh sách nội dung phản hồi; điểm đánh giá nếu có | Dữ liệu phản hồi gắn với sự kiện trong EventPass | Sự kiện tồn tại; người dùng có quyền; loại bỏ phản hồi rỗng; thống kê số bản ghi hợp lệ/bị bỏ qua |
| Soạn email | Sự kiện; mục đích email; đối tượng nhận ở mức mô tả; giọng văn; yêu cầu bổ sung | Thông tin sự kiện và nội dung người dùng nhập | Sự kiện tồn tại; trường thông tin nào không có thì không cho AI tự suy diễn; giới hạn độ dài input |

Dữ liệu phản hồi có thể chứa thông tin cá nhân do người tham dự tự nhập. Trước khi gửi nội dung cho mô hình AI, hệ thống cần loại bỏ hoặc che thông tin nhận dạng không cần thiết. Chỉ sử dụng dữ liệu giả trong kiểm thử và demo.

## 3. Quy trình xử lý

### 3.1. Tổng hợp phản hồi

1. Ban tổ chức chọn một sự kiện.
2. Hệ thống kiểm tra quyền truy cập và lấy các phản hồi thuộc sự kiện đó.
3. Hệ thống loại bỏ bản ghi rỗng/không hợp lệ và thống kê số lượng bản ghi.
4. Nếu không có phản hồi hợp lệ, trả thông báo "Chưa có phản hồi hợp lệ để tổng hợp".
5. Hệ thống chuẩn hóa dữ liệu, che thông tin nhận dạng không cần thiết.
6. AI nhóm các ý kiến tương đồng thành chủ đề; phân loại điểm tích cực, vấn đề và đề xuất.
7. Hệ thống kiểm tra cấu trúc kết quả, số liệu và trích dẫn có nằm trong dữ liệu đầu vào hay không.
8. Hiển thị kết quả kèm số lượng phản hồi làm căn cứ và nhãn "AI tổng hợp – cần Ban tổ chức rà soát".

### 3.2. Soạn email truyền thông

1. Ban tổ chức chọn sự kiện, mục đích email và giọng văn.
2. Hệ thống lấy thông tin sự kiện đã có; không tự điền trường dữ liệu còn thiếu.
3. AI tạo tiêu đề và nội dung email dạng bản nháp.
4. Hệ thống kiểm tra các tên riêng, thời gian, địa điểm và thông tin định lượng trong bản nháp so với dữ liệu đầu vào.
5. Hiển thị bản nháp để người dùng chỉnh sửa và duyệt.
6. Không tự động gửi email.

## 4. Prompt dự kiến

### 4.1. Prompt tổng hợp phản hồi

```text
Bạn là trợ lý phân tích phản hồi cho Ban tổ chức EventPass.

NHIỆM VỤ:
Phân tích danh sách phản hồi được cung cấp cho đúng một sự kiện.
Nhóm các ý kiến tương đồng thành chủ đề; tách điểm tích cực,
vấn đề/chưa hài lòng và đề xuất cải thiện.

QUY TẮC:
1. Chỉ sử dụng dữ liệu trong INPUT. Không thêm số liệu hoặc sự kiện.
2. Không suy diễn rằng một ý kiến đại diện cho tất cả người tham dự.
3. Với mỗi chủ đề, nêu số phản hồi liên quan nếu xác định được.
4. Có ý kiến trái chiều thì phải nêu rõ sự khác biệt.
5. Không có đủ dữ liệu thì nói rõ "Chưa đủ dữ liệu".
6. Không lặp lại email, số điện thoại hoặc thông tin nhận dạng cá nhân.
7. Phân biệt rõ phản hồi gốc và đề xuất do AI suy ra.
8. Trả kết quả theo JSON có cấu trúc:
   tong_quan, diem_tich_cuc, van_de, chu_de[],
   de_xuat[], so_phan_hoi_hop_le, can_ra_soat[].
```

### 4.2. Prompt soạn email

```text
Bạn là trợ lý soạn email truyền thông cho Ban tổ chức EventPass.

NHIỆM VỤ:
Soạn bản nháp email dựa trên THONG_TIN_SU_KIEN,
MUC_DICH, DOI_TUONG và GIONG_VAN được cung cấp.

QUY TẮC:
1. Chỉ dùng thông tin có trong dữ liệu đầu vào.
2. Không tự tạo ngày giờ, địa điểm, diễn giả, đường dẫn hoặc số liệu.
3. Nếu thiếu dữ liệu cần thiết, dùng [CẦN BỔ SUNG: ...].
4. Không tuyên bố người nhận đã đăng ký/tham dự nếu input không xác nhận.
5. Viết tiếng Việt rõ ràng, đúng mục đích và giọng văn.
6. Chỉ tạo bản nháp; không gửi email.
7. Trả về JSON gồm: tieu_de, loi_chao, noi_dung,
   loi_ket, truong_can_bo_sung[].
```

## 5. Output mẫu

### 5.1. Mẫu kết quả tổng hợp phản hồi

<em>Dữ liệu giả để minh họa, không phải số liệu thực tế của EventPass.</em>

```json
{
  "tong_quan": "Đã xử lý 20 phản hồi hợp lệ của Hội thảo A.",
  "so_phan_hoi_hop_le": 20,
  "diem_tich_cuc": [
    {
      "chu_de": "Nội dung chuyên môn hữu ích",
      "so_phan_hoi": 12,
      "trich_doan": ["Nội dung có tính ứng dụng", "Ví dụ dễ hiểu"]
    }
  ],
  "van_de": [
    {
      "chu_de": "Thời gian giải lao ngắn",
      "so_phan_hoi": 4,
      "trich_doan": ["Thời gian nghỉ hơi ít"]
    }
  ],
  "de_xuat": [
    "Ban tổ chức có thể cân nhắc tăng thời gian giải lao."
  ],
  "can_ra_soat": [
    "Đề xuất là gợi ý do AI tổng hợp, Ban tổ chức cần xem lại trước khi sử dụng."
  ]
}
```

### 5.2. Mẫu bản nháp email

<em>Dữ liệu giả để minh họa.</em>

**Tiêu đề:** Cảm ơn Anh/Chị đã tham dự Hội thảo A

**Nội dung:**

Kính gửi Anh/Chị,

Ban tổ chức EventPass chân thành cảm ơn Anh/Chị đã dành thời gian tham dự Hội thảo A.

Những chia sẻ và phản hồi của Anh/Chị là cơ sở để Ban tổ chức tiếp tục cải thiện chất lượng các chương trình trong thời gian tới.

Trân trọng,
Ban tổ chức EventPass

**Trạng thái:** Bản nháp – chờ Ban tổ chức rà soát.

## 6. Cách xử lý khi AI sai hoặc không hoạt động

| Tình huống | Cách xử lý dự kiến |
| --- | --- |
| Không có phản hồi hợp lệ | Không gọi AI; hiển thị thông báo chưa đủ dữ liệu |
| AI trả sai định dạng hoặc thiếu trường | Không hiển thị như kết quả hoàn chỉnh; thử lại có giới hạn hoặc chuyển sang thông báo lỗi |
| AI tạo số liệu không có trong input | Loại kết quả sai; chỉ dùng số liệu do hệ thống tính từ dữ liệu nguồn |
| AI tạo trích đoạn không tồn tại | Không hiển thị trích đoạn; đánh dấu kết quả cần rà soát |
| AI thêm ngày giờ/địa điểm/diễn giả không có trong dữ liệu | Chặn bản nháp hoặc thay bằng placeholder [CẦN BỔ SUNG] |
| AI có nội dung không phù hợp hoặc kết luận quá mức | Gắn nhãn cần rà soát; người dùng sửa hoặc bỏ kết quả |
| API AI timeout/lỗi kết nối | Hiển thị lỗi dễ hiểu; giữ input; cho phép thử lại hoặc thao tác thủ công |
| Người dùng chưa duyệt email | Giữ trạng thái bản nháp; không tự gửi |

## 7. Tiêu chí đánh giá AI đề xuất

- Tính đúng căn cứ: mọi số liệu, tên sự kiện, thời gian và địa điểm phải truy về input.
- Tính đầy đủ: kết quả tổng hợp có đủ điểm tích cực, vấn đề, chủ đề và đề xuất khi dữ liệu hỗ trợ.
- Tính trung lập: không phóng đại một phản hồi thành ý kiến chung.
- Tính an toàn dữ liệu: không làm lộ thông tin nhận dạng không cần thiết.
- Tính hữu ích: email đúng mục đích, dễ đọc và có thể chỉnh sửa.
- Khả năng dự phòng: lỗi AI không làm mất dữ liệu đã nhập và không tự gửi email.
