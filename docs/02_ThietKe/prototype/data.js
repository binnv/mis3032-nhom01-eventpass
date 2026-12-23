/* Dữ liệu mẫu tiếng Việt cho Module M3 – EventPass
   Đồng bộ tài liệu VT2: BR-01, BR-15, BR-18, BR-29, BR-30, BR-31
   Ghi chú: các mã trạng thái hệ thống (PUBLISHED, CANCELLED, VALID_PENDING, CHECKED_IN) giữ khớp đặc tả API/ERD. */

(function (global) {
  'use strict';

  const KHOA_LUU_TRU = 'eventpass_m3_state_v3';

  const DANH_SACH_SU_KIEN = [
    {
      id: 'EVT-001',
      ticketPrefix: 'EP-EVT001',
      status: 'PUBLISHED',
      title: 'Ngày hội Công nghệ Sinh viên 2026',
      organizer: 'Khoa Hệ thống thông tin',
      startAt: '2026-12-26T08:00:00+07:00',
      endAt: '2026-12-26T16:30:00+07:00',
      dateLabel: 'Thứ Bảy, 26/12/2026 · 08:00 – 16:30',
      location: 'Hội trường A, Cơ sở trung tâm',
      capacity: 50,
      summary: 'Chương trình chia sẻ về xu hướng công nghệ và thực hành thiết kế sản phẩm số dành cho sinh viên. Có 2 phiên để lựa chọn.',
      sessions: [
        {
          id: 'S1',
          title: 'Phiên sáng – Khai mạc & Hội thảo AI ứng dụng',
          speaker: 'TS. Nguyễn Minh Anh (giả định)',
          time: '08:00 – 11:30',
          room: 'Hội trường A',
        },
        {
          id: 'S2',
          title: 'Phiên chiều – Workshop Thiết kế trải nghiệm người dùng',
          speaker: 'Chị Trần Mai Linh (giả định)',
          time: '13:30 – 16:30',
          room: 'Phòng Lab B204',
        },
      ],
    },
    {
      id: 'EVT-002',
      ticketPrefix: 'EP-EVT002',
      status: 'PUBLISHED',
      title: 'Diễn đàn Khởi nghiệp Xanh 2026',
      organizer: 'Trung tâm Đổi mới sáng tạo',
      startAt: '2026-12-27T08:30:00+07:00',
      endAt: '2026-12-27T11:30:00+07:00',
      dateLabel: 'Chủ Nhật, 27/12/2026 · 08:30 – 11:30',
      location: 'Hội trường B, Tòa nhà Sáng tạo',
      capacity: 50,
      summary: 'Sự kiện kết nối các ý tưởng sinh viên hướng đến môi trường bền vững. Hiện đã đạt sức chứa tối đa (50/50).',
      sessions: [
        {
          id: 'S1',
          title: 'Phiên toàn thể – Câu chuyện dự án xanh từ sinh viên',
          speaker: 'ThS. Lê Hoàng Nam (giả định)',
          time: '08:30 – 11:30',
          room: 'Hội trường B',
        },
      ],
    },
    {
      id: 'EVT-003',
      ticketPrefix: 'EP-EVT003',
      status: 'PUBLISHED',
      title: 'Hội thảo Kỹ năng Thuyết trình Số',
      organizer: 'Câu lạc bộ Kỹ năng mềm',
      startAt: '2026-12-29T14:00:00+07:00',
      endAt: '2026-12-29T16:30:00+07:00',
      dateLabel: 'Thứ Ba, 29/12/2026 · 14:00 – 16:30',
      location: 'Phòng chuyên đề C301',
      capacity: 40,
      summary: 'Buổi hướng dẫn xây dựng slide rõ ràng và trình bày tự tin trước hội đồng. Hiện chưa có người đăng ký (0/40).',
      sessions: [
        {
          id: 'S1',
          title: 'Phiên thực hành – Kể chuyện bằng số liệu & trình bày trực tiếp',
          speaker: 'Anh Phạm Quốc Dũng (giả định)',
          time: '14:00 – 16:30',
          room: 'Phòng C301',
        },
      ],
    },
  ];

  function taoDuLieuMauSuKien2() {
    const ten = ['An', 'Bình', 'Chi', 'Dũng', 'Giang', 'Hải', 'Khánh', 'Linh', 'Minh', 'Ngọc'];
    const ho = ['Nguyễn', 'Trần', 'Lê', 'Phạm', 'Hoàng'];
    const donVi = ['Khoa HTTT', 'Khoa CNTT', 'CLB Khởi nghiệp', 'Khoa Kinh tế', 'Khách mời'];
    const danhSach = [];
    for (let i = 1; i <= 50; i++) {
      const so = String(i).padStart(4, '0');
      const duoiSdt = String(100 + i).padStart(4, '0');
      const t = ten[(i - 1) % ten.length];
      const h = ho[Math.floor((i - 1) / 10) % ho.length];
      const dv = donVi[(i - 1) % donVi.length];
      const daCheckIn = i <= 18;
      danhSach.push({
        ticketCode: 'EP-EVT002-' + so,
        eventId: 'EVT-002',
        sessionIds: ['S1'],
        fullName: h + ' Hoàng ' + t + ' (' + i + ')',
        email: 'nguoidung' + String(i).padStart(2, '0') + '@example.com',
        phone: '090010' + duoiSdt,
        organization: dv,
        status: daCheckIn ? 'CHECKED_IN' : 'VALID_PENDING',
        createdAt: '2026-12-20T09:' + String(i % 60).padStart(2, '0') + ':00+07:00',
        checkedInAt: daCheckIn ? '2026-12-27T08:15:00+07:00' : null,
      });
    }
    return danhSach;
  }

  function taoDanhSachDangKyBanDau() {
    const mauSuKien1 = [
      {
        ticketCode: 'EP-EVT001-0001',
        eventId: 'EVT-001',
        sessionIds: ['S1', 'S2'],
        fullName: 'Nguyễn Văn A',
        email: 'nguyenvana@example.com',
        phone: '0900123456',
        organization: 'Khoa Hệ thống thông tin',
        status: 'VALID_PENDING',
        createdAt: '2026-12-21T08:30:00+07:00',
        checkedInAt: null,
      },
      {
        ticketCode: 'EP-EVT001-0002',
        eventId: 'EVT-001',
        sessionIds: ['S1'],
        fullName: 'Trần Minh Bảo',
        email: 'tranminhbao@example.com',
        phone: '0900234567',
        organization: 'CLB Kỹ năng số',
        status: 'CHECKED_IN',
        createdAt: '2026-12-21T10:15:00+07:00',
        checkedInAt: '2026-12-26T07:52:00+07:00',
      },
      {
        ticketCode: 'EP-EVT001-0003',
        eventId: 'EVT-001',
        sessionIds: ['S2'],
        fullName: 'Lê Thu Hà',
        email: 'lethuha@example.com',
        phone: '',
        organization: 'Khoa Thương mại điện tử',
        status: 'VALID_PENDING',
        createdAt: '2026-12-21T14:20:00+07:00',
        checkedInAt: null,
      },
    ];
    return mauSuKien1.concat(taoDuLieuMauSuKien2());
  }

  function taiDanhSachDangKy() {
    try {
      const raw = global.localStorage.getItem(KHOA_LUU_TRU);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (_) {}
    return taoDanhSachDangKyBanDau();
  }

  function luuDanhSachDangKy(danhSach) {
    try {
      global.localStorage.setItem(KHOA_LUU_TRU, JSON.stringify(danhSach));
    } catch (_) {}
  }

  function datLaiDanhSachDangKy() {
    const moi = taoDanhSachDangKyBanDau();
    luuDanhSachDangKy(moi);
    return moi;
  }

  global.EventPassData = {
    DANH_SACH_SU_KIEN,
    EVENTS: DANH_SACH_SU_KIEN,
    taoDanhSachDangKyBanDau,
    taiDanhSachDangKy,
    luuDanhSachDangKy,
    datLaiDanhSachDangKy,
  };
})(window);
