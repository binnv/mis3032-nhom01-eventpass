/* EventPass – Giao diện tương tác Module M3 (Đăng ký và vé QR) */

(function () {
  'use strict';

  const Data = window.EventPassData;
  const QR = window.EventPassQR;

  const state = {
    registrations: Data.loadRegistrations(),
    route: { name: 'events', param: null },
    btcFilters: { eventId: 'ALL', status: 'ALL', query: '' },
    regFormDraft: {},
    lookupQuery: '',
    lookupSubmitted: false,
  };

  const ICONS = {
    calendar: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
    pin: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    users: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    copy: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    printer: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>',
    arrowLeft: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>',
    alert: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',
    inbox: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg>',
    qr: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h3M20 17v3"/></svg>',
    refresh: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>',
  };

  function esc(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, (ch) => (
      { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]
    ));
  }

  function showToast(message, variant) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const el = document.createElement('div');
    el.className = 'toast ' + (variant || '');
    el.textContent = message;
    container.appendChild(el);
    window.setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.2s ease';
      window.setTimeout(() => el.remove(), 220);
    }, 2800);
  }

  function copyText(text, successMsg) {
    const done = () => showToast(successMsg || ('Đã sao chép: ' + text), 'success');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => {
        fallbackCopy(text);
        done();
      });
    } else {
      fallbackCopy(text);
      done();
    }
  }

  function fallbackCopy(text) {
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

  function getEventById(id) {
    return Data.EVENTS.find((ev) => ev.id === id) || null;
  }

  function getEventRegistrations(eventId) {
    return state.registrations.filter((r) => r.eventId === eventId);
  }

  function getRegistrationByCode(code) {
    const normalized = String(code || '').trim().toUpperCase();
    return state.registrations.find((r) => r.ticketCode.toUpperCase() === normalized) || null;
  }

  function generateNextTicketCode(event) {
    const existingNums = getEventRegistrations(event.id).map((r) => {
      const parts = r.ticketCode.split('-');
      const n = parseInt(parts[parts.length - 1], 10);
      return Number.isFinite(n) ? n : 0;
    });
    const next = (existingNums.length ? Math.max(...existingNums) : 0) + 1;
    return event.ticketPrefix + '-' + String(next).padStart(4, '0');
  }

  function formatStatusBadge(status) {
    if (status === 'CHECKED_IN') return '<span class="badge badge-success">Đã check-in</span>';
    return '<span class="badge badge-primary">Vé hợp lệ – Chưa check-in</span>';
  }

  function formatEventStatusBadge(event, count) {
    if (event.status === 'CANCELLED') {
      return '<span class="badge badge-error">Đã hủy</span>';
    }
    if (event.status !== 'PUBLISHED') {
      return '<span class="badge badge-neutral">Bản nháp</span>';
    }
    if (event.startAt && Date.now() >= new Date(event.startAt).getTime()) {
      return '<span class="badge badge-neutral">Đã bắt đầu</span>';
    }
    if (count >= event.capacity) {
      return '<span class="badge badge-error">Đã đủ chỗ (' + count + '/' + event.capacity + ')</span>';
    }
    if (count === 0) {
      return '<span class="badge badge-neutral">Chưa có đăng ký (0/' + event.capacity + ')</span>';
    }
    const left = event.capacity - count;
    if (left <= 10) return '<span class="badge badge-warning">Sắp đầy · Còn ' + left + ' chỗ</span>';
    return '<span class="badge badge-success">Còn ' + left + ' chỗ</span>';
  }

  function getRegistrationBlockReason(event, count) {
    if (event.status === 'CANCELLED') {
      return {
        title: 'Sự kiện đã bị hủy',
        detail: 'Biểu mẫu đăng ký đã được khóa theo quy định.',
        buttonLabel: 'Sự kiện đã bị hủy',
      };
    }
    if (event.status !== 'PUBLISHED') {
      return {
        title: 'Sự kiện chưa được công bố',
        detail: 'Hiện chưa mở nhận đăng ký cho sự kiện này.',
        buttonLabel: 'Chưa mở đăng ký',
      };
    }
    if (event.startAt && Date.now() >= new Date(event.startAt).getTime()) {
      return {
        title: 'Sự kiện đã bắt đầu, ngừng nhận đăng ký',
        detail: 'Chỉ được đăng ký trước giờ bắt đầu của sự kiện.',
        buttonLabel: 'Đã ngừng đăng ký',
      };
    }
    if (count >= event.capacity) {
      return {
        title: 'Sự kiện đã đủ sức chứa (' + count + '/' + event.capacity + ')',
        detail: 'Biểu mẫu đăng ký đã được khóa. Vui lòng chọn sự kiện khác.',
        buttonLabel: 'Đã đủ sức chứa',
      };
    }
    return null;
  }

  function formatDateTimeVi(iso) {
    if (!iso) return '—';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '—';
    const pad = (n) => String(n).padStart(2, '0');
    return pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + '/' + d.getFullYear() + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }

  function getSessionLabels(event, sessionIds) {
    if (!event) return [];
    return sessionIds.map((sid) => event.sessions.find((s) => s.id === sid)).filter(Boolean);
  }

  function navigate(hash) {
    if (window.location.hash === hash) parseHashAndRender();
    else window.location.hash = hash;
  }

  function parseHash() {
    const raw = (window.location.hash || '').replace(/^#/, '') || '/su-kien';
    const clean = raw.startsWith('/') ? raw : '/' + raw;
    const parts = clean.split('/').filter(Boolean);

    if (!parts.length || parts[0] === 'su-kien') {
      if (parts[1]) return { name: 'event-detail', param: decodeURIComponent(parts[1]) };
      return { name: 'events', param: null };
    }
    if (parts[0] === 'tra-cuu') return { name: 'lookup', param: null };
    if (parts[0] === 've' && parts[1]) return { name: 'ticket', param: decodeURIComponent(parts[1]) };
    if (parts[0] === 'quan-ly' && parts[1] === 'dang-ky') return { name: 'btc-registrations', param: null };
    return { name: 'events', param: null };
  }

  function renderNav() {
    const r = state.route;
    const isEvents = r.name === 'events' || r.name === 'event-detail' || r.name === 'ticket';

    document.getElementById('desktop-nav').innerHTML =
      '<a class="nav-link ' + (isEvents ? 'active' : '') + '" href="#/su-kien">Danh sách sự kiện</a>' +
      '<a class="nav-link ' + (r.name === 'lookup' ? 'active' : '') + '" href="#/tra-cuu">Tra cứu vé</a>' +
      '<a class="nav-link ' + (r.name === 'btc-registrations' ? 'active' : '') + '" href="#/quan-ly/dang-ky">Danh sách đăng ký</a>';

    const mobileContent = document.getElementById('mobile-nav-content');
    mobileContent.innerHTML =
      '<a class="mobile-nav-link ' + (isEvents ? 'active' : '') + '" href="#/su-kien">Danh sách sự kiện</a>' +
      '<a class="mobile-nav-link ' + (r.name === 'lookup' ? 'active' : '') + '" href="#/tra-cuu">Tra cứu vé</a>' +
      '<a class="mobile-nav-link ' + (r.name === 'btc-registrations' ? 'active' : '') + '" href="#/quan-ly/dang-ky">Danh sách đăng ký</a>';
    mobileContent.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMobileDrawer));
  }

  function openMobileDrawer() {
    document.getElementById('mobile-drawer-backdrop').hidden = false;
    document.getElementById('mobile-drawer').hidden = false;
    document.getElementById('mobile-menu-btn').setAttribute('aria-expanded', 'true');
  }

  function closeMobileDrawer() {
    document.getElementById('mobile-drawer-backdrop').hidden = true;
    document.getElementById('mobile-drawer').hidden = true;
    document.getElementById('mobile-menu-btn').setAttribute('aria-expanded', 'false');
  }

  function buildTicketCardHtml(reg, event, options) {
    const opts = options || {};
    const sessions = getSessionLabels(event, reg.sessionIds);
    const qrPayload = reg.ticketCode + '|' + reg.eventId;
    const qrSvg = QR.renderQrSvg(qrPayload, { margin: 2, label: 'Mã QR vé ' + reg.ticketCode });

    return (
      '<article class="ticket-card">' +
        '<div class="ticket-banner">' +
          '<div class="ticket-banner-top">' +
            '<span class="ticket-banner-brand">EventPass · Vé QR điện tử</span>' +
            '<span class="badge" style="background:rgba(255,255,255,0.2);color:#fff;">' + esc(reg.eventId) + '</span>' +
          '</div>' +
          '<h2>' + esc(event ? event.title : reg.eventId) + '</h2>' +
        '</div>' +
        '<div class="ticket-body">' +
          '<div class="qr-frame">' +
            '<div class="qr-svg-wrap">' + qrSvg + '</div>' +
            '<div class="ticket-code-box">' + esc(reg.ticketCode) + '</div>' +
          '</div>' +
          '<div style="text-align:center;" class="mb-12">' + formatStatusBadge(reg.status) + '</div>' +
          '<dl class="ticket-dl">' +
            '<div class="ticket-dl-row"><dt>Họ và tên</dt><dd>' + esc(reg.fullName) + '</dd></div>' +
            '<div class="ticket-dl-row"><dt>Email</dt><dd>' + esc(reg.email) + '</dd></div>' +
            (reg.phone ? '<div class="ticket-dl-row"><dt>Số điện thoại</dt><dd>' + esc(reg.phone) + '</dd></div>' : '') +
            (reg.organization ? '<div class="ticket-dl-row"><dt>Đơn vị</dt><dd>' + esc(reg.organization) + '</dd></div>' : '') +
            '<div class="ticket-dl-row"><dt>Thời gian</dt><dd>' + esc(event ? event.dateLabel : '—') + '</dd></div>' +
            '<div class="ticket-dl-row"><dt>Địa điểm</dt><dd>' + esc(event ? event.location : '—') + '</dd></div>' +
          '</dl>' +
          '<hr class="ticket-divider" />' +
          '<div>' +
            '<div class="text-sm font-semibold">Phiên đã chọn (' + sessions.length + ')</div>' +
            '<div class="ticket-sessions-list">' +
              sessions.map((s) => (
                '<div class="ticket-session-item">' +
                  '<div class="font-semibold">' + esc(s.title) + '</div>' +
                  '<div class="text-xs muted">' + esc(s.time) + ' · ' + esc(s.room) + (s.speaker ? ' · Diễn giả: ' + esc(s.speaker) : '') + '</div>' +
                '</div>'
              )).join('') +
            '</div>' +
          '</div>' +
          '<div class="ticket-actions no-print">' +
            '<button type="button" class="btn btn-primary" data-copy-ticket="' + esc(reg.ticketCode) + '">' + ICONS.copy + '<span>Sao chép mã vé</span></button>' +
            '<button type="button" class="btn btn-outline" data-print-ticket="' + esc(reg.ticketCode) + '">' + ICONS.printer + '<span>Tải vé / In vé</span></button>' +
          '</div>' +
          (opts.isModal
            ? '<div class="mt-12 no-print" style="text-align:center;">' +
                '<a href="#/ve/' + encodeURIComponent(reg.ticketCode) + '" class="text-sm font-semibold" id="modal-open-full-ticket">Mở trang vé đầy đủ</a>' +
              '</div>'
            : '') +
        '</div>' +
      '</article>'
    );
  }

  function bindTicketActions(container) {
    container.querySelectorAll('[data-copy-ticket]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const code = btn.getAttribute('data-copy-ticket');
        copyText(code, 'Đã sao chép mã vé ' + code);
      });
    });
    container.querySelectorAll('[data-print-ticket]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.print();
      });
    });
  }

  function openTicketModal(ticketCode) {
    const reg = getRegistrationByCode(ticketCode);
    if (!reg) return;
    const event = getEventById(reg.eventId);
    document.getElementById('ticket-modal-subtitle').textContent = reg.ticketCode + ' · ' + reg.fullName;
    const body = document.getElementById('ticket-modal-body');
    body.innerHTML = buildTicketCardHtml(reg, event, { isModal: true });
    bindTicketActions(body);
    const fullLink = body.querySelector('#modal-open-full-ticket');
    if (fullLink) fullLink.addEventListener('click', closeTicketModal);
    document.getElementById('ticket-modal-backdrop').hidden = false;
    document.getElementById('ticket-modal-close').focus();
  }

  function closeTicketModal() {
    document.getElementById('ticket-modal-backdrop').hidden = true;
  }

  function renderEmptyState(title, desc, actionHtml) {
    return (
      '<section class="state-panel">' +
        '<div class="state-icon">' + ICONS.inbox + '</div>' +
        '<h2>' + esc(title) + '</h2>' +
        '<p class="muted mb-16">' + esc(desc) + '</p>' +
        (actionHtml || '') +
      '</section>'
    );
  }

  // 1. Danh sách sự kiện (chỉ hiển thị PUBLISHED theo REQ-17)
  function renderEvents(container) {
    const publishedEvents = Data.EVENTS.filter((ev) => ev.status === 'PUBLISHED');
    const cardsHtml = publishedEvents.map((ev) => {
      const count = getEventRegistrations(ev.id).length;
      const pct = Math.min(100, Math.round((count / ev.capacity) * 100));
      const isFull = count >= ev.capacity;
      const blockReason = getRegistrationBlockReason(ev, count);
      const isBlocked = Boolean(blockReason);
      const barClass = isFull ? 'full' : (count === 0 ? 'empty' : '');

      return (
        '<article class="card event-card">' +
          '<div class="event-card-top">' +
            '<span class="mono text-xs muted font-semibold">' + esc(ev.id) + '</span>' +
            formatEventStatusBadge(ev, count) +
          '</div>' +
          '<div><h3>' + esc(ev.title) + '</h3><p class="muted text-sm mb-0">' + esc(ev.summary) + '</p></div>' +
          '<div class="event-meta">' +
            '<div class="event-meta-row">' + ICONS.calendar + '<span>' + esc(ev.dateLabel) + '</span></div>' +
            '<div class="event-meta-row">' + ICONS.pin + '<span>' + esc(ev.location) + '</span></div>' +
            '<div class="event-meta-row">' + ICONS.users + '<span>' + esc(ev.organizer) + ' · ' + ev.sessions.length + ' phiên</span></div>' +
          '</div>' +
          '<div class="capacity-box">' +
            '<div class="capacity-label"><span>Đã đăng ký</span><span>' + count + ' / ' + ev.capacity + ' người</span></div>' +
            '<div class="progress-track"><div class="progress-fill ' + barClass + '" style="width:' + pct + '%;"></div></div>' +
            '<a href="#/su-kien/' + encodeURIComponent(ev.id) + '" class="btn ' + (isBlocked ? 'btn-secondary' : 'btn-primary') + ' btn-block mt-12">' +
              (blockReason ? ('Xem chi tiết (' + esc(blockReason.buttonLabel) + ')') : 'Xem chi tiết &amp; Đăng ký') +
            '</a>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    container.innerHTML =
      '<div class="page-header">' +
        '<div>' +
          '<h1>Sự kiện đang mở đăng ký</h1>' +
          '<p class="muted mb-0">Chọn sự kiện để xem phiên tham dự, đăng ký và nhận vé QR duy nhất.</p>' +
        '</div>' +
        '<div class="page-header-actions">' +
          '<a href="#/tra-cuu" class="btn btn-outline">' + ICONS.qr + '<span>Tra cứu vé</span></a>' +
        '</div>' +
      '</div>' +
      '<div class="events-grid">' + cardsHtml + '</div>';
  }

  // 2. Chi tiết sự kiện & Form đăng ký
  function renderEventDetail(container, eventId) {
    const event = getEventById(eventId);
    if (!event) {
      container.innerHTML = renderEmptyState(
        'Không tìm thấy sự kiện',
        'Đường dẫn sự kiện không tồn tại.',
        '<a href="#/su-kien" class="btn btn-primary">Quay lại danh sách sự kiện</a>'
      );
      return;
    }

    const regs = getEventRegistrations(event.id);
    const count = regs.length;
    const blockReason = getRegistrationBlockReason(event, count);
    const isFull = Boolean(blockReason);
    const draft = state.regFormDraft[event.id] || {
      fullName: '',
      email: '',
      phone: '',
      organization: '',
      sessionIds: event.sessions.length === 1 ? [event.sessions[0].id] : [],
    };
    state.regFormDraft[event.id] = draft;

    const fullAlert = blockReason
      ? '<div class="alert alert-error mb-16" role="alert">' + ICONS.alert +
          '<div class="alert-content"><div class="alert-title">' + esc(blockReason.title) + '</div>' +
          esc(blockReason.detail) + '</div>' +
        '</div>'
      : '';

    container.innerHTML =
      '<a href="#/su-kien" class="breadcrumb">' + ICONS.arrowLeft + '<span>Quay lại danh sách sự kiện</span></a>' +
      '<div class="detail-layout">' +
        '<section class="card">' +
          '<div class="event-card-top mb-12">' +
            '<span class="mono text-xs muted font-semibold">' + esc(event.id) + '</span>' +
            formatEventStatusBadge(event, count) +
          '</div>' +
          '<h1>' + esc(event.title) + '</h1>' +
          '<p class="muted">' + esc(event.summary) + '</p>' +
          '<div class="event-meta mt-16">' +
            '<div class="event-meta-row">' + ICONS.calendar + '<span><strong>Thời gian:</strong> ' + esc(event.dateLabel) + '</span></div>' +
            '<div class="event-meta-row">' + ICONS.pin + '<span><strong>Địa điểm:</strong> ' + esc(event.location) + '</span></div>' +
            '<div class="event-meta-row">' + ICONS.users + '<span><strong>Đơn vị tổ chức:</strong> ' + esc(event.organizer) + '</span></div>' +
          '</div>' +
          '<div class="capacity-box mt-16">' +
            '<div class="capacity-label"><span>Số lượng đã đăng ký</span><span>' + count + ' / ' + event.capacity + ' người</span></div>' +
            '<div class="progress-track"><div class="progress-fill ' + (isFull ? 'full' : (count === 0 ? 'empty' : '')) + '" style="width:' + Math.min(100, Math.round((count / event.capacity) * 100)) + '%;"></div></div>' +
          '</div>' +
        '</section>' +

        '<section class="card">' +
          '<h2>Đăng ký tham dự</h2>' +
          '<p class="muted text-sm mb-16">Không cần tài khoản. Chỉ cần nhập họ tên và email để nhận vé QR điện tử duy nhất.</p>' +
          fullAlert +
          '<div id="reg-duplicate-alert" hidden></div>' +
          '<form id="reg-form" novalidate>' +
            '<div class="form-field">' +
              '<span class="form-label">Chọn phiên tham dự <span class="required-mark">*</span></span>' +
              '<div class="session-list">' +
                event.sessions.map((s) => {
                  const checked = draft.sessionIds.includes(s.id);
                  return (
                    '<label class="session-option ' + (checked ? 'selected' : '') + ' ' + (isFull ? 'disabled' : '') + '">' +
                      '<input type="checkbox" name="sessions" value="' + esc(s.id) + '" ' + (checked ? 'checked' : '') + ' ' + (isFull ? 'disabled' : '') + ' />' +
                      '<div class="session-info">' +
                        '<div class="session-title">' + esc(s.title) + '</div>' +
                        '<div class="session-meta">' + esc(s.time) + ' · ' + esc(s.room) + (s.speaker ? ' · Diễn giả: ' + esc(s.speaker) : '') + '</div>' +
                      '</div>' +
                    '</label>'
                  );
                }).join('') +
              '</div>' +
              '<div class="field-error" id="err-sessions" hidden></div>' +
            '</div>' +

            '<div class="form-field">' +
              '<label class="form-label" for="reg-name">Họ và tên <span class="required-mark">*</span></label>' +
              '<input type="text" id="reg-name" class="input" placeholder="Ví dụ: Phạm Thị Lan" value="' + esc(draft.fullName) + '" ' + (isFull ? 'disabled' : '') + ' />' +
              '<div class="field-error" id="err-name" hidden></div>' +
            '</div>' +

            '<div class="form-field">' +
              '<label class="form-label" for="reg-email">Email <span class="required-mark">*</span></label>' +
              '<input type="email" id="reg-email" class="input" placeholder="Ví dụ: phamthilan@example.com" value="' + esc(draft.email) + '" ' + (isFull ? 'disabled' : '') + ' />' +
              '<div class="field-error" id="err-email" hidden></div>' +
            '</div>' +

            '<div class="form-field">' +
              '<label class="form-label" for="reg-phone">Số điện thoại <span class="muted text-xs">(không bắt buộc)</span></label>' +
              '<input type="tel" id="reg-phone" class="input" inputmode="numeric" maxlength="10" placeholder="Ví dụ: 0900555666" value="' + esc(draft.phone) + '" ' + (isFull ? 'disabled' : '') + ' />' +
              '<div class="field-hint">Nếu nhập: 10 chữ số, bắt đầu bằng 0.</div>' +
              '<div class="field-error" id="err-phone" hidden></div>' +
            '</div>' +

            '<div class="form-field">' +
              '<label class="form-label" for="reg-org">Đơn vị / Tổ chức</label>' +
              '<input type="text" id="reg-org" class="input" placeholder="Không bắt buộc" value="' + esc(draft.organization) + '" ' + (isFull ? 'disabled' : '') + ' />' +
            '</div>' +

            '<button type="submit" class="btn btn-primary btn-lg btn-block" ' + (isFull ? 'disabled' : '') + '>' +
              (blockReason ? esc(blockReason.buttonLabel) : 'Hoàn tất đăng ký') +
            '</button>' +
          '</form>' +
        '</section>' +
      '</div>';

    const nameEl = document.getElementById('reg-name');
    const emailEl = document.getElementById('reg-email');
    const phoneEl = document.getElementById('reg-phone');
    const orgEl = document.getElementById('reg-org');
    const dupBox = document.getElementById('reg-duplicate-alert');

    nameEl.addEventListener('input', () => { draft.fullName = nameEl.value; });
    emailEl.addEventListener('input', () => { draft.email = emailEl.value; });
    phoneEl.addEventListener('input', () => { draft.phone = phoneEl.value; });
    orgEl.addEventListener('input', () => { draft.organization = orgEl.value; });

    container.querySelectorAll('input[name="sessions"]').forEach((cb) => {
      cb.addEventListener('change', () => {
        draft.sessionIds = Array.from(container.querySelectorAll('input[name="sessions"]:checked')).map((el) => el.value);
        container.querySelectorAll('.session-option').forEach((label) => {
          label.classList.toggle('selected', label.querySelector('input').checked);
        });
      });
    });

    document.getElementById('reg-form').addEventListener('submit', (e) => {
      e.preventDefault();
      if (isFull) return;

      const setErr = (inputEl, errId, msg) => {
        const box = document.getElementById(errId);
        if (msg) {
          if (inputEl) inputEl.classList.add('is-error');
          box.textContent = msg;
          box.hidden = false;
          return false;
        }
        if (inputEl) inputEl.classList.remove('is-error');
        box.hidden = true;
        return true;
      };

      dupBox.hidden = true;
      const fullName = nameEl.value.trim();
      const email = emailEl.value.trim();
      const phone = phoneEl.value.trim();
      const organization = orgEl.value.trim();
      const sessionIds = Array.from(container.querySelectorAll('input[name="sessions"]:checked')).map((el) => el.value);

      const okSessions = setErr(null, 'err-sessions', sessionIds.length ? '' : 'Vui lòng chọn ít nhất 1 phiên tham dự.');
      const okName = setErr(nameEl, 'err-name', fullName ? '' : 'Vui lòng nhập họ và tên.');
      const okEmail = setErr(emailEl, 'err-email', !email ? 'Vui lòng nhập email.' : (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? '' : 'Email không đúng định dạng.'));
      const okPhone = setErr(phoneEl, 'err-phone', !phone ? '' : (/^0\d{9}$/.test(phone) ? '' : 'Số điện thoại phải gồm đúng 10 chữ số và bắt đầu bằng số 0.'));

      if (!okSessions || !okName || !okEmail || !okPhone) return;

      const dup = regs.find((r) => r.email.toLowerCase() === email.toLowerCase());
      if (dup) {
        emailEl.classList.add('is-error');
        dupBox.className = 'alert alert-warning mb-16';
        dupBox.innerHTML =
          ICONS.alert +
          '<div class="alert-content">' +
            '<div class="alert-title">Email này đã đăng ký sự kiện</div>' +
            '<p class="text-sm mb-8">Email <strong>' + esc(email) + '</strong> đã được cấp mã vé <code class="mono">' + esc(dup.ticketCode) + '</code>.</p>' +
            '<button type="button" class="btn btn-primary btn-sm" id="btn-view-old-ticket">Xem lại vé QR cũ</button>' +
          '</div>';
        dupBox.hidden = false;
        document.getElementById('btn-view-old-ticket').addEventListener('click', () => {
          navigate('#/ve/' + encodeURIComponent(dup.ticketCode));
        });
        return;
      }

      const newTicket = {
        ticketCode: generateNextTicketCode(event),
        eventId: event.id,
        sessionIds,
        fullName,
        email,
        phone,
        organization,
        status: 'VALID_PENDING',
        createdAt: new Date().toISOString(),
        checkedInAt: null,
      };
      state.registrations.unshift(newTicket);
      delete state.regFormDraft[event.id];
      Data.saveRegistrations(state.registrations);
      showToast('Đăng ký thành công. Mã vé: ' + newTicket.ticketCode, 'success');
      navigate('#/ve/' + encodeURIComponent(newTicket.ticketCode));
    });
  }

  // 3. Vé QR điện tử
  function renderTicketPage(container, ticketCode) {
    const reg = getRegistrationByCode(ticketCode);
    if (!reg) {
      container.innerHTML = renderEmptyState(
        'Không tìm thấy vé QR',
        'Không có vé nào khớp với mã "' + ticketCode + '".',
        '<div class="btn-row" style="justify-content:center;">' +
          '<a href="#/tra-cuu" class="btn btn-primary">Tra cứu vé</a>' +
          '<a href="#/su-kien" class="btn btn-secondary">Danh sách sự kiện</a>' +
        '</div>'
      );
      return;
    }

    container.innerHTML =
      '<div class="ticket-page-wrap">' +
        '<div class="no-print">' +
          '<a href="#/su-kien" class="breadcrumb">' + ICONS.arrowLeft + '<span>Quay lại danh sách sự kiện</span></a>' +
        '</div>' +
        buildTicketCardHtml(reg, getEventById(reg.eventId), { isModal: false }) +
      '</div>';

    bindTicketActions(container);
  }

  // 4. Tra cứu vé
  function renderLookup(container) {
    const q = state.lookupQuery.trim().toLowerCase();
    let resultsHtml = '';

    if (state.lookupSubmitted && q) {
      const matches = state.registrations.filter((r) => (
        r.email.toLowerCase() === q || r.ticketCode.toLowerCase() === q
      ));
      if (!matches.length) {
        resultsHtml = renderEmptyState(
          'Không tìm thấy vé phù hợp',
          'Không có đăng ký nào khớp với "' + state.lookupQuery.trim() + '".',
          '<a href="#/su-kien" class="btn btn-primary">Xem danh sách sự kiện</a>'
        );
      } else {
        resultsHtml =
          '<h3 class="mt-24 mb-12">Kết quả (' + matches.length + ' vé)</h3>' +
          '<div class="session-list">' +
            matches.map((reg) => {
              const ev = getEventById(reg.eventId);
              return (
                '<article class="card">' +
                  '<div class="event-card-top mb-8">' +
                    '<span class="mono font-bold">' + esc(reg.ticketCode) + '</span>' +
                    formatStatusBadge(reg.status) +
                  '</div>' +
                  '<h3 class="mb-0">' + esc(ev ? ev.title : reg.eventId) + '</h3>' +
                  '<p class="muted text-sm mt-8 mb-12">' + esc(reg.fullName) + ' · ' + esc(reg.email) + '<br />' + esc(ev ? ev.dateLabel : '') + '</p>' +
                  '<div class="btn-row">' +
                    '<button type="button" class="btn btn-primary" data-modal-ticket="' + esc(reg.ticketCode) + '">' + ICONS.qr + '<span>Xem vé QR</span></button>' +
                    '<a href="#/ve/' + encodeURIComponent(reg.ticketCode) + '" class="btn btn-outline">Trang vé đầy đủ</a>' +
                  '</div>' +
                '</article>'
              );
            }).join('') +
          '</div>';
      }
    }

    container.innerHTML =
      '<div class="lookup-wrap">' +
        '<div class="page-header"><div><h1>Tra cứu vé</h1><p class="muted mb-0">Nhập email hoặc mã vé để mở lại vé QR đã đăng ký.</p></div></div>' +
        '<section class="card">' +
          '<form id="lookup-form" novalidate>' +
            '<label class="form-label" for="lookup-input">Email hoặc mã vé</label>' +
            '<div class="lookup-form-row">' +
              '<input type="text" id="lookup-input" class="input" placeholder="Ví dụ: nguyenvana@example.com hoặc EP-EVT001-0001" value="' + esc(state.lookupQuery) + '" />' +
              '<button type="submit" class="btn btn-primary btn-lg">Tra cứu vé</button>' +
            '</div>' +
            '<div class="field-error" id="err-lookup" hidden></div>' +
          '</form>' +
        '</section>' +
        resultsHtml +
      '</div>';

    const input = document.getElementById('lookup-input');
    const err = document.getElementById('err-lookup');
    document.getElementById('lookup-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const val = input.value.trim();
      if (!val) {
        input.classList.add('is-error');
        err.textContent = 'Vui lòng nhập email hoặc mã vé.';
        err.hidden = false;
        return;
      }
      input.classList.remove('is-error');
      err.hidden = true;
      state.lookupQuery = val;
      state.lookupSubmitted = true;
      renderMain();
    });

    container.querySelectorAll('[data-modal-ticket]').forEach((btn) => {
      btn.addEventListener('click', () => openTicketModal(btn.getAttribute('data-modal-ticket')));
    });
  }

  // 5. Danh sách đăng ký (Ban tổ chức)
  function renderBtcRegistrations(container) {
    const f = state.btcFilters;
    const scopeEvents = f.eventId === 'ALL' ? Data.EVENTS : Data.EVENTS.filter((e) => e.id === f.eventId);
    const totalCapacity = scopeEvents.reduce((sum, e) => sum + e.capacity, 0);
    const scopeRegs = f.eventId === 'ALL' ? state.registrations : state.registrations.filter((r) => r.eventId === f.eventId);

    const totalReg = scopeRegs.length;
    const checkedInCount = scopeRegs.filter((r) => r.status === 'CHECKED_IN').length;
    const pendingCount = totalReg - checkedInCount;
    const remaining = Math.max(0, totalCapacity - totalReg);

    const q = f.query.trim().toLowerCase();
    const filtered = scopeRegs.filter((r) => {
      if (f.status !== 'ALL' && r.status !== f.status) return false;
      if (!q) return true;
      return r.fullName.toLowerCase().includes(q) || r.email.toLowerCase().includes(q) || r.ticketCode.toLowerCase().includes(q);
    });

    let listHtml = '';
    if (!filtered.length) {
      const selectedEv = f.eventId !== 'ALL' ? getEventById(f.eventId) : null;
      const isEmptyEvent = selectedEv && scopeRegs.length === 0;
      listHtml = renderEmptyState(
        isEmptyEvent ? 'Chưa có người đăng ký cho sự kiện này' : 'Không tìm thấy bản ghi phù hợp',
        isEmptyEvent ? 'Sự kiện hiện có 0/' + selectedEv.capacity + ' lượt đăng ký.' : 'Thử thay đổi từ khóa hoặc bộ lọc.',
        isEmptyEvent
          ? '<a href="#/su-kien/' + encodeURIComponent(selectedEv.id) + '" class="btn btn-primary">Mở trang đăng ký</a>'
          : '<button type="button" class="btn btn-secondary" id="btn-clear-filters">Xóa bộ lọc</button>'
      );
    } else {
      const rows = filtered.map((reg) => {
        const ev = getEventById(reg.eventId);
        return (
          '<tr>' +
            '<td data-label="Mã vé"><span class="mono font-bold">' + esc(reg.ticketCode) + '</span></td>' +
            '<td data-label="Người tham dự"><strong>' + esc(reg.fullName) + '</strong><div class="text-xs muted">' + esc(reg.email) + '</div></td>' +
            '<td data-label="Sự kiện"><div class="text-sm">' + esc(ev ? ev.title : reg.eventId) + '</div><div class="text-xs muted">' + reg.sessionIds.length + ' phiên' + (reg.phone ? ' · ' + esc(reg.phone) : '') + '</div></td>' +
            '<td data-label="Trạng thái">' + formatStatusBadge(reg.status) + '</td>' +
            '<td data-label="Thời gian ĐK"><span class="text-xs muted">' + formatDateTimeVi(reg.createdAt) + '</span></td>' +
            '<td data-label="Thao tác"><button type="button" class="btn btn-outline btn-sm" data-view-ticket="' + esc(reg.ticketCode) + '">Xem vé</button></td>' +
          '</tr>'
        );
      }).join('');

      listHtml =
        '<div class="table-card-view">' +
          '<table class="data-table">' +
            '<thead><tr><th>Mã vé</th><th>Người tham dự</th><th>Sự kiện</th><th>Trạng thái</th><th>Thời gian ĐK</th><th>Thao tác</th></tr></thead>' +
            '<tbody>' + rows + '</tbody>' +
          '</table>' +
        '</div>';
    }

    container.innerHTML =
      '<div class="page-header">' +
        '<div><h1>Danh sách đăng ký</h1><p class="muted mb-0">Theo dõi số chỗ còn lại, trạng thái vé và mở lại vé QR.</p></div>' +
        '<div class="page-header-actions">' +
          '<button type="button" class="btn btn-secondary" id="btn-reset-data">' + ICONS.refresh + '<span>Đặt lại dữ liệu</span></button>' +
        '</div>' +
      '</div>' +
      '<section class="stats-grid" aria-label="Thống kê đăng ký">' +
        '<div class="stat-card primary"><div class="stat-label">Tổng đăng ký</div><div class="stat-value">' + totalReg + '</div></div>' +
        '<div class="stat-card success"><div class="stat-label">Đã check-in</div><div class="stat-value">' + checkedInCount + '</div></div>' +
        '<div class="stat-card warning"><div class="stat-label">Chưa check-in</div><div class="stat-value">' + pendingCount + '</div></div>' +
        '<div class="stat-card"><div class="stat-label">Số chỗ còn lại</div><div class="stat-value">' + remaining + '</div></div>' +
      '</section>' +
      '<section class="card mb-16">' +
        '<div class="filter-bar">' +
          '<div>' +
            '<label class="form-label" for="filter-event">Sự kiện</label>' +
            '<select id="filter-event" class="select">' +
              '<option value="ALL"' + (f.eventId === 'ALL' ? ' selected' : '') + '>Tất cả sự kiện (' + state.registrations.length + ')</option>' +
              Data.EVENTS.map((ev) => {
                const c = getEventRegistrations(ev.id).length;
                return '<option value="' + esc(ev.id) + '"' + (f.eventId === ev.id ? ' selected' : '') + '>' + esc(ev.title) + ' (' + c + '/' + ev.capacity + ')</option>';
              }).join('') +
            '</select>' +
          '</div>' +
          '<div>' +
            '<label class="form-label" for="filter-status">Trạng thái</label>' +
            '<select id="filter-status" class="select">' +
              '<option value="ALL"' + (f.status === 'ALL' ? ' selected' : '') + '>Tất cả</option>' +
              '<option value="VALID_PENDING"' + (f.status === 'VALID_PENDING' ? ' selected' : '') + '>Chưa check-in</option>' +
              '<option value="CHECKED_IN"' + (f.status === 'CHECKED_IN' ? ' selected' : '') + '>Đã check-in</option>' +
            '</select>' +
          '</div>' +
          '<div>' +
            '<label class="form-label" for="filter-query">Tìm kiếm</label>' +
            '<input type="search" id="filter-query" class="input" placeholder="Tên, email hoặc mã vé..." value="' + esc(f.query) + '" />' +
          '</div>' +
        '</div>' +
      '</section>' +
      listHtml;

    document.getElementById('btn-reset-data').addEventListener('click', () => {
      state.registrations = Data.resetRegistrations();
      state.btcFilters = { eventId: 'ALL', status: 'ALL', query: '' };
      renderMain();
      showToast('Đã đặt lại dữ liệu ban đầu.', 'success');
    });

    document.getElementById('filter-event').addEventListener('change', (e) => {
      state.btcFilters.eventId = e.target.value;
      renderMain();
    });
    document.getElementById('filter-status').addEventListener('change', (e) => {
      state.btcFilters.status = e.target.value;
      renderMain();
    });
    document.getElementById('filter-query').addEventListener('input', (e) => {
      const pos = e.target.selectionStart;
      state.btcFilters.query = e.target.value;
      renderMain();
      const ref = document.getElementById('filter-query');
      if (ref) {
        ref.focus();
        try { ref.setSelectionRange(pos, pos); } catch (_) {}
      }
    });

    container.querySelectorAll('[data-view-ticket]').forEach((btn) => {
      btn.addEventListener('click', () => openTicketModal(btn.getAttribute('data-view-ticket')));
    });

    const clearBtn = document.getElementById('btn-clear-filters');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        state.btcFilters = { eventId: 'ALL', status: 'ALL', query: '' };
        renderMain();
      });
    }
  }

  function renderMain() {
    const main = document.getElementById('main-content');
    switch (state.route.name) {
      case 'events': renderEvents(main); break;
      case 'event-detail': renderEventDetail(main, state.route.param); break;
      case 'ticket': renderTicketPage(main, state.route.param); break;
      case 'lookup': renderLookup(main); break;
      case 'btc-registrations': renderBtcRegistrations(main); break;
      default: renderEvents(main);
    }
  }

  function parseHashAndRender() {
    state.route = parseHash();
    closeTicketModal();
    renderNav();
    renderMain();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeTicketModal();
      closeMobileDrawer();
    }
  });
  document.getElementById('mobile-menu-btn').addEventListener('click', openMobileDrawer);
  document.getElementById('mobile-drawer-close').addEventListener('click', closeMobileDrawer);
  document.getElementById('mobile-drawer-backdrop').addEventListener('click', closeMobileDrawer);
  document.getElementById('ticket-modal-close').addEventListener('click', closeTicketModal);
  document.getElementById('ticket-modal-backdrop').addEventListener('click', (e) => {
    if (e.target.id === 'ticket-modal-backdrop') closeTicketModal();
  });
  window.addEventListener('hashchange', parseHashAndRender);

  parseHashAndRender();
})();
