# FS-M1 – Đăng nhập, người dùng, phân quyền, đơn vị tổ chức

Phiên bản 0.1 – 22/12/2026  
Phụ trách Nguyễn Văn Bin (VT1 – PM)

## 1. Mục tiêu

Quản lý đăng nhập và quyền truy cập của người dùng nội bộ theo vai trò.
Quản trị hệ thống quản lý tài khoản, vai trò và danh mục đơn vị tổ chức; Ban tổ chức chỉ truy cập dữ liệu thuộc đơn vị của mình.

## 2. Phạm vi

**Trong phạm vi:** bảng organizations, users; API auth; API users; API organizations; middleware phân quyền.
**Ngoài phạm vi:** sự kiện, phiên M2; đăng ký, vé M3; check-in, báo cáo M4; AI M5.

## 3. Permission matrix

| Chức năng M1 | ADMIN | ORGANIZER | CHECKIN_STAFF |
| --- | --- | --- | --- |
| Quản lý người dùng và gán vai trò | Có | Không | Không |
| Quản lý danh mục đơn vị tổ chức | Có | Không | Không |


Người tham dự không cần tài khoản đăng nhập; họ đăng ký qua trang công khai (M3).

## 4. Business Rules

| Mã | Quy tắc | Ví dụ |
| --- | --- | --- |
| BR-32 | Mật khẩu tối thiểu 8 ký tự, có cả chữ và số | abc12345 hợp lệ; abcdefgh hoặc 12345678 bị từ chối |
| BR-33 | Đăng nhập sai 5 lần liên tiếp thì khóa tài khoản 15 phút | Sai lần thứ 5 lúc 09:00 thì đăng nhập lại được sau 09:15 |
| BR-26 | Email là duy nhất trong hệ thống | Đã có an@due.edu.vn thì không tạo thêm tài khoản cùng email |
| BR-34 | Mỗi người dùng thuộc đúng một vai trò và một đơn vị tổ chức | Ban tổ chức đơn vị A không thấy sự kiện của đơn vị B |
| BR-35 | Không xóa đơn vị đã có sự kiện; chỉ được chuyển sang trạng thái Ngừng hoạt động | Đơn vị có 3 sự kiện thì chỉ được tắt, không được xóa |
| BR-36 | Tên đơn vị tổ chức dài 2–100 ký tự và không trùng trong hệ thống | Nhập 1 ký tự hoặc trùng tên đơn vị đã có đều bị từ chối |
| BR-37 | Tài khoản ở trạng thái Khóa/Ngừng hoạt động không được đăng nhập | Tài khoản bị Admin khóa thì đăng nhập đúng mật khẩu vẫn bị chặn |

## 5. Data model

```sql
CREATE TABLE organizations (
  id UUID PRIMARY KEY,
  code TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL UNIQUE,
  contact_email TEXT, phone TEXT, address TEXT,
  status TEXT NOT NULL CHECK (status IN ('ACTIVE', 'INACTIVE')),
  created_at TIMESTAMPTZ NOT NULL, updated_at TIMESTAMPTZ NOT NULL
);
```

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY,
  email TEXT NOT NULL UNIQUE, password_hash TEXT NOT NULL,
  full_name TEXT NOT NULL, phone TEXT,
  role TEXT NOT NULL CHECK (role IN ('ADMIN', 'ORGANIZER', 'CHECKIN_STAFF')),
  organization_id UUID REFERENCES organizations(id),
  status TEXT NOT NULL CHECK (status IN ('ACTIVE', 'LOCKED')),
  failed_login_count INTEGER NOT NULL, locked_until TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL, updated_at TIMESTAMPTZ NOT NULL
);
```

Dùng Supabase Postgres theo decision-log D-02. Không có bảng Session (JWT stateless).

## 6. API endpoints

- **Auth:** POST /api/auth/login; POST /api/auth/logout; GET /api/auth/me.
- **Users (ADMIN):** GET/POST /api/users; GET/PATCH /api/users/:id; PATCH /api/users/:id/status.
- **Organizations:** GET /api/organizations (ADMIN, ORGANIZER); POST /api/organizations (ADMIN); GET/PATCH/DELETE /api/organizations/:id (ADMIN).

## 7. Thông báo lỗi

| Mã | Tình huống | Thông báo | HTTP |
| --- | --- | --- | --- |
| E-M1-01 | Đăng nhập sai mật khẩu | Email hoặc mật khẩu không đúng | 401 |
| E-M1-02 | Đăng nhập lần thứ 6 trong thời gian khóa | Tài khoản tạm khóa, vui lòng thử lại sau 15 phút | 423 |
| E-M1-03 | Tài khoản khóa/ngừng hoạt động đăng nhập | Tài khoản đã bị khóa | 403 |
| E-M1-04 | Email người dùng đã tồn tại | Email đã được sử dụng | 409 |
| E-M1-05 | Mật khẩu không đạt quy tắc | Mật khẩu tối thiểu 8 ký tự, gồm cả chữ và số | 400 |
| E-M1-06 | Nhân viên check-in mở trang ngoài quyền | Bạn không có quyền truy cập | 403 |
| E-M1-07 | Xóa đơn vị đã có sự kiện | Đơn vị đã có sự kiện, chỉ có thể ngừng hoạt động | 409 |
| E-M1-08 | Tên đơn vị trống hoặc chỉ có 1 ký tự | Vui lòng nhập tên đơn vị từ 2 đến 100 ký tự | 400 |
| E-M1-09 | Sửa tên đơn vị bị trùng | Tên đơn vị đã tồn tại. Vui lòng nhập tên khác. | 409 |
| E-M1-10 | Người dùng tạo thành công | Đã tạo người dùng | 201 |

## 8. Truy vết

| Story | API | Test case dự kiến | Màn hình |
| --- | --- | --- | --- |
| US-M1-01 | POST /api/auth/login, POST /api/auth/logout, GET /api/auth/me | TC-M1-01 | Đăng nhập |
| US-M1-02 | GET/POST /api/users, GET/PATCH /api/users/:id, PATCH /api/users/:id/status | TC-M1-02 | Danh sách và form người dùng |
| US-M1-03 | requireRole trong src/lib/middleware.ts | TC-M1-03 | Trang 403, danh sách sự kiện |
| US-M1-04 | GET/POST /api/organizations, GET/PATCH/DELETE /api/organizations/:id | TC-M1-04 | Danh mục đơn vị tổ chức |
