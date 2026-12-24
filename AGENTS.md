# EventPass – quy tắc cho AI

## Bối cảnh
- Đọc docs/00_QuanLy/project-context.md và docs/01_PhanTich/user-stories-M1.md trước khi làm.
- Dự án học phần MIS3032, Nhóm 1. Mình (Bin, VT1 – PM) phụ trách module M1: đăng nhập, người dùng, phân quyền, đơn vị tổ chức; từ 24/12/2026 kiêm VT4 – Backend + DevOps và module M4 – Check-in, báo cáo (D-05).
- Cấu trúc thư mục tài liệu: docs/00_QuanLy, 01_PhanTich, 02_ThietKe, 03_FS, 04_Test, 05_Release, 06_AI_Log, 07_BaoCao.
- Công nghệ chốt theo D-02: Next.js + Supabase (PostgreSQL, Auth, Storage), deploy Vercel; không dùng Prisma/SQLite.

## Quy tắc làm việc
- Chỉ làm M1 và M4; không đụng M2, M3, M5.
- Không bịa tính năng ngoài User Stories. Thông báo lỗi dùng đúng nguyên văn trong Acceptance Criteria.
- Mã BR, REQ, US phải theo quy ước trong docs/00_QuanLy/project-context.md.
- Không commit key hay mật khẩu; dùng .env.local và đảm bảo nó nằm trong .gitignore.
- Dùng dữ liệu giả, không dùng dữ liệu cá nhân thật.
- Sau mỗi thay đổi, giải thích ngắn: đã sửa file nào, vì sao.
- Trước khi viết code mới, đề xuất kế hoạch và chờ mình duyệt.
