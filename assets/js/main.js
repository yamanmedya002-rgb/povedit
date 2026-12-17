/* ==========================================================================
   POV — ortak site betiği
   Menü, animasyonlar, SSS, sayaçlar, çevrimiçi durumu, hero ses dalgası.
   ========================================================================== */
(function () {
  'use strict';

  document.documentElement.classList.remove('no-js');

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Menü: kaydırınca çizgi ---------- */
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () { header.classList.toggle('scrolled', window.scrollY > 10); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Aktif sayfa işareti ---------- */
  var page = (location.pathname.split('/').pop() || 'index.html').replace(/\.html$/, '') || 'index';
  document.querySelectorAll('[data-page]').forEach(function (a) {
    if (a.getAttribute('data-page') === page) { a.classList.add('active'); a.setAttribute('aria-current', 'page'); }
  });

  /* ---------- Belirerek gelme ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('visible'); });
  }

  /* ---------- SSS akordiyon ---------- */
  document.querySelectorAll('.faq-q').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.faq-item');
      var wasOpen = item.classList.contains('open');
      var list = item.parentElement;
      list.querySelectorAll('.faq-item.open').forEach(function (o) {
        o.classList.remove('open');
        o.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) { item.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); }
    });
  });

  /* ---------- Sayaçlar ---------- */
  var counters = document.querySelectorAll('[data-count]');
  if (counters.length && 'IntersectionObserver' in window && !reduceMotion) {
    var run = function (el) {
      var target = +el.getAttribute('data-count'), start = null, dur = 1500;
      var step = function (t) {
        if (!start) start = t;
        var p = Math.min((t - start) / dur, 1);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { run(e.target); cio.unobserve(e.target); } });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { el.textContent = '0'; cio.observe(el); });
  }

  /* ---------- Çevrimiçi durumu (Türkiye saati 09:00 – 24:00) ---------- */
  var hour = 12;
  try {
    hour = +new Intl.DateTimeFormat('en-GB', { hour: 'numeric', hourCycle: 'h23', timeZone: 'Europe/Istanbul' }).format(new Date());
  } catch (err) { hour = new Date().getHours(); }
  var online = hour >= 9 && hour <= 23;
  window.POV_ONLINE = online;
  document.querySelectorAll('.live-dot').forEach(function (d) { if (!online) d.classList.add('off'); });
  document.querySelectorAll('[data-live-text]').forEach(function (el) {
    var on = el.getAttribute('data-on'), off = el.getAttribute('data-off');
    if (online && on) el.textContent = on;
    if (!online && off) el.textContent = off;
  });

  /* ---------- Yazı makinesi efekti ---------- */
  var typer = document.querySelector('[data-typing]');
  if (typer) {
    var words = typer.getAttribute('data-typing').split('|');
    if (reduceMotion || words.length < 2) {
      typer.textContent = words[0];
    } else {
      var wi = 0, ci = words[0].length, deleting = false;
      typer.textContent = words[0];
      var tick = function () {
        var w = words[wi];
        if (!deleting) {
          ci++;
          if (ci > w.length) { deleting = true; return setTimeout(tick, 1800); }
        } else {
          ci--;
          if (ci < 0) { deleting = false; wi = (wi + 1) % words.length; ci = 0; return setTimeout(tick, 250); }
        }
        typer.textContent = words[wi].slice(0, Math.max(ci, 0));
        setTimeout(tick, deleting ? 45 : 85);
      };
      setTimeout(function () { deleting = true; tick(); }, 2200);
    }
  }

  /* ---------- Hero: canlı ses dalgası (canvas) ---------- */
  var canvas = document.getElementById('heroWave');
  if (canvas && canvas.getContext) {
    var ctx = canvas.getContext('2d');
    var W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    var resize = function () {
      W = canvas.clientWidth; H = canvas.clientHeight;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    var visible = true;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (e) { visible = e[0].isIntersecting; }).observe(canvas);
    }

    var draw = function (t) {
      if (!W || !H) return;
      ctx.clearRect(0, 0, W, H);
      var grad = ctx.createLinearGradient(0, 0, W, 0);
      grad.addColorStop(0, 'rgba(168,85,247,0)');
      grad.addColorStop(0.15, 'rgba(168,85,247,.9)');
      grad.addColorStop(0.5, 'rgba(99,102,241,.9)');
      grad.addColorStop(0.8, 'rgba(59,130,246,.9)');
      grad.addColorStop(1, 'rgba(34,211,238,0)');

      // Ekolayzer çubukları
      var bars = Math.max(40, Math.floor(W / 14));
      var bw = W / bars;
      for (var i = 0; i < bars; i++) {
        var x = i * bw;
        var n = Math.sin(i * 0.35 + t * 0.0016) * 0.5 + Math.sin(i * 0.13 - t * 0.0011) * 0.35 + Math.sin(i * 0.9 + t * 0.003) * 0.15;
        var env = Math.sin(Math.PI * (i / bars));
        var h = Math.max(2, (0.18 + Math.abs(n) * 0.82) * env * H * 0.62);
        ctx.fillStyle = grad;
        ctx.globalAlpha = 0.18 + env * 0.35;
        ctx.fillRect(x + bw * 0.25, H - h, bw * 0.5, h);
      }
      ctx.globalAlpha = 1;

      // Dalga çizgileri
      for (var k = 0; k < 3; k++) {
        ctx.beginPath();
        var amp = H * (0.16 - k * 0.04), freq = 0.006 + k * 0.003, speed = 0.0012 + k * 0.0006;
        for (var xx = 0; xx <= W; xx += 4) {
          var e2 = Math.sin(Math.PI * (xx / W));
          var y = H * 0.55 + Math.sin(xx * freq + t * speed + k) * amp * e2 + Math.sin(xx * freq * 2.3 - t * speed * 1.4) * amp * 0.35 * e2;
          if (xx === 0) ctx.moveTo(xx, y); else ctx.lineTo(xx, y);
        }
        ctx.strokeStyle = grad;
        ctx.globalAlpha = 0.75 - k * 0.22;
        ctx.lineWidth = 2 - k * 0.5;
        ctx.shadowColor = k === 0 ? 'rgba(168,85,247,.8)' : 'rgba(34,211,238,.6)';
        ctx.shadowBlur = 14;
        ctx.stroke();
      }
      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1;
    };

    if (reduceMotion) {
      draw(4000);
    } else {
      var loop = function (t) { if (visible && !document.hidden) draw(t); requestAnimationFrame(loop); };
      requestAnimationFrame(loop);
    }
  }

  /* ---------- Makale içindekiler: aktif başlık ---------- */
  var tocLinks = document.querySelectorAll('.toc a[href^="#"]');
  if (tocLinks.length && 'IntersectionObserver' in window) {
    var map = {};
    tocLinks.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var tio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting && map[e.target.id]) {
          tocLinks.forEach(function (a) { a.classList.remove('active'); });
          map[e.target.id].classList.add('active');
        }
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) tio.observe(s); });
  }

  /* ---------- Yıl ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
