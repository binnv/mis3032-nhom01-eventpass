/* Bộ sinh mã QR chuẩn ISO/IEC 18004 (Byte mode, ECC Level M, Version 1–4)
   Chạy hoàn toàn client-side, xuất SVG nội tuyến, không cần ảnh hay API ngoài. */

(function (global) {
  'use strict';

  // Bảng GF(256) với đa thức nguyên thủy 0x11d (285)
  const EXP = new Array(512);
  const LOG = new Array(256).fill(0);
  let val = 1;
  for (let i = 0; i < 255; i++) {
    EXP[i] = val;
    LOG[val] = i;
    val <<= 1;
    if (val & 0x100) val ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];

  function gfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return EXP[LOG[a] + LOG[b]];
  }

  function rsGeneratorPoly(degree) {
    let poly = [1];
    for (let i = 0; i < degree; i++) {
      const next = new Array(poly.length + 1).fill(0);
      const factor = EXP[i];
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], factor);
      }
      poly = next;
    }
    return poly;
  }

  function rsEncode(data, eccLen) {
    const gen = rsGeneratorPoly(eccLen);
    const res = new Array(eccLen).fill(0);
    for (let i = 0; i < data.length; i++) {
      const coef = data[i] ^ res[0];
      res.shift();
      res.push(0);
      if (coef !== 0) {
        for (let j = 0; j < eccLen; j++) {
          res[j] ^= gfMul(gen[j + 1], coef);
        }
      }
    }
    return res;
  }

  // Thông số phiên bản 1–4 mức sửa lỗi M (ISO/IEC 18004)
  const VERSIONS_M = [
    null,
    { version: 1, size: 21, totalData: 16, eccPerBlock: 10, blocks: [16], align: [] },
    { version: 2, size: 25, totalData: 28, eccPerBlock: 16, blocks: [28], align: [6, 18] },
    { version: 3, size: 29, totalData: 44, eccPerBlock: 26, blocks: [44], align: [6, 22] },
    { version: 4, size: 33, totalData: 64, eccPerBlock: 18, blocks: [32, 32], align: [6, 26] },
  ];

  function toUtf8Bytes(text) {
    const s = String(text || '');
    if (typeof TextEncoder !== 'undefined') {
      return Array.from(new TextEncoder().encode(s));
    }
    const out = [];
    for (let i = 0; i < s.length; i++) {
      const c = s.charCodeAt(i);
      if (c < 0x80) out.push(c);
      else if (c < 0x800) out.push(0xc0 | (c >> 6), 0x80 | (c & 0x3f));
      else out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
    }
    return out;
  }

  function pickVersion(byteLen) {
    for (let v = 1; v <= 4; v++) {
      // 4-bit mode + 8-bit count = 12 bits; ceil((12 + byteLen*8)/8) <= totalData
      if (byteLen + 2 <= VERSIONS_M[v].totalData) return VERSIONS_M[v];
    }
    return null;
  }

  function buildDataCodewords(bytes, spec) {
    const bits = [];
    const pushBits = (num, len) => {
      for (let i = len - 1; i >= 0; i--) bits.push((num >> i) & 1);
    };
    pushBits(0b0100, 4); // Byte mode
    pushBits(bytes.length, 8); // Char count (V1–V9)
    for (const b of bytes) pushBits(b, 8);

    const maxBits = spec.totalData * 8;
    const termLen = Math.min(4, maxBits - bits.length);
    pushBits(0, termLen);
    while (bits.length % 8 !== 0) bits.push(0);

    const codewords = [];
    for (let i = 0; i < bits.length; i += 8) {
      let cw = 0;
      for (let j = 0; j < 8; j++) cw = (cw << 1) | bits[i + j];
      codewords.push(cw);
    }

    let padIdx = 0;
    const pads = [0xec, 0x11];
    while (codewords.length < spec.totalData) {
      codewords.push(pads[padIdx % 2]);
      padIdx++;
    }
    return codewords;
  }

  function interleaveCodewords(dataCodewords, spec) {
    const dataBlocks = [];
    const eccBlocks = [];
    let offset = 0;
    for (const len of spec.blocks) {
      const blk = dataCodewords.slice(offset, offset + len);
      offset += len;
      dataBlocks.push(blk);
      eccBlocks.push(rsEncode(blk, spec.eccPerBlock));
    }

    const result = [];
    const maxDataLen = Math.max(...spec.blocks);
    for (let i = 0; i < maxDataLen; i++) {
      for (const blk of dataBlocks) {
        if (i < blk.length) result.push(blk[i]);
      }
    }
    for (let i = 0; i < spec.eccPerBlock; i++) {
      for (const blk of eccBlocks) {
        result.push(blk[i]);
      }
    }
    return result;
  }

  function createEmptyGrid(size) {
    const modules = Array.from({ length: size }, () => new Array(size).fill(false));
    const reserved = Array.from({ length: size }, () => new Array(size).fill(false));
    return { modules, reserved, size };
  }

  function setModule(grid, r, c, dark, isReserved) {
    if (r < 0 || c < 0 || r >= grid.size || c >= grid.size) return;
    grid.modules[r][c] = Boolean(dark);
    if (isReserved) grid.reserved[r][c] = true;
  }

  function drawFinder(grid, top, left) {
    for (let dr = -1; dr <= 7; dr++) {
      for (let dc = -1; dc <= 7; dc++) {
        const r = top + dr;
        const c = left + dc;
        if (r < 0 || c < 0 || r >= grid.size || c >= grid.size) continue;
        const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
        const onBorder = dr === 0 || dr === 6 || dc === 0 || dc === 6;
        const inCenter = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
        setModule(grid, r, c, inOuter && (onBorder || inCenter), true);
      }
    }
  }

  function drawAlignment(grid, cr, cc) {
    for (let dr = -2; dr <= 2; dr++) {
      for (let dc = -2; dc <= 2; dc++) {
        const dist = Math.max(Math.abs(dr), Math.abs(dc));
        setModule(grid, cr + dr, cc + dc, dist !== 1, true);
      }
    }
  }

  function setupFunctionPatterns(grid, spec) {
    const n = grid.size;
    drawFinder(grid, 0, 0);
    drawFinder(grid, 0, n - 7);
    drawFinder(grid, n - 7, 0);

    // Timing patterns
    for (let i = 8; i < n - 8; i++) {
      setModule(grid, 6, i, i % 2 === 0, true);
      setModule(grid, i, 6, i % 2 === 0, true);
    }

    // Alignment patterns
    if (spec.align.length >= 2) {
      for (const r of spec.align) {
        for (const c of spec.align) {
          if (grid.reserved[r][c]) continue;
          drawAlignment(grid, r, c);
        }
      }
    }

    // Dark module
    setModule(grid, 4 * spec.version + 9, 8, true, true);

    // Reserve format info cells
    for (let i = 0; i < 9; i++) {
      if (i !== 6) {
        grid.reserved[8][i] = true;
        grid.reserved[i][8] = true;
      }
    }
    for (let i = 0; i < 8; i++) {
      grid.reserved[8][n - 1 - i] = true;
      if (i < 7) grid.reserved[n - 1 - i][8] = true;
    }
  }

  function formatBitsForMask(mask) {
    // ECC Level M = 00
    const data = (0b00 << 3) | mask;
    let rem = data << 10;
    const poly = 0x537;
    for (let i = 14; i >= 10; i--) {
      if ((rem >> i) & 1) rem ^= poly << (i - 10);
    }
    return ((data << 10) | rem) ^ 0x5412;
  }

  function drawFormatInfo(grid, mask) {
    const n = grid.size;
    const bits = formatBitsForMask(mask);
    const bitAt = (i) => ((bits >> i) & 1) === 1;

    // Bản sao 1 (quanh finder trên-trái)
    for (let i = 0; i <= 5; i++) setModule(grid, 8, i, bitAt(14 - i), true);
    setModule(grid, 8, 7, bitAt(8), true);
    setModule(grid, 8, 8, bitAt(7), true);
    setModule(grid, 7, 8, bitAt(6), true);
    for (let i = 0; i <= 5; i++) setModule(grid, 5 - i, 8, bitAt(5 - i), true);

    // Bản sao 2 (dưới-trái & trên-phải)
    for (let i = 0; i <= 6; i++) setModule(grid, n - 1 - i, 8, bitAt(14 - i), true);
    for (let i = 0; i <= 7; i++) setModule(grid, 8, n - 8 + i, bitAt(7 - i), true);
  }

  function placeData(grid, codewords) {
    const n = grid.size;
    const bits = [];
    for (const cw of codewords) {
      for (let i = 7; i >= 0; i--) bits.push((cw >> i) & 1);
    }

    let bitIdx = 0;
    let upward = true;
    for (let col = n - 1; col >= 1; col -= 2) {
      if (col === 6) col--;
      for (let step = 0; step < n; step++) {
        const row = upward ? n - 1 - step : step;
        for (let dc = 0; dc < 2; dc++) {
          const c = col - dc;
          if (grid.reserved[row][c]) continue;
          const dark = bitIdx < bits.length ? bits[bitIdx] === 1 : false;
          grid.modules[row][c] = dark;
          bitIdx++;
        }
      }
      upward = !upward;
    }
  }

  function maskCondition(mask, r, c) {
    switch (mask) {
      case 0: return (r + c) % 2 === 0;
      case 1: return r % 2 === 0;
      case 2: return c % 3 === 0;
      case 3: return (r + c) % 3 === 0;
      case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
      case 5: return ((r * c) % 2) + ((r * c) % 3) === 0;
      case 6: return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
      case 7: return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
      default: return false;
    }
  }

  function applyMask(grid, mask) {
    const n = grid.size;
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (!grid.reserved[r][c] && maskCondition(mask, r, c)) {
          grid.modules[r][c] = !grid.modules[r][c];
        }
      }
    }
  }

  function penaltyScore(modules) {
    const n = modules.length;
    let score = 0;

    // Rule 1: runs in rows & cols
    for (let r = 0; r < n; r++) {
      let run = 1;
      for (let c = 1; c < n; c++) {
        if (modules[r][c] === modules[r][c - 1]) run++;
        else {
          if (run >= 5) score += 3 + (run - 5);
          run = 1;
        }
      }
      if (run >= 5) score += 3 + (run - 5);
    }
    for (let c = 0; c < n; c++) {
      let run = 1;
      for (let r = 1; r < n; r++) {
        if (modules[r][c] === modules[r - 1][c]) run++;
        else {
          if (run >= 5) score += 3 + (run - 5);
          run = 1;
        }
      }
      if (run >= 5) score += 3 + (run - 5);
    }

    // Rule 2: 2x2 blocks
    for (let r = 0; r < n - 1; r++) {
      for (let c = 0; c < n - 1; c++) {
        const v = modules[r][c];
        if (modules[r][c + 1] === v && modules[r + 1][c] === v && modules[r + 1][c + 1] === v) {
          score += 3;
        }
      }
    }

    // Rule 4: dark ratio
    let dark = 0;
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) if (modules[r][c]) dark++;
    }
    const percent = (dark * 100) / (n * n);
    score += Math.floor(Math.abs(percent - 50) / 5) * 10;
    return score;
  }

  function generateMatrix(text) {
    let bytes = toUtf8Bytes(text);
    let spec = pickVersion(bytes.length);
    if (!spec) {
      bytes = bytes.slice(0, 62);
      spec = VERSIONS_M[4];
    }

    const dataCw = buildDataCodewords(bytes, spec);
    const allCw = interleaveCodewords(dataCw, spec);

    let bestModules = null;
    let bestScore = Infinity;

    for (let mask = 0; mask < 8; mask++) {
      const grid = createEmptyGrid(spec.size);
      setupFunctionPatterns(grid, spec);
      placeData(grid, allCw);
      applyMask(grid, mask);
      drawFormatInfo(grid, mask);
      const score = penaltyScore(grid.modules);
      if (score < bestScore) {
        bestScore = score;
        bestModules = grid.modules;
      }
    }

    return bestModules;
  }

  function escapeAttr(str) {
    return String(str || '').replace(/[&<>"']/g, (ch) => (
      { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]
    ));
  }

  function renderQrSvg(text, options) {
    const opts = options || {};
    const quiet = typeof opts.margin === 'number' ? opts.margin : 2;
    const fg = opts.color || '#0F172A';
    const bg = opts.bg || '#FFFFFF';
    const label = opts.label || ('Mã QR cho ' + text);
    const matrix = generateMatrix(text);
    const size = matrix.length;
    const total = size + quiet * 2;

    const rects = [];
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (matrix[r][c]) {
          rects.push('M' + (c + quiet) + ',' + (r + quiet) + 'h1v1h-1z');
        }
      }
    }

    return (
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + total + ' ' + total + '" ' +
      'role="img" aria-label="' + escapeAttr(label) + '" shape-rendering="crispEdges">' +
      '<rect width="' + total + '" height="' + total + '" fill="' + bg + '"/>' +
      '<path d="' + rects.join('') + '" fill="' + fg + '"/>' +
      '</svg>'
    );
  }

  global.EventPassQR = {
    generateMatrix,
    renderQrSvg,
  };
})(window);
