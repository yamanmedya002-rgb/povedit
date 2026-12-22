/* ==========================================================================
   POV — Örnek şarkılar
   --------------------------------------------------------------------------
   YENİ ÖRNEK EKLEMEK İÇİN:
   1) Ses dosyasını  assets/muzik/  klasörüne koyun (ör. dogum-gunu-elif.mp3)
   2) İsterseniz kapak görselini  assets/muzik/  klasörüne koyun (kare, .jpg)
   3) Aşağıdaki listeye bir satır ekleyin:

      { baslik: "Elif'e Doğum Günü", tur: "Pop", paket: "Özel Şarkı",
        dosya: "assets/muzik/dogum-gunu-elif.mp3", kapak: "assets/muzik/elif.jpg" },

   Liste boşken sayfada şık bir "yakında" alanı görünür.
   ========================================================================== */
window.POV_ORNEKLER = [
  // { baslik: "Şarkı adı", tur: "Pop", paket: "Özel Şarkı", dosya: "assets/muzik/ornek.mp3", kapak: "" },
  { baslik: "Eşşekler Gibi Seviyorum (Yenilenmiş)", tur: "Erol Aykan", paket: "POV Studio", dosya: "assets/muzik/esekler-gibi-seviyorum.mp3", kapak: "assets/img/sayfa/sarki-esekler-gibi-seviyorum.webp" },
  { baslik: "I Love You Like Donkeys", tur: "Erol Aykan", paket: "POV Studio", dosya: "assets/muzik/i-love-you-like-donkeys.mp3", kapak: "assets/img/sayfa/sarki-i-love-you-like-donkeys.webp" },
  { baslik: "Kal Al Kal", tur: "", paket: "POV Studio", dosya: "assets/muzik/kal-al-kal.mp3", kapak: "assets/img/sayfa/sarki-kal-al-kal.webp" },
  { baslik: "Yanlış", tur: "", paket: "POV Studio", dosya: "assets/muzik/yanlis.mp3", kapak: "assets/img/sayfa/sarki-yanlis.webp" },
  { baslik: "Bak Dostum", tur: "", paket: "POV Studio", dosya: "assets/muzik/bak-dostum.mp3", kapak: "assets/img/sayfa/sarki-bak-dostum.webp" },
  { baslik: "Doğru", tur: "", paket: "POV Studio", dosya: "assets/muzik/dogru.mp3", kapak: "assets/img/sayfa/sarki-dogru.webp" },
];

(function () {
  'use strict';

  var list = (window.POV_ORNEKLER || []).filter(function (t) { return t && t.dosya; });
  var wrap = document.getElementById('tracks');
  var empty = document.getElementById('tracksEmpty');
  if (!wrap) return;

  if (!list.length) {
    wrap.hidden = true;
    if (empty) { empty.hidden = false; }
    return;
  }

  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  var time = function (s) {
    if (!isFinite(s) || s < 0) s = 0;
    var m = Math.floor(s / 60), r = Math.floor(s % 60);
    return m + ':' + (r < 10 ? '0' : '') + r;
  };
  var PLAY = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
  var PAUSE = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>';
  var BARS = 54;

  // Her parça için sabit ama farklı görünen dalga formu
  var shape = function (seed) {
    var out = [], x = seed * 9301 + 49297;
    for (var i = 0; i < BARS; i++) {
      x = (x * 9301 + 49297) % 233280;
      var r = x / 233280;
      var env = 0.35 + 0.65 * Math.sin(Math.PI * (i / BARS));
      out.push(Math.round((0.25 + r * 0.75) * env * 100));
    }
    return out;
  };

  var audios = [];
  var html = '';
  list.forEach(function (t, i) {
    var bars = shape(i + 3).map(function (h) { return '<i style="height:' + h + '%"></i>'; }).join('');
    html += '<article class="track reveal visible" data-i="' + i + '">' +
      '<div class="cover">' + (t.kapak ? '<img src="' + esc(t.kapak) + '" width="800" height="800" alt="' + esc(t.baslik) + ' – POV STUDIO şarkı kapağı" loading="lazy">' : '') +
      '<button class="play" type="button" aria-label="' + esc(t.baslik) + ' çal">' + PLAY + '</button></div>' +
      '<div><h3>' + esc(t.baslik) + '</h3><div class="meta">' + esc([t.tur, t.paket].filter(Boolean).join(' · ')) + '</div>' +
      '<div class="bar" role="slider" tabindex="0" aria-label="Şarkı konumu" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">' + bars + '</div>' +
      '<div class="time"><span class="cur">0:00</span><span class="dur">–:––</span></div></div></article>';
  });
  wrap.innerHTML = html;

  wrap.querySelectorAll('.track').forEach(function (card) {
    var i = +card.getAttribute('data-i');
    var a = new Audio();
    a.preload = 'metadata';
    a.src = list[i].dosya;
    audios.push(a);
    var btn = card.querySelector('.play');
    var bar = card.querySelector('.bar');
    var ticks = bar.querySelectorAll('i');
    var cur = card.querySelector('.cur');
    var dur = card.querySelector('.dur');

    var paint = function () {
      var p = a.duration ? a.currentTime / a.duration : 0;
      var on = Math.round(p * ticks.length);
      ticks.forEach(function (tk, k) { tk.classList.toggle('on', k < on); });
      cur.textContent = time(a.currentTime);
      bar.setAttribute('aria-valuenow', Math.round(p * 100));
    };
    a.addEventListener('loadedmetadata', function () { dur.textContent = time(a.duration); });
    a.addEventListener('timeupdate', paint);
    a.addEventListener('play', function () { btn.innerHTML = PAUSE; btn.setAttribute('aria-label', 'Duraklat'); });
    a.addEventListener('pause', function () { btn.innerHTML = PLAY; btn.setAttribute('aria-label', 'Çal'); });
    a.addEventListener('ended', function () { a.currentTime = 0; paint(); });
    a.addEventListener('error', function () { dur.textContent = 'dosya yok'; btn.disabled = true; btn.style.opacity = '.4'; });

    btn.addEventListener('click', function () {
      if (a.paused) {
        audios.forEach(function (o) { if (o !== a) o.pause(); });
        a.play().catch(function () {});
      } else { a.pause(); }
    });
    var seek = function (clientX) {
      var r = bar.getBoundingClientRect();
      var p = Math.max(0, Math.min(1, (clientX - r.left) / r.width));
      if (a.duration) { a.currentTime = p * a.duration; paint(); }
    };
    bar.addEventListener('click', function (e) { seek(e.clientX); });
    bar.addEventListener('keydown', function (e) {
      if (!a.duration) return;
      if (e.key === 'ArrowRight') { a.currentTime = Math.min(a.duration, a.currentTime + 5); e.preventDefault(); }
      if (e.key === 'ArrowLeft') { a.currentTime = Math.max(0, a.currentTime - 5); e.preventDefault(); }
      paint();
    });
  });
})();
