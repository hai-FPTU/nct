/* =========================================================
   HOẠT ĐỘNG CHUYÊN ĐỀ ĐẠO ĐỨC AI – THPT NGUYỄN CHÍ THANH
   quytrinh4  – Quy trình 4 bước học cùng AI (CĐ5)
   chatluong  – Năm tiêu chí chất lượng dữ liệu (CĐ6)
   nhanbiet   – Dấu hiệu nhận biết nội dung AI tạo sinh (CĐ4)
   chonchongcu– Chọn công cụ theo nhiệm vụ học tập (CĐ5)
   ghephinh, latthe, xepcau – Ôn tập
   ========================================================= */
(function(){
const A = window.APP, D = A.D, st = A.st, $ = A.$, esc = A.esc, I = window.ICON;
const G = window.GAMES;

function done(k, xp, why){ if (!st.prac[k]) { st.prac[k] = true; A.save(); A.addXP(xp, why); } A.SND.win(); A.confetti(); }
function saveTxt(name, text){ return A.saveFile(name, new Blob(['﻿' + text], { type: 'text/plain;charset=utf-8' })).then(ok => ok && A.toast('Đã tải tệp ' + name)); }
const stamp = () => { const d = new Date(); return d.toLocaleDateString('vi-VN') + ' ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };
const footer = () => '\n\n(' + D.site.name + ' – ' + D.site.year + ' · ' + stamp() + ')';
const top = el => window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - 90, behavior: 'smooth' });
const steps = (list, ph) => '<ol class="nt-steps">' + list.map((t, k) => '<li class="' + (ph === k + 1 ? 'on' : ph > k + 1 ? 'fin' : '') + '"><span>' + (k + 1) + '</span>' + t + '</li>').join('') + '</ol>';

G.tinkiem = el => G._bins(el, D.tinKiem, 'tinkiem', 'Phân biệt Tin – Không tin – Cần kiểm chứng');
G.hotro = el => G._bins(el, D.hoTro, 'hotro', 'Phân biệt AI hỗ trợ học và AI làm thay');
G.ungpho = el => G._bins(el, D.ungPho, 'ungpho', 'Biết ứng phó với nội dung deepfake');
G.banquyen = el => G._bins(el, D.banQuyen, 'banquyen', 'Tôn trọng bản quyền khi dùng AI');
G.quytac5 = el => G._bins(el, D.quyTac5, 'quytac5', 'Thực hiện bộ quy tắc 5 KHÔNG – 5 PHẢI');
/* ---------- KIỂM CHỨNG TRÍCH DẪN (tình huống 2) ---------- */
G.trichdan = function(el){
  const X = D.citations, IT = X.items;
  let open = new Set(), ans = IT.map(() => null), bad = IT.map(() => new Set());
  function render(){
    const txt = esc(X.text).replace(/\[(\d)\]/g, (m, n) => '<sup class="cit' + (ans[n - 1] != null ? ' c' + IT[n - 1].a : '') + '">[' + n + ']</sup>');
    let h = '<div class="td"><div class="vd-proj">' + I('message') + '<div>' + esc(X.q) + '</div></div><div class="card kt-bot td-ans">' + I('bot') + '<span>' + txt + '</span></div>' +
      '<p class="muted">Với mỗi trích dẫn: bấm <b>Mở nguồn</b> để xem kết quả tra cứu, rồi chấm <b>Đúng</b>, <b>Có nguồn nhưng sai nội dung</b> hoặc <b>Không tìm thấy nguồn</b>.</p><div class="tbl-wrap"><table class="tbl cit-t"><thead><tr><th>#</th><th>Kết quả tra cứu</th><th>Kết luận</th></tr></thead><tbody>' +
      IT.map((c, i) => '<tr><td><b>[' + c.n + ']</b></td><td>' + (open.has(i) ? esc(c.src) : '<button class="btn small ghost" data-open="' + i + '">' + I('search') + ' Mở nguồn</button>') + '</td><td>' +
        (ans[i] != null ? '<span class="cit-v c' + c.a + '">' + esc(X.L[c.a]) + '</span><div class="small muted">' + esc(c.e) + '</div>' :
        open.has(i) ? '<div class="cit-b">' + X.L.map((l, k) => '<button class="se-b' + (bad[i].has(k) ? ' bad' : '') + '" data-i="' + i + '" data-k="' + k + '"' + (bad[i].has(k) ? ' disabled' : '') + '>' + l + '</button>').join('') + '</div>' : '<span class="muted small">Mở nguồn trước</span>') + '</td></tr>').join('') + '</tbody></table></div>';
    if (ans.every(x => x != null)) {
      const n = k => IT.filter(c => c.a === k).length;
      h += '<div class="fb ok" style="margin-top:12px">' + I('award') + '<div><b>Bảng kiểm chứng: ' + n(0) + ' đúng · ' + n(1) + ' sai nội dung · ' + n(2) + ' không tìm thấy.</b> Chỉ giữ trích dẫn đúng; bỏ hoặc thay bằng nguồn em tự tìm. Trích dẫn “có nguồn nhưng sai nội dung” nguy hiểm nhất vì trông rất đáng tin.</div></div>' +
        '<div class="row" style="margin-top:12px"><button class="btn" id="tdSave">' + I('download') + ' Tải bảng kiểm chứng (.txt)</button><button class="btn ghost" id="tdAgain">' + I('refresh') + ' Làm lại</button></div>';
    }
    el.innerHTML = h + '</div>';
  }
  const text = () => ['BẢNG KIỂM CHỨNG TRÍCH DẪN', X.q, '', ...IT.map(c => '[' + c.n + '] ' + X.L[c.a] + '\n    Tra cứu: ' + c.src + '\n    Xử lí: ' + (c.a === 0 ? 'giữ lại, ghi nguồn' : 'bỏ, không dùng')), '', 'Công cụ AI đã dùng: …… · Ngày kiểm chứng: ' + stamp()].join('\n') + footer();
  el.addEventListener('click', e => {
    const o = e.target.closest('[data-open]'); if (o) { open.add(+o.dataset.open); A.SND.tap(); render(); return; }
    const b = e.target.closest('[data-i]');
    if (b) { const i = +b.dataset.i, k = +b.dataset.k; if (k === IT[i].a) { ans[i] = k; A.SND.ok(); if (ans.every(x => x != null)) { render(); done('trichdan', 50, 'Kiểm chứng đủ 6 trích dẫn'); return; } } else { bad[i].add(k); A.SND.no(); A.toast('Đọc kĩ kết quả tra cứu: nguồn có tồn tại không, nội dung có khớp không?'); } render(); return; }
    if (e.target.closest('#tdSave')) return saveTxt('bang-kiem-chung-trich-dan.txt', text());
    if (e.target.closest('#tdAgain')) { open = new Set(); ans = IT.map(() => null); bad = IT.map(() => new Set()); render(); top(el); }
  });
  render();
};


G.quytrinh4 = el => G._bins(el, D.quyTrinh4Bins, 'quytrinh4', 'Áp dụng quy trình 4 bước học cùng AI');
G.chatluong = el => G._bins(el, D.qualityBins, 'chatluong', 'Nhận ra 5 tiêu chí chất lượng dữ liệu');
G.nhanbiet = el => G._bins(el, D.signBins, 'nhanbiet', 'Nhận biết dấu hiệu nội dung AI tạo sinh');
G.chonchongcu = el => G.noicap(el, { pairs: D.toolPairs, key: 'chonchongcu', why: 'Chọn công cụ AI theo nhiệm vụ học tập', lead: 'Chạm một nhiệm vụ học tập ở cột trái, rồi chạm công cụ phù hợp ở cột phải.', unit: 'cặp', doneMsg: 'Chọn công cụ theo nhiệm vụ, và chỉ dùng công cụ nhà trường cho phép.' });

/* ---------- GHÉP HÌNH SƠ ĐỒ (đổi chỗ mảnh ghép) ---------- */
G.ghephinh = function(el){
  const J = D.jigsaw;
  let lv = 0, order, sel = null, moves = 0, peek = false, solved = false, total = 0;
  function load(){ const n = J[lv].n, N = n * n; do { order = A.shuffle([...Array(N).keys()]); } while (order.every((v, i) => v === i)); sel = null; moves = 0; peek = false; solved = false; render(); }
  function tile(k, pos){ const L = J[lv], n = L.n, sz = 600 / n, r = Math.floor(k / n), c = k % n; return '<button class="jg-t' + (k === pos ? ' ok' : '') + (sel === pos ? ' sel' : '') + '" data-p="' + pos + '"' + (solved ? ' disabled' : '') + '><svg viewBox="' + (c * sz) + ' ' + (r * sz) + ' ' + sz + ' ' + sz + '" preserveAspectRatio="xMidYMid slice">' + L.svg + '</svg></button>'; }
  function render(){
    const L = J[lv], n = L.n, right = order.filter((v, i) => v === i).length;
    el.innerHTML = '<div class="jg"><div class="gtop"><span class="pill">' + I('puzzle') + ' Hình ' + (lv + 1) + '/' + J.length + ': ' + esc(L.t) + '</span><span class="pill">' + right + '/' + n * n + ' mảnh đúng chỗ</span><span class="pill">' + moves + ' lần đổi</span></div>' +
      '<p class="muted">Chạm một mảnh rồi chạm mảnh khác để đổi chỗ. Mảnh đúng chỗ có viền xanh.</p>' +
      '<div class="jg-wrap"><div class="jg-board" style="grid-template-columns:repeat(' + n + ',1fr)">' + order.map((k, pos) => tile(k, pos)).join('') + '</div>' +
      '<div class="jg-side">' + (peek ? '<div class="jg-peek"><svg viewBox="0 0 600 600">' + L.svg + '</svg></div>' : '<button class="btn ghost small" id="jgPeek">' + I('eye') + ' Xem hình mẫu</button>') +
      (solved ? '<div class="fb ok" style="margin-top:12px">' + I('check') + '<div><b>Ghép xong sau ' + moves + ' lần đổi!</b> ' + esc(L.e) + '</div></div><div class="row" style="margin-top:12px">' + (lv < J.length - 1 ? '<button class="btn orange" id="jgNext">Hình tiếp theo ' + I('right') + '</button>' : '<button class="btn" id="jgAgain">' + I('refresh') + ' Chơi lại</button>') + '</div>' : '') + '</div></div></div>';
  }
  el.addEventListener('click', e => {
    const t = e.target.closest('[data-p]');
    if (t && !solved) { const p = +t.dataset.p; if (sel == null) { sel = p; A.SND.tap(); } else if (sel === p) sel = null; else { [order[sel], order[p]] = [order[p], order[sel]]; sel = null; moves++; A.SND.flip ? A.SND.flip() : A.SND.tap(); if (order.every((v, i) => v === i)) { solved = true; total++; if (lv === J.length - 1) done('ghephinh', 50, 'Ghép đủ 3 sơ đồ'); else A.SND.win(); } } render(); return; }
    if (e.target.closest('#jgPeek')) { peek = true; render(); return; }
    if (e.target.closest('#jgNext')) { lv++; load(); top(el); return; }
    if (e.target.closest('#jgAgain')) { lv = 0; load(); }
  });
  load();
};

/* ---------- LẬT THẺ GHÉP ĐÔI ---------- */
G.latthe = function(el){
  const P = D.memoryPairs;
  let cards, open = [], matched = new Set(), moves = 0, lock = false, t0, timer;
  function start(){ cards = A.shuffle(P.flatMap((p, i) => [{ i, t: p[0], s: 'q' }, { i, t: p[1], s: 'a' }])); open = []; matched = new Set(); moves = 0; lock = false; t0 = Date.now(); clearInterval(timer); timer = setInterval(() => { const x = $('#mmT', el); if (x) x.textContent = Math.round((Date.now() - t0) / 1000) + ' giây'; }, 1000); render(); }
  function render(){
    const fin = matched.size === P.length;
    el.innerHTML = '<div class="mm"><div class="gtop"><span class="pill">' + I('puzzle') + ' ' + matched.size + '/' + P.length + ' cặp</span><span class="pill">' + moves + ' lượt lật</span><span class="pill" id="mmT">0 giây</span></div>' +
      '<p class="muted">Lật hai thẻ: một <b>tình huống</b> (cam) và <b>khái niệm</b> đúng với nó (xanh). Đúng cặp thì thẻ được giữ lại.</p><div class="mm-grid">' +
      cards.map((c, k) => { const up = open.includes(k) || matched.has(c.i); return '<button class="mm-c ' + c.s + (up ? ' up' : '') + (matched.has(c.i) ? ' ok' : '') + '" data-k="' + k + '"' + (up ? ' disabled' : '') + '><span class="mm-b">' + I('sparkle') + '</span><span class="mm-f">' + esc(c.t) + '</span></button>'; }).join('') + '</div>' +
      (fin ? '<div class="fb ok" style="margin-top:14px">' + I('award') + '<div><b>Ghép đủ ' + P.length + ' cặp sau ' + moves + ' lượt lật, ' + Math.round((Date.now() - t0) / 1000) + ' giây!</b> Mô hình kiểm soát, mức rủi ro, vai trò các bên, dữ liệu và kiểm thử: em đã nối được tình huống với khái niệm.</div></div><div class="row" style="margin-top:12px"><button class="btn" id="mmAgain">' + I('refresh') + ' Chơi lại</button></div>' : '') + '</div>';
  }
  el.addEventListener('click', e => {
    const b = e.target.closest('[data-k]');
    if (b && !lock) { const k = +b.dataset.k; if (open.includes(k)) return; open.push(k); A.SND.flip ? A.SND.flip() : A.SND.tap(); render();
      if (open.length === 2) { moves++; const [x, y] = open.map(j => cards[j]); lock = true;
        setTimeout(() => { if (x.i === y.i && x.s !== y.s) { matched.add(x.i); A.SND.ok(); } else A.SND.no(); open = []; lock = false; render(); if (matched.size === P.length) { clearInterval(timer); done('latthe', 40, 'Lật thẻ ghép đôi tình huống – khái niệm'); render(); } }, 750); }
      return; }
    if (e.target.closest('#mmAgain')) start();
  });
  start();
  return () => clearInterval(timer);
};

/* ---------- XẾP CHỮ THÀNH CÂU ---------- */
G.xepcau = function(el){
  const S = D.sentences;
  let si = 0, words, placed, pool, miss = 0, totalMiss = 0;
  function load(){ words = S[si].s.split(' '); placed = []; pool = A.shuffle(words.map((w, k) => k)); miss = 0; render(); }
  function render(){
    const fin = placed.length === words.length;
    el.innerHTML = '<div class="xc"><div class="gtop"><span class="pill">' + I('text') + ' Câu ' + (si + 1) + '/' + S.length + '</span><span class="pill">' + I('x') + ' ' + miss + ' lần chọn nhầm</span></div>' +
      '<p class="muted">Chạm các chữ theo đúng thứ tự để ghép thành câu cần nhớ của chuyên đề Đạo đức AI.</p>' +
      '<div class="xc-line">' + (placed.length ? placed.map(k => '<span class="xc-w">' + esc(words[k]) + '</span>').join('') : '<span class="muted small">Câu của em sẽ hiện ở đây…</span>') + '</div>' +
      '<div class="xc-pool">' + pool.filter(k => !placed.includes(k)).map(k => '<button class="chip" data-w="' + k + '">' + esc(words[k]) + '</button>').join('') + '</div>' +
      (fin ? '<div class="fb ok" style="margin-top:14px">' + I('check') + '<div><b>' + esc(S[si].s) + '.</b> <span class="small">' + esc(S[si].src) + '</span></div></div><div class="row" style="margin-top:12px">' + (si < S.length - 1 ? '<button class="btn orange" id="xcNext">Câu tiếp theo ' + I('right') + '</button>' : '<button class="btn" id="xcAgain">' + I('refresh') + ' Chơi lại</button>') + '</div>' : '') + '</div>';
  }
  el.addEventListener('click', e => {
    const b = e.target.closest('[data-w]');
    if (b) { const k = +b.dataset.w, need = placed.length; if (words[k] === words[need]) { placed.push(k); A.SND.tap(); if (placed.length === words.length) { A.SND.ok(); if (si === S.length - 1) done('xepcau', 40, 'Xếp chữ thành 6 câu cần nhớ'); } } else { miss++; totalMiss++; A.SND.no(); b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 400); return; } render(); return; }
    if (e.target.closest('#xcNext')) { si++; load(); return; }
    if (e.target.closest('#xcAgain')) { si = 0; load(); }
  });
  load();
};



})();
