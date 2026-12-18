/* ==========================================================================
   POV — Sipariş sihirbazı
   Seçimleri toplar, özeti ve tahmini fiyatı gösterir, siparişi WhatsApp
   mesajı olarak açar. Hiçbir veri sunucuya gönderilmez.
   ========================================================================== */
(function () {
  'use strict';

  var form = document.getElementById('wizard');
  if (!form) return;

  var WA = window.POV_WA || '905331510419';
  var PAKETLER = window.POV_PAKETLER || {};
  var steps = form.querySelectorAll('.wz-step');
  var bars = form.querySelectorAll('.wz-progress i');
  var prev = document.getElementById('wzPrev');
  var next = document.getElementById('wzNext');
  var send = document.getElementById('wzSend');
  var err = document.getElementById('wzError');
  var hint = document.getElementById('voiceHint');
  var current = 1;
  var TOTAL = steps.length;

  var fmt = function (n) { return n.toLocaleString('tr-TR') + ' ₺'; };
  var val = function (name) { var el = form.querySelector('input[name="' + name + '"]:checked'); return el ? el.value : ''; };
  var labelOf = function (name) {
    var el = form.querySelector('input[name="' + name + '"]:checked');
    if (!el) return '';
    var lb = form.querySelector('label[for="' + el.id + '"]');
    if (!lb) return el.value;
    var clone = lb.cloneNode(true);
    clone.querySelectorAll('small, .emo').forEach(function (n) { n.remove(); });
    return clone.textContent.trim();
  };
  var addons = function () {
    return Array.prototype.map.call(form.querySelectorAll('input[name="ek"]:checked'), function (el) {
      return { ad: el.value, fiyat: parseInt(el.getAttribute('data-price'), 10) || 0 };
    });
  };

  /* ---------- URL'den paket ön seçimi (?paket=pro) ---------- */
  try {
    var q = new URLSearchParams(location.search).get('paket');
    if (q && PAKETLER[q]) {
      var pre = form.querySelector('input[name="paket"][value="' + q + '"]');
      if (pre) pre.checked = true;
      if (q === 'voice') { var kv = form.querySelector('input[name="vokal"][value="Kendi sesim"]'); if (kv) kv.checked = true; }
    }
  } catch (e) { /* eski tarayıcı */ }

  /* ---------- Tarih: bugünden önce seçilemez ---------- */
  var dateEl = document.getElementById('f-tarih');
  if (dateEl) {
    var d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    dateEl.min = d.toISOString().slice(0, 10);
  }

  /* ---------- Hikaye karakter sayacı ---------- */
  var story = document.getElementById('f-hikaye');
  var count = document.getElementById('hikayeCount');
  if (story && count) {
    var upd = function () { count.textContent = story.value.length + ' / ' + story.maxLength; };
    story.addEventListener('input', upd); upd();
  }

  /* ---------- Özet ---------- */
  function total() {
    var p = PAKETLER[val('paket')];
    var sum = p ? p.fiyat : 0;
    addons().forEach(function (a) { sum += a.fiyat; });
    return sum;
  }
  function summary() {
    var set = function (k, v) { var el = form.querySelector('[data-sum="' + k + '"]'); if (el) el.textContent = v || '—'; };
    set('durum', labelOf('durum'));
    set('tur', labelOf('tur'));
    set('duygu', labelOf('duygu'));
    set('vokal', labelOf('vokal'));
    var p = PAKETLER[val('paket')];
    set('paket', p ? p.ad + ' · ' + fmt(p.fiyat) : '');
    var a = addons();
    set('ek', a.length ? a.map(function (x) { return x.ad; }).join(', ') : '');
    document.getElementById('sumTotal').textContent = fmt(total());
  }

  /* Kendi sesim ↔ Kendi Sesinle paketi */
  form.addEventListener('change', function (e) {
    var t = e.target;
    if (t.name === 'vokal' && t.value === 'Kendi sesim') {
      var v = form.querySelector('input[name="paket"][value="voice"]');
      if (v && !v.checked) { v.checked = true; if (hint) hint.hidden = false; }
    }
    if (t.name === 'paket' && t.value === 'voice') {
      var k = form.querySelector('input[name="vokal"][value="Kendi sesim"]');
      if (k && !k.checked) k.checked = true;
    }
    if (t.name === 'paket' && t.value !== 'voice' && val('vokal') === 'Kendi sesim') {
      var first = form.querySelector('input[name="vokal"]');
      if (first) first.checked = true;
      if (hint) hint.hidden = true;
    }
    err.textContent = '';
    summary();
  });
  summary();

  /* ---------- Doğrulama ---------- */
  function validate(step) {
    switch (step) {
      case 1: if (!val('durum')) return 'Lütfen şarkının kimin için olduğunu seç.'; break;
      case 2: if (!val('tur')) return 'Lütfen bir müzik türü seç.'; break;
      case 3:
        if (!val('vokal')) return 'Lütfen vokal tercihini seç.';
        if (!val('paket')) return 'Lütfen bir paket seç.';
        if (val('vokal') === 'Kendi sesim' && val('paket') !== 'voice') return 'Kendi sesinle şarkı için “Kendi Sesinle” paketini seçmelisin.';
        break;
      case 4:
        if (story.value.trim().length < 15) { story.focus(); return 'Hikayeni biraz daha anlatır mısın? (en az 15 karakter)'; }
        break;
      case 5:
        var ad = document.getElementById('f-ad');
        if (ad.value.trim().length < 2) { ad.focus(); return 'Lütfen adını yaz.'; }
        if (!document.getElementById('f-onay').checked) return 'Devam etmek için KVKK metnini ve çalışma koşullarını onaylamalısın.';
        break;
    }
    return '';
  }

  /* ---------- Adım geçişi ---------- */
  function show(n) {
    current = Math.max(1, Math.min(TOTAL, n));
    steps.forEach(function (s) { s.classList.toggle('active', +s.getAttribute('data-step') === current); });
    bars.forEach(function (b, i) { b.classList.toggle('on', i < current); });
    prev.hidden = current === 1;
    next.hidden = current === TOTAL;
    send.hidden = current !== TOTAL;
    err.textContent = '';
    var top = form.getBoundingClientRect().top + window.scrollY - 90;
    if (window.scrollY > top) window.scrollTo({ top: top, behavior: 'smooth' });
  }
  next.addEventListener('click', function () {
    var m = validate(current);
    if (m) { err.textContent = m; return; }
    show(current + 1);
  });
  prev.addEventListener('click', function () { show(current - 1); });

  /* ---------- Mesaj ---------- */
  function message() {
    var p = PAKETLER[val('paket')];
    var lines = [
      'Merhaba POV, şarkı siparişi vermek istiyorum.',
      '',
      '• Ad Soyad: ' + document.getElementById('f-ad').value.trim(),
      '• Kimin için: ' + labelOf('durum'),
      '• Tür: ' + labelOf('tur'),
      '• Duygu: ' + (labelOf('duygu') || 'Fark etmez'),
      '• Vokal: ' + labelOf('vokal'),
      '• Paket: ' + (p ? p.ad + ' (' + fmt(p.fiyat) + ')' : '-')
    ];
    var a = addons();
    if (a.length) lines.push('• Ek hizmetler: ' + a.map(function (x) { return x.ad + ' (' + fmt(x.fiyat) + ')'; }).join(', '));
    var isim = document.getElementById('f-isim').value.trim();
    if (isim) lines.push('• Şarkıda geçecek isimler: ' + isim);
    if (dateEl && dateEl.value) {
      var dt = new Date(dateEl.value + 'T12:00:00');
      lines.push('• İstenen tarih: ' + (isNaN(dt) ? dateEl.value : dt.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })));
    }
    lines.push('• Tahmini toplam: ' + fmt(total()));
    lines.push('', 'Hikaye:', story.value.trim());
    return lines.join('\n');
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (current < TOTAL) { next.click(); return; }
    for (var s = 1; s <= TOTAL; s++) {
      var m = validate(s);
      if (m) { if (s !== current) show(s); err.textContent = m; return; }
    }
    err.textContent = '';
    var url = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(message());
    // 'noopener' özelliği window.open'ın null dönmesine yol açar; bu yüzden opener elle kesilir.
    var w = window.open(url, '_blank');
    if (w) { try { w.opener = null; } catch (x) {} } else { location.href = url; }
  });

  /* ---------- Kopyala ---------- */
  var copyBtn = document.getElementById('copyBtn');
  copyBtn.addEventListener('click', function () {
    var text = message();
    var done = function () { copyBtn.textContent = 'Kopyalandı ✓'; setTimeout(function () { copyBtn.textContent = 'Sipariş metnini kopyala'; }, 2000); };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, fallback);
    } else { fallback(); }
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (x) { copyBtn.textContent = 'Kopyalanamadı'; }
      ta.remove();
    }
  });
})();
