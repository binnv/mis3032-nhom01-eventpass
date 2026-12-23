/* EventPass – Giao diện tương tác Module M3 (Đăng ký và vé QR)
   Đồng bộ lớp CSS và token tiếng Việt với src/app/globals.css và docs/02_ThietKe/design-system.md */

(function () {
  'use strict';

  const DuLieu = window.EventPassData;
  const QR = window.EventPassQR;

  const trangThai = {
    danhSachDangKy: DuLieu.taiDanhSachDangKy(),
    duongDan: { ten: 'su-kien', thamSo: null },
    boLocBtc: { eventId: 'ALL', status: 'ALL', tuKhoa: '' },
    banNhapDangKy: {},
    tuKhoaTraCuu: '',
    daGuiTraCuu: false,
  };

  const BIEU_TUONG = {
    lich: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
    ghim: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    nguoi: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    saoChep: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    mayIn: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>',
    quayLai: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>',
    canhBao: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',
    hopThu: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg>',
    qr: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h3M20 17v3"/></svg>',
    lamMoi: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>',
  };

  function thoatHtml(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, (ch) => (
      { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]
    ));
  }

  function hienThongBaoNoi(noiDung, kieu) {
    const khung = document.getElementById('khung-toast');
    if (!khung) return;
    const el = document.createElement('div');
    el.className = 'thong-bao-noi ' + (kieu || '');
    el.textContent = noiDung;
    khung.appendChild(el);
    window.setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.2s ease';
      window.setTimeout(() => el.remove(), 220);
    }, 2800);
  }

  function saoChepChu(text, thongBaoThanhCong) {
    const xong = () => hienThongBaoNoi(thongBaoThanhCong || ('Đã sao chép: ' + text), 'ok');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(xong).catch(() => {
        saoChepDuPhong(text);
        xong();
      });
    } else {
      saoChepDuPhong(text);
      xong();
    }
  }

  function saoChepDuPhong(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    try { document.execCommand('copy'); } catch (_) {}
    ta.remove();
  }

  function timSuKienTheoId(id) {
    return DuLieu.DANH_SACH_SU_KIEN.find((ev) => ev.id === id) || null;
  }

  function layDangKyTheoSuKien(eventId) {
    return trangThai.danhSachDangKy.filter((r) => r.eventId === eventId);
  }

  function timDangKyTheoMaVe(maVe) {
    const chuan = String(maVe || '').trim().toUpperCase();
    return trangThai.danhSachDangKy.find((r) => r.ticketCode.toUpperCase() === chuan) || null;
  }

  function sinhMaVeTiepTheo(suKien) {
    const danhSachSo = layDangKyTheoSuKien(suKien.id).map((r) => {
      const parts = r.ticketCode.split('-');
      const n = parseInt(parts[parts.length - 1], 10);
      return Number.isFinite(n) ? n : 0;
    });
    const tiep = (danhSachSo.length ? Math.max(...danhSachSo) : 0) + 1;
    return suKien.ticketPrefix + '-' + String(tiep).padStart(4, '0');
  }

  function taoNhanTrangThaiVe(status) {
    if (status === 'CHECKED_IN') return '<span class="nhan tt-DA_CHECK_IN">Đã check-in</span>';
    return '<span class="nhan tt-HOP_LE">Vé hợp lệ – Chưa check-in</span>';
  }

  function taoNhanTrangThaiSuKien(suKien, soLuong) {
    if (suKien.status === 'CANCELLED') {
      return '<span class="nhan tt-DA_HUY">Đã hủy</span>';
    }
    if (suKien.status !== 'PUBLISHED') {
      return '<span class="nhan tt-RONG">Bản nháp</span>';
    }
    if (suKien.startAt && Date.now() >= new Date(suKien.startAt).getTime()) {
      return '<span class="nhan tt-RONG">Đã bắt đầu</span>';
    }
    if (soLuong >= suKien.capacity) {
      return '<span class="nhan tt-DA_DAY">Đã đủ chỗ (' + soLuong + '/' + suKien.capacity + ')</span>';
    }
    if (soLuong === 0) {
      return '<span class="nhan tt-RONG">Chưa có đăng ký (0/' + suKien.capacity + ')</span>';
    }
    const conLai = suKien.capacity - soLuong;
    if (conLai <= 10) return '<span class="nhan tt-SAP_DAY">Sắp đầy · Còn ' + conLai + ' chỗ</span>';
    return '<span class="nhan tt-CON_CHO">Còn ' + conLai + ' chỗ</span>';
  }

  function layLyDoKhoaDangKy(suKien, soLuong) {
    if (suKien.status === 'CANCELLED') {
      return {
        tieuDe: 'Sự kiện đã bị hủy',
        chiTiet: 'Biểu mẫu đăng ký đã được khóa theo quy định.',
        nhanNut: 'Sự kiện đã bị hủy',
      };
    }
    if (suKien.status !== 'PUBLISHED') {
      return {
        tieuDe: 'Sự kiện chưa được công bố',
        chiTiet: 'Hiện chưa mở nhận đăng ký cho sự kiện này.',
        nhanNut: 'Chưa mở đăng ký',
      };
    }
    if (suKien.startAt && Date.now() >= new Date(suKien.startAt).getTime()) {
      return {
        tieuDe: 'Sự kiện đã bắt đầu, ngừng nhận đăng ký',
        chiTiet: 'Chỉ được đăng ký trước giờ bắt đầu của sự kiện.',
        nhanNut: 'Đã ngừng đăng ký',
      };
    }
    if (soLuong >= suKien.capacity) {
      return {
        tieuDe: 'Sự kiện đã đủ sức chứa (' + soLuong + '/' + suKien.capacity + ')',
        chiTiet: 'Biểu mẫu đăng ký đã được khóa. Vui lòng chọn sự kiện khác.',
        nhanNut: 'Đã đủ sức chứa',
      };
    }
    return null;
  }

  function dinhDangNgayGioVi(iso) {
    if (!iso) return '—';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '—';
    const pad = (n) => String(n).padStart(2, '0');
    return pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + '/' + d.getFullYear() + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }

  function layThongTinPhien(suKien, sessionIds) {
    if (!suKien) return [];
    return sessionIds.map((sid) => suKien.sessions.find((s) => s.id === sid)).filter(Boolean);
  }

  function dieuHuong(hash) {
    if (window.location.hash === hash) phanTichHashVaHienThi();
    else window.location.hash = hash;
  }

  function phanTichHash() {
    const raw = (window.location.hash || '').replace(/^#/, '') || '/su-kien';
    const sach = raw.startsWith('/') ? raw : '/' + raw;
    const parts = sach.split('/').filter(Boolean);

    if (!parts.length || parts[0] === 'su-kien') {
      if (parts[1]) return { ten: 'chi-tiet-su-kien', thamSo: decodeURIComponent(parts[1]) };
      return { ten: 'su-kien', thamSo: null };
    }
    if (parts[0] === 'tra-cuu') return { ten: 'tra-cuu', thamSo: null };
    if (parts[0] === 've' && parts[1]) return { ten: 've', thamSo: decodeURIComponent(parts[1]) };
    if (parts[0] === 'quan-ly' && parts[1] === 'dang-ky') return { ten: 'btc-dang-ky', thamSo: null };
    return { ten: 'su-kien', thamSo: null };
  }

  function hienThiDieuHuong() {
    const r = trangThai.duongDan;
    const laTrangSuKien = r.ten === 'su-kien' || r.ten === 'chi-tiet-su-kien' || r.ten === 've';

    document.getElementById('dieu-huong-may-tinh').innerHTML =
      '<a class="lien-ket-nav ' + (laTrangSuKien ? 'dang-chon' : '') + '" href="#/su-kien">Danh sách sự kiện</a>' +
      '<a class="lien-ket-nav ' + (r.ten === 'tra-cuu' ? 'dang-chon' : '') + '" href="#/tra-cuu">Tra cứu vé</a>' +
      '<a class="lien-ket-nav ' + (r.ten === 'btc-dang-ky' ? 'dang-chon' : '') + '" href="#/quan-ly/dang-ky">Danh sách đăng ký</a>';

    const noiDungDiDong = document.getElementById('noi-dung-nav-di-dong');
    noiDungDiDong.innerHTML =
      '<a class="lien-ket-nav-di-dong ' + (laTrangSuKien ? 'dang-chon' : '') + '" href="#/su-kien">Danh sách sự kiện</a>' +
      '<a class="lien-ket-nav-di-dong ' + (r.ten === 'tra-cuu' ? 'dang-chon' : '') + '" href="#/tra-cuu">Tra cứu vé</a>' +
      '<a class="lien-ket-nav-di-dong ' + (r.ten === 'btc-dang-ky' ? 'dang-chon' : '') + '" href="#/quan-ly/dang-ky">Danh sách đăng ký</a>';
    noiDungDiDong.querySelectorAll('a').forEach((a) => a.addEventListener('click', dongMenuDiDong));
  }

  function moMenuDiDong() {
    document.getElementById('lop-phu-menu').hidden = false;
    document.getElementById('ngan-keo-di-dong').hidden = false;
    document.getElementById('nut-menu-di-dong').setAttribute('aria-expanded', 'true');
  }

  function dongMenuDiDong() {
    document.getElementById('lop-phu-menu').hidden = true;
    document.getElementById('ngan-keo-di-dong').hidden = true;
    document.getElementById('nut-menu-di-dong').setAttribute('aria-expanded', 'false');
  }

  function taoHtmlTheVe(reg, suKien, tuyChon) {
    const opts = tuyChon || {};
    const dsPhien = layThongTinPhien(suKien, reg.sessionIds);
    const noiDungQr = reg.ticketCode + '|' + reg.eventId;
    const svgQr = QR.renderQrSvg(noiDungQr, { margin: 2, label: 'Mã QR vé ' + reg.ticketCode });

    return (
      '<article class="ve-qr">' +
        '<div class="dau-ve">' +
          '<div class="dau-ve-tren">' +
            '<span class="nhan-thuong-hieu-ve">EventPass · Vé QR điện tử</span>' +
            '<span class="nhan" style="background:rgba(255,255,255,0.2);color:#fff;">' + thoatHtml(reg.eventId) + '</span>' +
          '</div>' +
          '<h2>' + thoatHtml(suKien ? suKien.title : reg.eventId) + '</h2>' +
        '</div>' +
        '<div class="than-ve">' +
          '<div class="khung-qr">' +
            '<div class="qr-svg-khung">' + svgQr + '</div>' +
            '<div class="o-ma-ve">' + thoatHtml(reg.ticketCode) + '</div>' +
          '</div>' +
          '<div style="text-align:center;" class="mb-12">' + taoNhanTrangThaiVe(reg.status) + '</div>' +
          '<dl class="ds-chi-tiet-ve">' +
            '<div class="dong-chi-tiet-ve"><dt>Họ và tên</dt><dd>' + thoatHtml(reg.fullName) + '</dd></div>' +
            '<div class="dong-chi-tiet-ve"><dt>Email</dt><dd>' + thoatHtml(reg.email) + '</dd></div>' +
            (reg.phone ? '<div class="dong-chi-tiet-ve"><dt>Số điện thoại</dt><dd>' + thoatHtml(reg.phone) + '</dd></div>' : '') +
            (reg.organization ? '<div class="dong-chi-tiet-ve"><dt>Đơn vị</dt><dd>' + thoatHtml(reg.organization) + '</dd></div>' : '') +
            '<div class="dong-chi-tiet-ve"><dt>Thời gian</dt><dd>' + thoatHtml(suKien ? suKien.dateLabel : '—') + '</dd></div>' +
            '<div class="dong-chi-tiet-ve"><dt>Địa điểm</dt><dd>' + thoatHtml(suKien ? suKien.location : '—') + '</dd></div>' +
          '</dl>' +
          '<hr class="duong-cat-ve" />' +
          '<div>' +
            '<div class="chu-nho dam-vua">Phiên đã chọn (' + dsPhien.length + ')</div>' +
            '<div class="ds-phien-ve">' +
              dsPhien.map((s) => (
                '<div class="muc-phien-ve">' +
                  '<div class="dam-vua">' + thoatHtml(s.title) + '</div>' +
                  '<div class="chu-rat-nho phu">' + thoatHtml(s.time) + ' · ' + thoatHtml(s.room) + (s.speaker ? ' · Diễn giả: ' + thoatHtml(s.speaker) : '') + '</div>' +
                '</div>'
              )).join('') +
            '</div>' +
          '</div>' +
          '<div class="thao-tac-ve khong-in">' +
            '<button type="button" class="nut nut-chinh" data-sao-chep-ve="' + thoatHtml(reg.ticketCode) + '">' + BIEU_TUONG.saoChep + '<span>Sao chép mã vé</span></button>' +
            '<button type="button" class="nut nut-phu" data-in-ve="' + thoatHtml(reg.ticketCode) + '">' + BIEU_TUONG.mayIn + '<span>Tải vé / In vé</span></button>' +
          '</div>' +
          (opts.trongHopThoai
            ? '<div class="mt-12 khong-in" style="text-align:center;">' +
                '<a href="#/ve/' + encodeURIComponent(reg.ticketCode) + '" class="chu-nho dam-vua" id="mo-trang-ve-day-du">Mở trang vé đầy đủ</a>' +
              '</div>'
            : '') +
        '</div>' +
      '</article>'
    );
  }

  function ganSuKienNutVe(khung) {
    khung.querySelectorAll('[data-sao-chep-ve]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const maVe = btn.getAttribute('data-sao-chep-ve');
        saoChepChu(maVe, 'Đã sao chép mã vé ' + maVe);
      });
    });
    khung.querySelectorAll('[data-in-ve]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.print();
      });
    });
  }

  function moHopThoaiVe(maVe) {
    const reg = timDangKyTheoMaVe(maVe);
    if (!reg) return;
    const suKien = timSuKienTheoId(reg.eventId);
    document.getElementById('phu-de-hop-thoai-ve').textContent = reg.ticketCode + ' · ' + reg.fullName;
    const than = document.getElementById('than-hop-thoai-ve');
    than.innerHTML = taoHtmlTheVe(reg, suKien, { trongHopThoai: true });
    ganSuKienNutVe(than);
    const lienKetDayDu = than.querySelector('#mo-trang-ve-day-du');
    if (lienKetDayDu) lienKetDayDu.addEventListener('click', dongHopThoaiVe);
    document.getElementById('lop-phu-ve').hidden = false;
    document.getElementById('nut-dong-hop-thoai-ve').focus();
  }

  function dongHopThoaiVe() {
    document.getElementById('lop-phu-ve').hidden = true;
  }

  function taoHtmlTrangThaiRong(tieuDe, moTa, htmlHanhDong) {
    return (
      '<section class="rong">' +
        '<div class="bieu-tuong-rong">' + BIEU_TUONG.hopThu + '</div>' +
        '<h2>' + thoatHtml(tieuDe) + '</h2>' +
        '<p class="phu mb-16">' + thoatHtml(moTa) + '</p>' +
        (htmlHanhDong || '') +
      '</section>'
    );
  }

  // 1. Danh sách sự kiện (chỉ hiển thị PUBLISHED theo REQ-17)
  function hienThiDanhSachSuKien(khung) {
    const suKienDaCongBo = DuLieu.DANH_SACH_SU_KIEN.filter((ev) => ev.status === 'PUBLISHED');
    const htmlThe = suKienDaCongBo.map((ev) => {
      const soLuong = layDangKyTheoSuKien(ev.id).length;
      const phanTram = Math.min(100, Math.round((soLuong / ev.capacity) * 100));
      const daDay = soLuong >= ev.capacity;
      const lyDoKhoa = layLyDoKhoaDangKy(ev, soLuong);
      const biKhoa = Boolean(lyDoKhoa);
      const lopThanh = daDay ? 'day' : (soLuong === 0 ? 'rong-tien-do' : '');

      return (
        '<article class="the the-su-kien">' +
          '<div class="dau-the-su-kien">' +
            '<span class="chu-ma chu-rat-nho phu dam-vua">' + thoatHtml(ev.id) + '</span>' +
            taoNhanTrangThaiSuKien(ev, soLuong) +
          '</div>' +
          '<div><h3>' + thoatHtml(ev.title) + '</h3><p class="phu chu-nho mb-0">' + thoatHtml(ev.summary) + '</p></div>' +
          '<div class="meta-su-kien">' +
            '<div class="dong-meta-su-kien">' + BIEU_TUONG.lich + '<span>' + thoatHtml(ev.dateLabel) + '</span></div>' +
            '<div class="dong-meta-su-kien">' + BIEU_TUONG.ghim + '<span>' + thoatHtml(ev.location) + '</span></div>' +
            '<div class="dong-meta-su-kien">' + BIEU_TUONG.nguoi + '<span>' + thoatHtml(ev.organizer) + ' · ' + ev.sessions.length + ' phiên</span></div>' +
          '</div>' +
          '<div class="hop-suc-chua">' +
            '<div class="nhan-suc-chua"><span>Đã đăng ký</span><span>' + soLuong + ' / ' + ev.capacity + ' người</span></div>' +
            '<div class="thanh-tien-do"><div class="muc-tien-do ' + lopThanh + '" style="width:' + phanTram + '%;"></div></div>' +
            '<a href="#/su-kien/' + encodeURIComponent(ev.id) + '" class="nut ' + (biKhoa ? 'nut-trung-tinh' : 'nut-chinh') + ' nut-rong mt-12">' +
              (lyDoKhoa ? ('Xem chi tiết (' + thoatHtml(lyDoKhoa.nhanNut) + ')') : 'Xem chi tiết &amp; Đăng ký') +
            '</a>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    khung.innerHTML =
      '<div class="tieu-de-trang">' +
        '<div>' +
          '<h1>Sự kiện đang mở đăng ký</h1>' +
          '<p class="phu mb-0">Chọn sự kiện để xem phiên tham dự, đăng ký và nhận vé QR duy nhất.</p>' +
        '</div>' +
        '<div class="thao-tac-dau-trang">' +
          '<a href="#/tra-cuu" class="nut nut-phu">' + BIEU_TUONG.qr + '<span>Tra cứu vé</span></a>' +
        '</div>' +
      '</div>' +
      '<div class="luoi-su-kien">' + htmlThe + '</div>';
  }

  // 2. Chi tiết sự kiện & Biểu mẫu đăng ký
  function hienThiChiTietSuKien(khung, eventId) {
    const suKien = timSuKienTheoId(eventId);
    if (!suKien) {
      khung.innerHTML = taoHtmlTrangThaiRong(
        'Không tìm thấy sự kiện',
        'Đường dẫn sự kiện không tồn tại.',
        '<a href="#/su-kien" class="nut nut-chinh">Quay lại danh sách sự kiện</a>'
      );
      return;
    }

    const dsDangKy = layDangKyTheoSuKien(suKien.id);
    const soLuong = dsDangKy.length;
    const lyDoKhoa = layLyDoKhoaDangKy(suKien, soLuong);
    const biKhoa = Boolean(lyDoKhoa);
    const banNhap = trangThai.banNhapDangKy[suKien.id] || {
      fullName: '',
      email: '',
      phone: '',
      organization: '',
      sessionIds: suKien.sessions.length === 1 ? [suKien.sessions[0].id] : [],
    };
    trangThai.banNhapDangKy[suKien.id] = banNhap;

    const canhBaoKhoa = lyDoKhoa
      ? '<div class="thong-bao bao-loi mb-16" role="alert">' + BIEU_TUONG.canhBao +
          '<div class="noi-dung-bao"><div class="tieu-de-bao">' + thoatHtml(lyDoKhoa.tieuDe) + '</div>' +
          thoatHtml(lyDoKhoa.chiTiet) + '</div>' +
        '</div>'
      : '';

    khung.innerHTML =
      '<a href="#/su-kien" class="duong-dan">' + BIEU_TUONG.quayLai + '<span>Quay lại danh sách sự kiện</span></a>' +
      '<div class="bo-cuc-chi-tiet">' +
        '<section class="the">' +
          '<div class="dau-the-su-kien mb-12">' +
            '<span class="chu-ma chu-rat-nho phu dam-vua">' + thoatHtml(suKien.id) + '</span>' +
            taoNhanTrangThaiSuKien(suKien, soLuong) +
          '</div>' +
          '<h1>' + thoatHtml(suKien.title) + '</h1>' +
          '<p class="phu">' + thoatHtml(suKien.summary) + '</p>' +
          '<div class="meta-su-kien mt-16">' +
            '<div class="dong-meta-su-kien">' + BIEU_TUONG.lich + '<span><strong>Thời gian:</strong> ' + thoatHtml(suKien.dateLabel) + '</span></div>' +
            '<div class="dong-meta-su-kien">' + BIEU_TUONG.ghim + '<span><strong>Địa điểm:</strong> ' + thoatHtml(suKien.location) + '</span></div>' +
            '<div class="dong-meta-su-kien">' + BIEU_TUONG.nguoi + '<span><strong>Đơn vị tổ chức:</strong> ' + thoatHtml(suKien.organizer) + '</span></div>' +
          '</div>' +
          '<div class="hop-suc-chua mt-16">' +
            '<div class="nhan-suc-chua"><span>Số lượng đã đăng ký</span><span>' + soLuong + ' / ' + suKien.capacity + ' người</span></div>' +
            '<div class="thanh-tien-do"><div class="muc-tien-do ' + (biKhoa ? 'day' : (soLuong === 0 ? 'rong-tien-do' : '')) + '" style="width:' + Math.min(100, Math.round((soLuong / suKien.capacity) * 100)) + '%;"></div></div>' +
          '</div>' +
        '</section>' +

        '<section class="the">' +
          '<h2>Đăng ký tham dự</h2>' +
          '<p class="phu chu-nho mb-16">Không cần tài khoản. Chỉ cần nhập họ tên và email để nhận vé QR điện tử duy nhất.</p>' +
          canhBaoKhoa +
          '<div id="canh-bao-trung-email" hidden></div>' +
          '<form id="bieu-mau-dang-ky" novalidate>' +
            '<div class="truong">' +
              '<span class="nhan-truong">Chọn phiên tham dự <span class="dau-bat-buoc">*</span></span>' +
              '<div class="ds-phien">' +
                suKien.sessions.map((s) => {
                  const daChon = banNhap.sessionIds.includes(s.id);
                  return (
                    '<label class="chon-phien ' + (daChon ? 'da-chon' : '') + ' ' + (biKhoa ? 'bi-khoa' : '') + '">' +
                      '<input type="checkbox" name="sessions" value="' + thoatHtml(s.id) + '" ' + (daChon ? 'checked' : '') + ' ' + (biKhoa ? 'disabled' : '') + ' />' +
                      '<div class="thong-tin-phien">' +
                        '<div class="ten-phien">' + thoatHtml(s.title) + '</div>' +
                        '<div class="meta-phien">' + thoatHtml(s.time) + ' · ' + thoatHtml(s.room) + (s.speaker ? ' · Diễn giả: ' + thoatHtml(s.speaker) : '') + '</div>' +
                      '</div>' +
                    '</label>'
                  );
                }).join('') +
              '</div>' +
              '<div class="loi-truong" id="loi-phien" hidden></div>' +
            '</div>' +

            '<div class="truong">' +
              '<label class="nhan-truong" for="nhap-ho-ten">Họ và tên <span class="dau-bat-buoc">*</span></label>' +
              '<input type="text" id="nhap-ho-ten" class="o-nhap" placeholder="Ví dụ: Phạm Thị Lan" value="' + thoatHtml(banNhap.fullName) + '" ' + (biKhoa ? 'disabled' : '') + ' />' +
              '<div class="loi-truong" id="loi-ho-ten" hidden></div>' +
            '</div>' +

            '<div class="truong">' +
              '<label class="nhan-truong" for="nhap-email">Email <span class="dau-bat-buoc">*</span></label>' +
              '<input type="email" id="nhap-email" class="o-nhap" placeholder="Ví dụ: phamthilan@example.com" value="' + thoatHtml(banNhap.email) + '" ' + (biKhoa ? 'disabled' : '') + ' />' +
              '<div class="loi-truong" id="loi-email" hidden></div>' +
            '</div>' +

            '<div class="truong">' +
              '<label class="nhan-truong" for="nhap-sdt">Số điện thoại <span class="phu chu-rat-nho">(không bắt buộc)</span></label>' +
              '<input type="tel" id="nhap-sdt" class="o-nhap" inputmode="numeric" maxlength="10" placeholder="Ví dụ: 0900555666" value="' + thoatHtml(banNhap.phone) + '" ' + (biKhoa ? 'disabled' : '') + ' />' +
              '<div class="goi-y-truong">Nếu nhập: 10 chữ số, bắt đầu bằng 0.</div>' +
              '<div class="loi-truong" id="loi-sdt" hidden></div>' +
            '</div>' +

            '<div class="truong">' +
              '<label class="nhan-truong" for="nhap-don-vi">Đơn vị / Tổ chức</label>' +
              '<input type="text" id="nhap-don-vi" class="o-nhap" placeholder="Không bắt buộc" value="' + thoatHtml(banNhap.organization) + '" ' + (biKhoa ? 'disabled' : '') + ' />' +
            '</div>' +

            '<button type="submit" class="nut nut-chinh nut-lon nut-rong" ' + (biKhoa ? 'disabled' : '') + '>' +
              (lyDoKhoa ? thoatHtml(lyDoKhoa.nhanNut) : 'Hoàn tất đăng ký') +
            '</button>' +
          '</form>' +
        '</section>' +
      '</div>';

    const oHoTen = document.getElementById('nhap-ho-ten');
    const oEmail = document.getElementById('nhap-email');
    const oSdt = document.getElementById('nhap-sdt');
    const oDonVi = document.getElementById('nhap-don-vi');
    const hopTrungEmail = document.getElementById('canh-bao-trung-email');

    oHoTen.addEventListener('input', () => { banNhap.fullName = oHoTen.value; });
    oEmail.addEventListener('input', () => { banNhap.email = oEmail.value; });
    oSdt.addEventListener('input', () => { banNhap.phone = oSdt.value; });
    oDonVi.addEventListener('input', () => { banNhap.organization = oDonVi.value; });

    khung.querySelectorAll('input[name="sessions"]').forEach((cb) => {
      cb.addEventListener('change', () => {
        banNhap.sessionIds = Array.from(khung.querySelectorAll('input[name="sessions"]:checked')).map((el) => el.value);
        khung.querySelectorAll('.chon-phien').forEach((label) => {
          label.classList.toggle('da-chon', label.querySelector('input').checked);
        });
      });
    });

    document.getElementById('bieu-mau-dang-ky').addEventListener('submit', (e) => {
      e.preventDefault();
      if (biKhoa) return;

      const datLoi = (oNhap, idLoi, thongDiep) => {
        const box = document.getElementById(idLoi);
        if (thongDiep) {
          if (oNhap) oNhap.classList.add('loi-o');
          box.textContent = thongDiep;
          box.hidden = false;
          return false;
        }
        if (oNhap) oNhap.classList.remove('loi-o');
        box.hidden = true;
        return true;
      };

      hopTrungEmail.hidden = true;
      const fullName = oHoTen.value.trim();
      const email = oEmail.value.trim();
      const phone = oSdt.value.trim();
      const organization = oDonVi.value.trim();
      const sessionIds = Array.from(khung.querySelectorAll('input[name="sessions"]:checked')).map((el) => el.value);

      const hopLePhien = datLoi(null, 'loi-phien', sessionIds.length ? '' : 'Vui lòng chọn ít nhất 1 phiên tham dự.');
      const hopLeHoTen = datLoi(oHoTen, 'loi-ho-ten', fullName ? '' : 'Vui lòng nhập họ và tên.');
      const hopLeEmail = datLoi(oEmail, 'loi-email', !email ? 'Vui lòng nhập email.' : (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? '' : 'Email không đúng định dạng.'));
      const hopLeSdt = datLoi(oSdt, 'loi-sdt', !phone ? '' : (/^0\d{9}$/.test(phone) ? '' : 'Số điện thoại phải gồm đúng 10 chữ số và bắt đầu bằng số 0.'));

      if (!hopLePhien || !hopLeHoTen || !hopLeEmail || !hopLeSdt) return;

      const banTrung = dsDangKy.find((r) => r.email.toLowerCase() === email.toLowerCase());
      if (banTrung) {
        oEmail.classList.add('loi-o');
        hopTrungEmail.className = 'thong-bao bao-canh-bao mb-16';
        hopTrungEmail.innerHTML =
          BIEU_TUONG.canhBao +
          '<div class="noi-dung-bao">' +
            '<div class="tieu-de-bao">Email này đã đăng ký sự kiện</div>' +
            '<p class="chu-nho mb-8">Email <strong>' + thoatHtml(email) + '</strong> đã được cấp mã vé <code class="chu-ma">' + thoatHtml(banTrung.ticketCode) + '</code>.</p>' +
            '<button type="button" class="nut nut-chinh nut-nho" id="nut-xem-ve-cu">Xem lại vé QR cũ</button>' +
          '</div>';
        hopTrungEmail.hidden = false;
        document.getElementById('nut-xem-ve-cu').addEventListener('click', () => {
          dieuHuong('#/ve/' + encodeURIComponent(banTrung.ticketCode));
        });
        return;
      }

      const veMoi = {
        ticketCode: sinhMaVeTiepTheo(suKien),
        eventId: suKien.id,
        sessionIds,
        fullName,
        email,
        phone,
        organization,
        status: 'VALID_PENDING',
        createdAt: new Date().toISOString(),
        checkedInAt: null,
      };
      trangThai.danhSachDangKy.unshift(veMoi);
      delete trangThai.banNhapDangKy[suKien.id];
      DuLieu.luuDanhSachDangKy(trangThai.danhSachDangKy);
      hienThongBaoNoi('Đăng ký thành công. Mã vé: ' + veMoi.ticketCode, 'ok');
      dieuHuong('#/ve/' + encodeURIComponent(veMoi.ticketCode));
    });
  }

  // 3. Trang vé QR điện tử
  function hienThiTrangVe(khung, maVe) {
    const reg = timDangKyTheoMaVe(maVe);
    if (!reg) {
      khung.innerHTML = taoHtmlTrangThaiRong(
        'Không tìm thấy vé QR',
        'Không có vé nào khớp với mã "' + maVe + '".',
        '<div class="nhom-nut" style="justify-content:center;">' +
          '<a href="#/tra-cuu" class="nut nut-chinh">Tra cứu vé</a>' +
          '<a href="#/su-kien" class="nut nut-trung-tinh">Danh sách sự kiện</a>' +
        '</div>'
      );
      return;
    }

    khung.innerHTML =
      '<div class="khung-ve">' +
        '<div class="khong-in">' +
          '<a href="#/su-kien" class="duong-dan">' + BIEU_TUONG.quayLai + '<span>Quay lại danh sách sự kiện</span></a>' +
        '</div>' +
        taoHtmlTheVe(reg, timSuKienTheoId(reg.eventId), { trongHopThoai: false }) +
      '</div>';

    ganSuKienNutVe(khung);
  }

  // 4. Tra cứu vé
  function hienThiTraCuu(khung) {
    const tuKhoa = trangThai.tuKhoaTraCuu.trim().toLowerCase();
    let htmlKetQua = '';

    if (trangThai.daGuiTraCuu && tuKhoa) {
      const ketQua = trangThai.danhSachDangKy.filter((r) => (
        r.email.toLowerCase() === tuKhoa || r.ticketCode.toLowerCase() === tuKhoa
      ));
      if (!ketQua.length) {
        htmlKetQua = taoHtmlTrangThaiRong(
          'Không tìm thấy vé phù hợp',
          'Không có đăng ký nào khớp với "' + trangThai.tuKhoaTraCuu.trim() + '".',
          '<a href="#/su-kien" class="nut nut-chinh">Xem danh sách sự kiện</a>'
        );
      } else {
        htmlKetQua =
          '<h3 class="mt-24 mb-12">Kết quả (' + ketQua.length + ' vé)</h3>' +
          '<div class="ds-phien">' +
            ketQua.map((reg) => {
              const ev = timSuKienTheoId(reg.eventId);
              return (
                '<article class="the">' +
                  '<div class="dau-the-su-kien mb-8">' +
                    '<span class="chu-ma dam">' + thoatHtml(reg.ticketCode) + '</span>' +
                    taoNhanTrangThaiVe(reg.status) +
                  '</div>' +
                  '<h3 class="mb-0">' + thoatHtml(ev ? ev.title : reg.eventId) + '</h3>' +
                  '<p class="phu chu-nho mt-8 mb-12">' + thoatHtml(reg.fullName) + ' · ' + thoatHtml(reg.email) + '<br />' + thoatHtml(ev ? ev.dateLabel : '') + '</p>' +
                  '<div class="nhom-nut">' +
                    '<button type="button" class="nut nut-chinh" data-mo-ve="' + thoatHtml(reg.ticketCode) + '">' + BIEU_TUONG.qr + '<span>Xem vé QR</span></button>' +
                    '<a href="#/ve/' + encodeURIComponent(reg.ticketCode) + '" class="nut nut-phu">Trang vé đầy đủ</a>' +
                  '</div>' +
                '</article>'
              );
            }).join('') +
          '</div>';
      }
    }

    khung.innerHTML =
      '<div class="khung-tra-cuu">' +
        '<div class="tieu-de-trang"><div><h1>Tra cứu vé</h1><p class="phu mb-0">Nhập email hoặc mã vé để mở lại vé QR đã đăng ký.</p></div></div>' +
        '<section class="the">' +
          '<form id="bieu-mau-tra-cuu" novalidate>' +
            '<label class="nhan-truong" for="o-tra-cuu">Email hoặc mã vé</label>' +
            '<div class="dong-form-tra-cuu">' +
              '<input type="text" id="o-tra-cuu" class="o-nhap" placeholder="Ví dụ: nguyenvana@example.com hoặc EP-EVT001-0001" value="' + thoatHtml(trangThai.tuKhoaTraCuu) + '" />' +
              '<button type="submit" class="nut nut-chinh nut-lon">Tra cứu vé</button>' +
            '</div>' +
            '<div class="loi-truong" id="loi-tra-cuu" hidden></div>' +
          '</form>' +
        '</section>' +
        htmlKetQua +
      '</div>';

    const oTraCuu = document.getElementById('o-tra-cuu');
    const loiTraCuu = document.getElementById('loi-tra-cuu');
    document.getElementById('bieu-mau-tra-cuu').addEventListener('submit', (e) => {
      e.preventDefault();
      const giaTri = oTraCuu.value.trim();
      if (!giaTri) {
        oTraCuu.classList.add('loi-o');
        loiTraCuu.textContent = 'Vui lòng nhập email hoặc mã vé.';
        loiTraCuu.hidden = false;
        return;
      }
      oTraCuu.classList.remove('loi-o');
      loiTraCuu.hidden = true;
      trangThai.tuKhoaTraCuu = giaTri;
      trangThai.daGuiTraCuu = true;
      hienThiNoiDungChinh();
    });

    khung.querySelectorAll('[data-mo-ve]').forEach((btn) => {
      btn.addEventListener('click', () => moHopThoaiVe(btn.getAttribute('data-mo-ve')));
    });
  }

  // 5. Danh sách đăng ký (Ban tổ chức)
  function hienThiDanhSachDangKyBtc(khung) {
    const f = trangThai.boLocBtc;
    const phamViSuKien = f.eventId === 'ALL' ? DuLieu.DANH_SACH_SU_KIEN : DuLieu.DANH_SACH_SU_KIEN.filter((e) => e.id === f.eventId);
    const tongSucChua = phamViSuKien.reduce((tong, e) => tong + e.capacity, 0);
    const phamViDangKy = f.eventId === 'ALL' ? trangThai.danhSachDangKy : trangThai.danhSachDangKy.filter((r) => r.eventId === f.eventId);

    const tongDangKy = phamViDangKy.length;
    const daCheckIn = phamViDangKy.filter((r) => r.status === 'CHECKED_IN').length;
    const chuaCheckIn = tongDangKy - daCheckIn;
    const choConLai = Math.max(0, tongSucChua - tongDangKy);

    const tuKhoa = f.tuKhoa.trim().toLowerCase();
    const daLoc = phamViDangKy.filter((r) => {
      if (f.status !== 'ALL' && r.status !== f.status) return false;
      if (!tuKhoa) return true;
      return r.fullName.toLowerCase().includes(tuKhoa) || r.email.toLowerCase().includes(tuKhoa) || r.ticketCode.toLowerCase().includes(tuKhoa);
    });

    let htmlDanhSach = '';
    if (!daLoc.length) {
      const suKienDangChon = f.eventId !== 'ALL' ? timSuKienTheoId(f.eventId) : null;
      const suKienRong = suKienDangChon && phamViDangKy.length === 0;
      htmlDanhSach = taoHtmlTrangThaiRong(
        suKienRong ? 'Chưa có người đăng ký cho sự kiện này' : 'Không tìm thấy bản ghi phù hợp',
        suKienRong ? 'Sự kiện hiện có 0/' + suKienDangChon.capacity + ' lượt đăng ký.' : 'Thử thay đổi từ khóa hoặc bộ lọc.',
        suKienRong
          ? '<a href="#/su-kien/' + encodeURIComponent(suKienDangChon.id) + '" class="nut nut-chinh">Mở trang đăng ký</a>'
          : '<button type="button" class="nut nut-trung-tinh" id="nut-xoa-bo-loc">Xóa bộ lọc</button>'
      );
    } else {
      const cacDong = daLoc.map((reg) => {
        const ev = timSuKienTheoId(reg.eventId);
        return (
          '<tr>' +
            '<td data-label="Mã vé"><span class="chu-ma dam">' + thoatHtml(reg.ticketCode) + '</span></td>' +
            '<td data-label="Người tham dự"><strong>' + thoatHtml(reg.fullName) + '</strong><div class="chu-rat-nho phu">' + thoatHtml(reg.email) + '</div></td>' +
            '<td data-label="Sự kiện"><div class="chu-nho">' + thoatHtml(ev ? ev.title : reg.eventId) + '</div><div class="chu-rat-nho phu">' + reg.sessionIds.length + ' phiên' + (reg.phone ? ' · ' + thoatHtml(reg.phone) : '') + '</div></td>' +
            '<td data-label="Trạng thái">' + taoNhanTrangThaiVe(reg.status) + '</td>' +
            '<td data-label="Thời gian ĐK"><span class="chu-rat-nho phu">' + dinhDangNgayGioVi(reg.createdAt) + '</span></td>' +
            '<td data-label="Thao tác"><button type="button" class="nut nut-phu nut-nho" data-xem-ve="' + thoatHtml(reg.ticketCode) + '">Xem vé</button></td>' +
          '</tr>'
        );
      }).join('');

      htmlDanhSach =
        '<div class="khung-bang">' +
          '<table class="bang-du-lieu">' +
            '<thead><tr><th>Mã vé</th><th>Người tham dự</th><th>Sự kiện</th><th>Trạng thái</th><th>Thời gian ĐK</th><th>Thao tác</th></tr></thead>' +
            '<tbody>' + cacDong + '</tbody>' +
          '</table>' +
        '</div>';
    }

    khung.innerHTML =
      '<div class="tieu-de-trang">' +
        '<div><h1>Danh sách đăng ký</h1><p class="phu mb-0">Theo dõi số chỗ còn lại, trạng thái vé và mở lại vé QR.</p></div>' +
        '<div class="thao-tac-dau-trang">' +
          '<button type="button" class="nut nut-trung-tinh" id="nut-dat-lai-du-lieu">' + BIEU_TUONG.lamMoi + '<span>Đặt lại dữ liệu</span></button>' +
        '</div>' +
      '</div>' +
      '<section class="luoi-thong-ke" aria-label="Thống kê đăng ký">' +
        '<div class="the-thong-ke chinh"><div class="nhan-thong-ke">Tổng đăng ký</div><div class="gia-tri-thong-ke">' + tongDangKy + '</div></div>' +
        '<div class="the-thong-ke thanh-cong"><div class="nhan-thong-ke">Đã check-in</div><div class="gia-tri-thong-ke">' + daCheckIn + '</div></div>' +
        '<div class="the-thong-ke canh-bao"><div class="nhan-thong-ke">Chưa check-in</div><div class="gia-tri-thong-ke">' + chuaCheckIn + '</div></div>' +
        '<div class="the-thong-ke"><div class="nhan-thong-ke">Số chỗ còn lại</div><div class="gia-tri-thong-ke">' + choConLai + '</div></div>' +
      '</section>' +
      '<section class="the mb-16">' +
        '<div class="thanh-loc">' +
          '<div>' +
            '<label class="nhan-truong" for="loc-su-kien">Sự kiện</label>' +
            '<select id="loc-su-kien" class="o-chon">' +
              '<option value="ALL"' + (f.eventId === 'ALL' ? ' selected' : '') + '>Tất cả sự kiện (' + trangThai.danhSachDangKy.length + ')</option>' +
              DuLieu.DANH_SACH_SU_KIEN.map((ev) => {
                const c = layDangKyTheoSuKien(ev.id).length;
                return '<option value="' + thoatHtml(ev.id) + '"' + (f.eventId === ev.id ? ' selected' : '') + '>' + thoatHtml(ev.title) + ' (' + c + '/' + ev.capacity + ')</option>';
              }).join('') +
            '</select>' +
          '</div>' +
          '<div>' +
            '<label class="nhan-truong" for="loc-trang-thai">Trạng thái</label>' +
            '<select id="loc-trang-thai" class="o-chon">' +
              '<option value="ALL"' + (f.status === 'ALL' ? ' selected' : '') + '>Tất cả</option>' +
              '<option value="VALID_PENDING"' + (f.status === 'VALID_PENDING' ? ' selected' : '') + '>Chưa check-in</option>' +
              '<option value="CHECKED_IN"' + (f.status === 'CHECKED_IN' ? ' selected' : '') + '>Đã check-in</option>' +
            '</select>' +
          '</div>' +
          '<div>' +
            '<label class="nhan-truong" for="loc-tu-khoa">Tìm kiếm</label>' +
            '<input type="search" id="loc-tu-khoa" class="o-nhap" placeholder="Tên, email hoặc mã vé..." value="' + thoatHtml(f.tuKhoa) + '" />' +
          '</div>' +
        '</div>' +
      '</section>' +
      htmlDanhSach;

    document.getElementById('nut-dat-lai-du-lieu').addEventListener('click', () => {
      trangThai.danhSachDangKy = DuLieu.datLaiDanhSachDangKy();
      trangThai.boLocBtc = { eventId: 'ALL', status: 'ALL', tuKhoa: '' };
      hienThiNoiDungChinh();
      hienThongBaoNoi('Đã đặt lại dữ liệu ban đầu.', 'ok');
    });

    document.getElementById('loc-su-kien').addEventListener('change', (e) => {
      trangThai.boLocBtc.eventId = e.target.value;
      hienThiNoiDungChinh();
    });
    document.getElementById('loc-trang-thai').addEventListener('change', (e) => {
      trangThai.boLocBtc.status = e.target.value;
      hienThiNoiDungChinh();
    });
    document.getElementById('loc-tu-khoa').addEventListener('input', (e) => {
      const viTri = e.target.selectionStart;
      trangThai.boLocBtc.tuKhoa = e.target.value;
      hienThiNoiDungChinh();
      const ref = document.getElementById('loc-tu-khoa');
      if (ref) {
        ref.focus();
        try { ref.setSelectionRange(viTri, viTri); } catch (_) {}
      }
    });

    khung.querySelectorAll('[data-xem-ve]').forEach((btn) => {
      btn.addEventListener('click', () => moHopThoaiVe(btn.getAttribute('data-xem-ve')));
    });

    const nutXoaLoc = document.getElementById('nut-xoa-bo-loc');
    if (nutXoaLoc) {
      nutXoaLoc.addEventListener('click', () => {
        trangThai.boLocBtc = { eventId: 'ALL', status: 'ALL', tuKhoa: '' };
        hienThiNoiDungChinh();
      });
    }
  }

  function hienThiNoiDungChinh() {
    const khung = document.getElementById('noi-dung-chinh');
    switch (trangThai.duongDan.ten) {
      case 'su-kien': hienThiDanhSachSuKien(khung); break;
      case 'chi-tiet-su-kien': hienThiChiTietSuKien(khung, trangThai.duongDan.thamSo); break;
      case 've': hienThiTrangVe(khung, trangThai.duongDan.thamSo); break;
      case 'tra-cuu': hienThiTraCuu(khung); break;
      case 'btc-dang-ky': hienThiDanhSachDangKyBtc(khung); break;
      default: hienThiDanhSachSuKien(khung);
    }
  }

  function phanTichHashVaHienThi() {
    trangThai.duongDan = phanTichHash();
    dongHopThoaiVe();
    hienThiDieuHuong();
    hienThiNoiDungChinh();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      dongHopThoaiVe();
      dongMenuDiDong();
    }
  });
  document.getElementById('nut-menu-di-dong').addEventListener('click', moMenuDiDong);
  document.getElementById('nut-dong-menu').addEventListener('click', dongMenuDiDong);
  document.getElementById('lop-phu-menu').addEventListener('click', dongMenuDiDong);
  document.getElementById('nut-dong-hop-thoai-ve').addEventListener('click', dongHopThoaiVe);
  document.getElementById('lop-phu-ve').addEventListener('click', (e) => {
    if (e.target.id === 'lop-phu-ve') dongHopThoaiVe();
  });
  window.addEventListener('hashchange', phanTichHashVaHienThi);

  phanTichHashVaHienThi();
})();
