(function () {
  var G = window.GSAT, P = G.problems, app = document.getElementById('app');
  var GROUPS = [
    { key: '測', name: '課前診斷小考' },
    { key: '例', name: '課堂精選範例' },
    { key: '類', name: '即時類題' },
    { key: 'D', name: '週中逐日練習' }
  ];

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function paras(s) { return String(s).split(/\n+/).filter(Boolean).map(function (t) { return '<p>' + esc(t) + '</p>'; }).join(''); }
  function plain(s) { return String(s).replace(/\$[^$]*\$/g, ' … ').replace(/\s+/g, ' '); }
  function groupOf(p) { var m = p.id.match(/-(測|例|類|D)/); return m ? m[1] : 'D'; }
  function math(el) {
    if (window.renderMathInElement) {
      renderMathInElement(el, { delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }], throwOnError: false });
    } else { setTimeout(function () { math(el); }, 120); }
  }
  function find(q) {
    if (!q) return null;
    q = q.trim();
    var u = q.toUpperCase();
    for (var i = 0; i < P.length; i++) { if (P[i].code === u || P[i].id === q || P[i].id === u) return i; }
    return null;
  }
  function weekTitle(w) { for (var i = 0; i < G.weeks.length; i++) if (G.weeks[i].week === w) return G.weeks[i].title; return ''; }
  function link(p) { return '?q=' + p.code; }
  function stars(n) { return n ? '<span class="chip star">' + new Array(n + 1).join('★') + '</span>' : ''; }

  function home() {
    document.title = '學測數學 A 五週衝刺｜三段式線上詳解';
    var h = '<h1>掃碼看詳解</h1><p class="lead">講義每題旁都有 QR Code，掃描後依序打開 <b>破題關鍵 → 解題路線 → 完整詳解</b>。先看提示再自己試，會比直接看答案進步得快。</p>' +
      '<form class="search" onsubmit="return false"><input id="kw" type="search" placeholder="輸入題號（例如 W1-例1）或關鍵字" autocomplete="off"><button id="go">查詢</button></form>' +
      '<div class="weeks">';
    G.weeks.forEach(function (w) {
      var n = P.filter(function (p) { return p.week === w.week; }).length;
      h += '<a class="week" href="?w=' + w.week + '"><span class="n">W' + w.week + '</span><span class="t"><b>' + esc(w.title) + '</b><span>' + n + ' 題</span></span></a>';
    });
    app.innerHTML = h + '</div>';
    var kw = document.getElementById('kw');
    function go() {
      var v = kw.value.trim(); if (!v) return;
      var i = find(v);
      location.search = i !== null ? '?q=' + P[i].code : '?s=' + encodeURIComponent(v);
    }
    document.getElementById('go').onclick = go;
    kw.onkeydown = function (e) { if (e.key === 'Enter') go(); };
  }

  function rows(list) {
    return '<div class="qlist">' + list.map(function (p) {
      return '<a class="qrow" href="' + link(p) + '"><span class="lab">' + esc(p.id) + '</span><span class="stem">' + esc(plain(p.question)) + '</span><span class="ty">' + esc(p.type || '') + '</span></a>';
    }).join('') + '</div>';
  }

  function week(w) {
    var list = P.filter(function (p) { return p.week === w; });
    if (!list.length) return notFound();
    document.title = 'Week ' + w + '｜' + weekTitle(w);
    var h = '<div class="crumb"><a href="./">首頁</a><span>/</span><span>Week ' + w + '</span></div><h1>' + esc(weekTitle(w)) + '</h1>';
    GROUPS.forEach(function (g) {
      var sub = list.filter(function (p) { return groupOf(p) === g.key; });
      if (sub.length) h += '<div class="group-h">' + g.name + '</div>' + rows(sub);
    });
    app.innerHTML = h;
  }

  function search(s) {
    var k = s.toLowerCase();
    var list = P.filter(function (p) { return (p.id + ' ' + p.code + ' ' + p.src + ' ' + p.question).toLowerCase().indexOf(k) >= 0; });
    document.title = '搜尋：' + s;
    app.innerHTML = '<div class="crumb"><a href="./">首頁</a><span>/</span><span>搜尋</span></div><h1>「' + esc(s) + '」</h1>' +
      (list.length ? rows(list) : '<div class="empty">找不到符合的題目，請確認題號，例如 W2-類3。</div>');
  }

  function question(i) {
    var p = P[i], wk = P.filter(function (x) { return x.week === p.week; }), j = wk.indexOf(p);
    var prev = wk[j - 1], next = wk[j + 1];
    document.title = p.id + '｜三段式詳解';
    var opts = p.options && p.options.length ? '<ul class="opts">' + p.options.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('') + '</ul>' : '';
    function figs(k) {
      return (p.figs || []).filter(function (f) { return f.step === k; }).map(function (f) {
        return '<figure class="sfig"><img src="' + f.src + '" alt="' + esc(f.cap || '圖解') + '" loading="lazy">' + (f.cap ? '<figcaption>' + esc(f.cap) + '</figcaption>' : '') + '</figure>';
      }).join('');
    }
    var s3 = p.pending
      ? paras(p.s3) + '<p class="pending"><b>本題詳解校對中：</b>' + esc(p.pending) + '</p>'
      : paras(p.s3) + figs('s3') + '<div class="ans">答案　' + esc(p.answer) + '</div>';
    var h = '<div class="crumb"><a href="./">首頁</a><span>/</span><a href="?w=' + p.week + '">Week ' + p.week + '</a></div>' +
      '<div class="qhead"><span class="lab">' + esc(p.id) + '</span><span class="chip">' + esc(p.type || '') + '</span>' + stars(p.stars) + '</div>' +
      '<p class="src">出處：' + esc(p.src) + '</p>' +
      '<div class="qcard"><div class="stem">' + paras(p.question) + '</div>' + (p.fig ? '<img class="fig" src="' + p.fig + '" alt="題目附圖">' : '') + opts + (p.note ? '<p class="note">' + esc(p.note) + '</p>' : '') + '</div>' +
      '<div class="steps">' +
      step(1, 's1', '破題關鍵', '先看這裡，再自己算一次', paras(p.s1) + figs('s1'), false) +
      step(2, 's2', '解題路線', '還是卡住？看看該怎麼走', paras(p.s2) + figs('s2'), true) +
      step(3, 's3', '完整詳解', '對答案、檢查每一步', s3, true) +
      '</div>' +
      '<div class="nav">' + (prev ? '<a href="' + link(prev) + '">上一題 ' + esc(prev.id) + '</a>' : '<span>上一題</span>') +
      (next ? '<a href="' + link(next) + '">下一題 ' + esc(next.id) + '</a>' : '<span>下一題</span>') + '</div>';
    app.innerHTML = h;
    var steps = app.querySelectorAll('.step');
    Array.prototype.forEach.call(steps, function (el, k) {
      el.querySelector('button').onclick = function () {
        if (el.classList.contains('locked')) return;
        el.classList.add('open');
        var nx = steps[k + 1];
        if (nx) { nx.classList.remove('locked'); nx.querySelector('.chev').textContent = '點開'; }
      };
    });
    window.scrollTo(0, 0);
  }

  function step(n, cls, title, sub, body, locked) {
    return '<section class="step ' + cls + (locked ? ' locked' : '') + '"><button type="button"><span class="no">' + n + '</span>' +
      '<span class="ttl"><b>Step ' + n + '　' + title + '</b><span>' + sub + '</span></span><span class="chev">' + (locked ? '先看上一步' : '點開') + '</span></button>' +
      '<div class="body">' + body + '</div></section>';
  }

  function notFound(q) {
    app.innerHTML = '<div class="crumb"><a href="./">首頁</a></div><div class="empty" style="margin-top:20px">找不到題目' + (q ? '「' + esc(q) + '」' : '') + '。<br>請回首頁輸入題號，例如 W1-例1。</div>';
  }

  var sp = new URLSearchParams(location.search);
  if (sp.get('q')) { var i = find(sp.get('q')); i === null ? notFound(sp.get('q')) : question(i); }
  else if (sp.get('w')) week(parseInt(sp.get('w'), 10));
  else if (sp.get('s')) search(sp.get('s'));
  else home();
  math(app);
})();
