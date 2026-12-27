/* Ink (store-apps listing/website/round-2, design B, picked 2026-12-20). Loaded last on every page.
   - Contact: every mailto link (data-write) goes to the card at the foot, which shows the address with Copy,
     Write in Gmail and Another email app (a bare mailto does nothing on a phone with no mail app set up).
   - Privacy: the title is the app drop-down, a sheet of tiles; the picked app's colour glows at the top.
   - Personal projects (apps.chhat.net) in the footer. */
(function () {
  var MAIL = 'chhat.apps@gmail.com';
  var GMAIL = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + MAIL;
  var COLORS = { labelcam: '#f4c23d', vacation: '#1eb6f0', planner: '#1f4fa8', 'moonlink-alarm': '#3d58c9', translate: '#c2610a', cards: '#1d5fd6' };
  /* Lucide (ISC), paths unchanged. */
  var svg = function (d, s) { return '<svg class="ic" width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; };
  var I = {
    copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    chev: '<path d="m6 9 6 6 6-6"/>',
    down: '<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    grid: '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>'
  };

  /* Contact */
  var write = '<div class="mailrow"><span class="addr">' + MAIL + '</span><button class="copy" type="button" data-copy>' + svg(I.copy, 18) + '<span>Copy</span></button></div>' +
    '<a class="gm" href="' + GMAIL + '" target="_blank" rel="noopener">' + svg(I.mail, 18) + 'Write in Gmail</a>' +
    '<a class="other" href="mailto:' + MAIL + '">Another email app</a>';
  document.querySelectorAll('.contact .btn[href^="mailto:"]').forEach(function (b) {
    var w = document.createElement('div'); w.className = 'write'; w.innerHTML = write; b.replaceWith(w);
  });
  function copyMail(btn) {
    var label = btn.querySelector('span');
    var done = function () { label.textContent = 'Copied'; btn.classList.add('ok'); setTimeout(function () { label.textContent = 'Copy'; btn.classList.remove('ok'); }, 1600); };
    if (navigator.clipboard) navigator.clipboard.writeText(MAIL).then(done, done); else done();
  }
  function openWrite() {
    var c = document.querySelector('#contact, .contact:not(#links)');
    if (!c) { location.href = 'mailto:' + MAIL; return; }
    c.scrollIntoView({ behavior: 'smooth', block: 'center' });
    c.classList.add('flash'); setTimeout(function () { c.classList.remove('flash'); }, 900);
  }
  document.addEventListener('click', function (e) {
    var w = e.target.closest('[data-write]'); if (w) { e.preventDefault(); openWrite(); return; }
    var c = e.target.closest('[data-copy]'); if (c) { e.preventDefault(); copyMail(c); }
  });

  /* A tap that downloads an app: an arrow drops through its icon. The download itself is the link's own. */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('.own a[download]'); if (!a) return;
    var old = a.querySelector('.dl'); if (old) { old.remove(); a.classList.remove('getting'); void a.offsetWidth; }
    var d = document.createElement('span'); d.className = 'dl'; d.innerHTML = svg(I.down, 26);
    a.appendChild(d); a.classList.add('getting');
    d.addEventListener('animationend', function (ev) { if (ev.animationName === 'dl-veil') { d.remove(); a.classList.remove('getting'); } });
  });

  /* Shorten a link: the address goes along after the #, which no server is ever sent. */
  var short = document.querySelector('.short');
  if (short) short.addEventListener('submit', function (e) {
    e.preventDefault();
    var u = short.querySelector('input').value.trim();
    location.href = short.action + (u ? '#to=' + encodeURIComponent(u) : '');
  });

  /* Personal projects: on home they have a part of their own */
  var foot = document.querySelector('footer, .foot');
  if (foot && !document.getElementById('own')) { var p = document.createElement('a'); p.href = 'https://apps.chhat.net/'; p.textContent = 'Personal projects'; foot.appendChild(p); }

  /* Privacy: the title is the drop-down */
  var chips = document.querySelector('.topnav'), h1 = document.getElementById('title');
  if (!chips || !h1) return;
  chips.style.display = 'none';
  var sheet = document.createElement('div'); sheet.className = 'tiles';
  document.body.appendChild(sheet);
  var apps = function () {
    return [].map.call(chips.querySelectorAll('a'), function (a) {
      var img = a.querySelector('img');
      return { id: a.getAttribute('data-app'), name: a.textContent.trim(), icon: img ? img.getAttribute('src') : '', on: a.hasAttribute('aria-current') };
    });
  };
  var face = function (a) { return a.icon ? '<img src="' + a.icon + '" alt="">' : '<span class="ai">' + svg(I.grid, 24) + '</span>'; };
  function draw() {
    var list = apps(), on = list.filter(function (a) { return a.on; })[0] || list[0];
    h1.innerHTML = '<button class="tt" type="button">' + (on.id ? on.name : 'Privacy policy') + svg(I.chev, 40) + '</button>';
    document.documentElement.style.setProperty('--glow', COLORS[on.id] || '#1d5fd6');
    sheet.innerHTML = '<div class="hd"><b>Which app?</b><button type="button" aria-label="Close">' + svg(I.x, 22) + '</button></div><div class="g">' +
      list.map(function (a) { return '<a href="#' + (a.id || 'top') + '" class="' + (a.on ? 'on' : '') + '">' + face(a) + a.name + '</a>'; }).join('') + '</div>';
  }
  draw();
  h1.addEventListener('click', function () { sheet.classList.add('open'); });
  sheet.addEventListener('click', function (e) { if (e.target.closest('a, .hd button')) sheet.classList.remove('open'); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') sheet.classList.remove('open'); });
  window.addEventListener('hashchange', function () { setTimeout(draw, 0); });
})();
