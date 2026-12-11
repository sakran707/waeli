// Certificate image (A4 landscape), shared by the certificate page and the admin panel.
// Needs App (common.js) and QRCode (qrcode.min.js).
(function () {
  // ---------- drawing (A4 landscape, ~200 dpi) ----------
  // Navy and gold, flat colours only (no gradients).
  const C = { bg: '#0f2342', bg2: '#132b50', gold: '#c9a24a', gold2: '#e6c87a', goldDark: '#9c7a2e', white: '#ffffff', soft: '#d5dde8', muted: '#9fb0c6' };
  const DISPLAY = '"Noto Kufi Arabic", "Readex Pro", sans-serif';
  const BODY = '"Readex Pro", "Noto Kufi Arabic", sans-serif';
  const CALLI = '"Aref Ruqaa", "Noto Kufi Arabic", serif';

  function loadImage(src) {
    return new Promise((res) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = src; });
  }

  function wrap(ctx, text, font, maxW) {
    ctx.font = font;
    const out = [];
    String(text || '').split('\n').forEach((para) => {
      const words = para.trim().split(/\s+/).filter(Boolean);
      let line = '';
      words.forEach((w) => {
        const t = line ? line + ' ' + w : w;
        if (ctx.measureText(t).width > maxW && line) { out.push(line); line = w; } else line = t;
      });
      if (line) out.push(line);
    });
    return out;
  }

  function qrCanvas(text, size) {
    if (typeof QRCode === 'undefined') return null;
    const box = document.createElement('div');
    new QRCode(box, { text: text, width: size, height: size, colorDark: '#0f2342', colorLight: '#ffffff', correctLevel: QRCode.CorrectLevel.M });
    return box.querySelector('canvas');
  }

  // Small gold diamond with lines on both sides (used under the title and the name).
  function rule(ctx, cx, y, half) {
    ctx.strokeStyle = C.gold; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - half, y); ctx.lineTo(cx - 22, y); ctx.moveTo(cx + 22, y); ctx.lineTo(cx + half, y); ctx.stroke();
    ctx.fillStyle = C.gold2; ctx.beginPath(); ctx.moveTo(cx, y - 12); ctx.lineTo(cx + 12, y); ctx.lineTo(cx, y + 12); ctx.lineTo(cx - 12, y); ctx.closePath(); ctx.fill();
  }

  // Corner ornament: nested gold brackets, a quarter circle and a diamond.
  function corner(ctx, x, y, sx, sy) {
    ctx.save(); ctx.translate(x, y); ctx.scale(sx, sy);
    ctx.strokeStyle = C.gold; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(0, 190); ctx.lineTo(0, 0); ctx.lineTo(190, 0); ctx.stroke();
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(22, 140); ctx.lineTo(22, 22); ctx.lineTo(140, 22); ctx.stroke();
    ctx.beginPath(); ctx.arc(22, 22, 70, 0, Math.PI / 2); ctx.stroke();
    ctx.fillStyle = C.gold2;
    ctx.beginPath(); ctx.moveTo(48, 36); ctx.lineTo(60, 48); ctx.lineTo(48, 60); ctx.lineTo(36, 48); ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  // Gold medal with two ribbons (flat colours).
  function seal(ctx, cx, cy, r) {
    ctx.fillStyle = C.goldDark;
    [[-1, 1], [1, 1]].forEach(([dx]) => {
      ctx.beginPath(); ctx.moveTo(cx + dx * r * 0.25, cy + r * 0.5); ctx.lineTo(cx + dx * r * 0.75, cy + r * 1.55);
      ctx.lineTo(cx + dx * r * 0.5, cy + r * 1.38); ctx.lineTo(cx + dx * r * 0.3, cy + r * 1.62); ctx.lineTo(cx + dx * r * -0.05, cy + r * 0.6); ctx.closePath(); ctx.fill();
    });
    ctx.fillStyle = C.gold; ctx.beginPath();
    for (let i = 0; i < 48; i++) { const a = i * Math.PI / 24, rr = i % 2 ? r : r * 0.92; ctx.lineTo(cx + rr * Math.cos(a), cy + rr * Math.sin(a)); }
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = C.gold2; ctx.beginPath(); ctx.arc(cx, cy, r * 0.76, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = C.goldDark; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy, r * 0.64, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = C.goldDark; ctx.beginPath();
    for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.2 : r * 0.46; ctx.lineTo(cx + rr * Math.cos(a), cy + rr * Math.sin(a)); }
    ctx.closePath(); ctx.fill();
  }

  async function draw(data) {
    try {
      await Promise.all(['700 140px "Aref Ruqaa"', '700 104px "Noto Kufi Arabic"', '600 40px "Noto Kufi Arabic"', '400 42px "Readex Pro"', '500 34px "Readex Pro"']
        .map((f) => document.fonts.load(f)));
    } catch (e) { /* fallback fonts */ }
    const W = 2339, H = 1654, cx = W / 2, maxW = 1980;
    const cv = document.createElement('canvas');
    cv.width = W; cv.height = H;
    const ctx = cv.getContext('2d');
    ctx.direction = 'rtl'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';

    // Ground, inner panel, frames, corners
    ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = C.bg2; ctx.fillRect(70, 70, W - 140, H - 140);
    ctx.strokeStyle = C.gold; ctx.lineWidth = 6; ctx.strokeRect(70, 70, W - 140, H - 140);
    ctx.lineWidth = 2; ctx.strokeRect(96, 96, W - 192, H - 192);
    corner(ctx, 120, 120, 1, 1); corner(ctx, W - 120, 120, -1, 1); corner(ctx, 120, H - 120, 1, -1); corner(ctx, W - 120, H - 120, -1, -1);

    // Logo: faint watermark in the middle, and a medallion at the top
    const logo = await loadImage(App.safeUrl(App.settings.logo_url) || 'assets/logo.jpg');
    if (logo) {
      ctx.save(); ctx.globalAlpha = 0.05;
      const wh = 900, ww = wh * logo.width / logo.height; ctx.drawImage(logo, cx - ww / 2, H / 2 - wh / 2 + 60, ww, wh);
      ctx.restore();
      const r = 118, ly = 225;
      ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(cx, ly, r, 0, Math.PI * 2); ctx.fill();
      ctx.save(); ctx.beginPath(); ctx.arc(cx, ly, r - 8, 0, Math.PI * 2); ctx.clip();
      const lh = (r - 12) * 2, lw = lh * logo.width / logo.height; ctx.drawImage(logo, cx - lw / 2, ly - lh / 2, lw, lh); ctx.restore();
      ctx.strokeStyle = C.gold; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(cx, ly, r + 6, 0, Math.PI * 2); ctx.stroke();
    }

    const text = (str, font, color, y) => { ctx.font = font; ctx.fillStyle = color; ctx.fillText(str, cx, y); };
    text(data.cert.title, '700 150px ' + CALLI, C.gold2, 440);
    rule(ctx, cx, 562, 330);
    text(data.cert.intro, '400 46px ' + BODY, C.white, 632);
    text(data.name, '700 108px ' + DISPLAY, C.gold2, 746);
    rule(ctx, cx, 826, 430);

    // Middle text block. Laid out at full size first; if it would reach the
    // signature row (long titles), it is redrawn slightly smaller.
    const LIMIT = H - 250 - 175;
    const lines = (k) => {
      const out = []; let y = 896;
      const add = (str, size, weight, family, color, lh) => { out.push({ str, font: weight + ' ' + Math.round(size * k) + 'px ' + family, color, y }); y += Math.round(lh * k); };
      String(data.cert.body || '').split('\n').forEach((para) => {
        const quoted = /^\s*[«《]/.test(para);
        const size = quoted ? 56 : 44, font = (quoted ? '700 ' : '400 ') + Math.round(size * k) + 'px ' + (quoted ? DISPLAY : BODY);
        wrap(ctx, para, font, maxW).forEach((ln) => add(ln, size, quoted ? 700 : 400, quoted ? DISPLAY : BODY, quoted ? C.gold2 : C.white, quoted ? 78 : 64));
      });
      const occ = String(data.cert.occasion || '').split('\n').map((l) => l.trim()).filter(Boolean).join(' ');
      if (occ) { y += 12 * k; wrap(ctx, occ, '400 ' + Math.round(38 * k) + 'px ' + BODY, maxW).forEach((ln) => add(ln, 38, 400, BODY, C.soft, 56)); }
      const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(data.cert.startsAt || '');
      const parts = App.eventParts(data.cert.startsAt);
      const place = String(data.cert.where || '').split('\n').map((l) => l.trim()).filter(Boolean).join(' ');
      if (m && parts) {
        y += 10 * k;
        const held = 'والتي عُقدت يوم ' + parts.day + ' الموافق ' + Number(m[3]) + ' / ' + Number(m[2]) + ' / ' + m[1] + (place ? ' ' + place : '');
        wrap(ctx, held, '400 ' + Math.round(40 * k) + 'px ' + BODY, maxW).forEach((ln) => add(ln, 40, 400, BODY, C.white, 58));
      }
      if (data.cert.closing) { y += 14 * k; wrap(ctx, data.cert.closing, '400 ' + Math.round(38 * k) + 'px ' + BODY, maxW).forEach((ln) => add(ln, 38, 400, BODY, C.soft, 56)); }
      return { out, bottom: out.length ? out[out.length - 1].y : y };
    };
    let block = lines(1);
    for (const k of [0.94, 0.88, 0.82, 0.76]) { if (block.bottom <= LIMIT) break; block = lines(k); }
    // Centre the block in the space between the name and the signature row.
    const shift = Math.max(0, Math.floor((LIMIT - block.bottom) / 2));
    block.out.forEach((l) => text(l.str, l.font, l.color, l.y + shift));

    // Bottom row: signature (left), medal (centre), verification QR (right)
    const base = H - 250;
    const sx = 560;
    ctx.strokeStyle = C.gold; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(sx - 250, base); ctx.lineTo(sx + 250, base); ctx.stroke();
    if (data.cert.signerName) { ctx.font = '600 42px ' + DISPLAY; ctx.fillStyle = C.gold2; ctx.fillText(data.cert.signerName, sx, base + 55); }
    ctx.font = '500 32px ' + BODY; ctx.fillStyle = C.white; ctx.fillText(data.cert.signerTitle, sx, base + (data.cert.signerName ? 108 : 55));

    seal(ctx, cx, base - 10, 92);

    const kx = W - 560, qs = 200, qTop = base - 150;
    const verifyUrl = new URL('verify?t=' + encodeURIComponent(data.verify || ''), new URL('./', location.href)).href;
    const q = qrCanvas(verifyUrl, 480);
    ctx.fillStyle = '#ffffff'; ctx.fillRect(kx - qs / 2 - 12, qTop - 12, qs + 24, qs + 24);
    ctx.strokeStyle = C.gold; ctx.lineWidth = 4; ctx.strokeRect(kx - qs / 2 - 12, qTop - 12, qs + 24, qs + 24);
    if (q) { ctx.imageSmoothingEnabled = false; ctx.drawImage(q, kx - qs / 2, qTop, qs, qs); }
    ctx.font = '500 26px ' + BODY; ctx.fillStyle = C.muted; ctx.fillText(App.t('scanToVerify'), kx, qTop + qs + 44);
    ctx.direction = 'ltr'; ctx.fillStyle = C.gold2; ctx.font = '700 30px ui-monospace, Menlo, Consolas, monospace';
    ctx.fillText(data.code, kx, qTop + qs + 86);
    ctx.direction = 'rtl';
    return cv;
  }

  window.CertDraw = { draw: draw };
})();
