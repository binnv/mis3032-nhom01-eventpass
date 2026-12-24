export const M1_ERRORS = {
  "E-M1-01": { message: "Email hoặc mật khẩu không đúng", status: 401 },
  "E-M1-02": { message: "Tài khoản tạm khóa, vui lòng thử lại sau 15 phút", status: 423 },
  "E-M1-03": { message: "Tài khoản đã bị khóa", status: 403 },
  "E-M1-04": { message: "Email đã được sử dụng", status: 409 },
  "E-M1-05": { message: "Mật khẩu tối thiểu 8 ký tự, gồm cả chữ và số", status: 400 },
  "E-M1-06": { message: "Bạn không có quyền truy cập", status: 403 },
  "E-M1-07": { message: "Đơn vị đã có sự kiện, chỉ có thể ngừng hoạt động", status: 409 },
  "E-M1-08": { message: "Vui lòng nhập tên đơn vị từ 2 đến 100 ký tự", status: 400 },
  "E-M1-09": { message: "Tên đơn vị đã tồn tại. Vui lòng nhập tên khác.", status: 409 },
  "E-M1-10": { message: "Đã tạo người dùng", status: 201 },
} as const;

export type M1ErrorCode = keyof typeof M1_ERRORS;
