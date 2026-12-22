/* ==========================================================================
   POV Asistan — sitede gömülü sohbet penceresi
   --------------------------------------------------------------------------
   Sunucu veya API anahtarı gerektirmez; tarayıcıda çalışır. Soruları anahtar
   kelimelerle eşleştirir ve hazır cevapları verir. Bilmediği bir şeyde
   ziyaretçiyi WhatsApp'a yönlendirir.
   Cevapları değiştirmek için aşağıdaki BILGI listesini düzenleyin.
   ========================================================================== */
(function () {
  'use strict';
  if (window.__povAsistan) return;
  window.__povAsistan = true;

  var WA = '905331510419';
  var waLink = function (t) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t || 'Merhaba, POV hakkında bilgi almak istiyorum.'); };
  var WA_BTN = function (t, label) {
    return '<a class="pa-wa" href="' + waLink(t) + '" target="_blank" rel="noopener">' + (label || 'WhatsApp\'tan temsilciye yaz') + ' →</a>';
  };

  /* ---------------- Bilgi tabanı ---------------- */
  var BILGI = [
    { k: ['merhaba', 'selam', 'slm', 'iyi gunler', 'iyi aksamlar', 'hey', 'selamun', 'mrb'],
      a: 'Merhaba! 👋 Ben POV Asistan. Şarkı paketleri, fiyatlar, kendi sesinle şarkı ya da sipariş süreci hakkında her şeyi sorabilirsin.' },

    { k: ['fiyat', 'ucret', 'kac para', 'ne kadar', 'kac tl', 'paket', 'tl', 'pahali', 'ucuz', 'indirim'],
      a: 'Üç paketimiz var:<br>• <b>Mini Şarkı — 9.999 ₺</b> (~1 dk, hediye ve sosyal medya için)<br>• <b>Özel Şarkı — 13.999 ₺</b> (3–4 dk tam şarkı, kapak görseli hediye)<br>• <b>Kendi Sesinle — 16.999 ₺</b> (şarkı senin sesinle)<br>Hepsinde söz yazımı, altyapı ve vokal dahil. <a href="price.html">Fiyat listesi ve ek hizmetler →</a>' },

    { k: ['kendi ses', 'kendi sesim', 'sesimle', 'ses kayd', 'ses klon', 'benim sesim', 'sesimi'],
      a: 'Evet, şarkını <b>kendi sesinle</b> yapabiliriz! 🎙️ Telefonla çekilmiş 1–3 dakikalık temiz bir konuşma ya da mırıldanma kaydı yeterli; şarkı söylemeyi bilmen gerekmez. Bu hizmet <b>Kendi Sesinle (16.999 ₺)</b> paketinde. <a href="nasil-calisir.html#ne-gondermeliyim">Kayıt ipuçları →</a>' },

    { k: ['unlu', 'sanatci sesi', 'sarkici sesi', 'tarkan', 'sezen', 'muslum', 'baskasinin sesi', 'taklit'],
      a: 'Ünlü ya da başka bir kişinin sesini izinsiz taklit etmiyoruz; bu hem etik değil hem de hukuki sorun doğurur. Yapay zeka vokallerimizden birini ya da <b>kendi sesini</b> (veya yazılı izni olan birinin sesini) kullanabiliriz.' },

    { k: ['sure', 'kac gun', 'ne zaman', 'teslim', 'yetisir', 'acil', 'hizli', 'ekspres', 'yarin', 'bugun'],
      a: 'Tahmini teslim süreleri:<br>• Mini Şarkı: 1–2 iş günü<br>• Özel Şarkı: 2–4 iş günü<br>• Kendi Sesinle: 4–6 iş günü<br>Acilse <b>Ekspres Teslim (+999 ₺)</b> ile 24 saat içinde öncelikli üretim yapıyoruz. ⚡' },

    { k: ['odeme', 'havale', 'eft', 'kart', 'taksit', 'iban', 'nasil oder', 'kredi'],
      a: 'Paket ve teslim tarihin netleştikten sonra ödeme bilgilerini müşteri temsilcimiz iletir; ödeme havale/EFT ile yapılır ve üretim ödeme teyidinden sonra başlar. <a href="odeme-ve-iade.html">Ödeme &amp; İade Politikası →</a>' },

    { k: ['iade', 'iptal', 'vazgec', 'geri al', 'paramı'],
      a: 'Üretime (söz yazımı dahil) hiç başlanmadan iptal edersen ödemen iade edilir. Üretim başladıktan sonraki talepler, çalışmanın aşamasına göre değerlendirilir. Detaylar <a href="odeme-ve-iade.html">Ödeme &amp; İade</a> sayfasında.' },

    { k: ['revizyon', 'degisiklik', 'begenmez', 'begenmedim', 'duzelt', 'degistir'],
      a: 'Her pakette revizyon hakkın var: Mini 1, Özel Şarkı 2, Kendi Sesinle 3. Önce sözleri onayına sunuyoruz, sonra önizlemeyi dinletiyoruz; söz, vokal tonu, tempo gibi düzeltmeleri bu hak kapsamında yapıyoruz. Ek revizyon 499 ₺.' },

    { k: ['spotify', 'youtube', 'apple music', 'yayinla', 'yayin', 'telif', 'hakki', 'haklar', 'ticari', 'reklam'],
      a: 'Şarkını kişisel olarak ve sosyal medyada dilediğin gibi kullanabilirsin. Dijital platformlarda yayın ve ticari kullanım için koşulları proje başında net şekilde anlatıyoruz. İstersen <b>Dijital Yayın Desteği (1.499 ₺)</b> ile Spotify, Apple Music ve YouTube Music yüklemesini biz yaparız.' },

    { k: ['ornek', 'dinle', 'dinlet', 'portfoy', 'daha once', 'yaptiginiz'],
      a: 'Örnek şarkılarımızı <a href="ornekler.html">Örnekler</a> sayfasında bulabilirsin. Belirli bir türde örnek istersen WhatsApp\'tan hemen dinletelim. 🎧<br>' + WA_BTN('Merhaba, örnek şarkılarınızı dinlemek istiyorum.', 'Örnek dinlemek istiyorum') },

    { k: ['siparis', 'nasil yaptir', 'yaptirmak', 'basla', 'nasil calis', 'surec', 'adim'],
      a: 'Çok kolay! 4 adımda şarkın hazır:<br>1) Hikayeni anlat<br>2) Söz ve plan onayı<br>3) Üretim ve önizleme<br>4) Teslim<br><a href="siparis.html">Sipariş formunu doldur →</a> ya da doğrudan WhatsApp\'tan yaz.' },

    { k: ['tur', 'arabesk', 'rap', 'pop', 'turku', 'rock', 'slow', 'elektronik', 'akustik', 'halay', 'oyun havasi', 'tarz'],
      a: 'Pop, rap, arabesk, türkü, slow, rock, elektronik, akustik… Hangi tarzı seversen o türde üretebiliriz. Emin değilsen hikayene en uygun türü biz önerelim. 🎶' },

    { k: ['dogum gunu', 'sevgili', 'yil donumu', 'evlilik', 'teklif', 'dugun', 'nisan', 'hediye', 'surpriz', 'anne', 'baba', 'mezuniyet'],
      a: 'Harika bir fikir! 💜 Özel günler için en çok <b>Özel Şarkı</b> paketi tercih ediliyor; kısa bir sürpriz için <b>Mini Şarkı</b> da çok güzel olur. İsimleri, ortak anılarınızı ve hissettirmek istediğin duyguyu anlatman yeterli. <a href="siparis.html">Şarkını tasarla →</a>' },

    { k: ['soz', 'sozler', 'sarki sozu', 'sozlerimi', 'kendi sozum', 'beste'],
      a: 'Sözleri hikayene göre biz yazıyoruz; istersen kendi sözlerini de kullanabiliriz. Sözler, beste aşamasından önce mutlaka onayına sunulur. ✍️' },

    { k: ['format', 'mp3', 'wav', 'dosya', 'indir', 'kalite'],
      a: 'Mini pakette MP3 (320 kbps), Özel Şarkı ve Kendi Sesinle paketlerinde MP3 + WAV teslim ediyoruz. Şarkın sana özel bir indirme bağlantısıyla gelir.' },

    { k: ['jingle', 'kurumsal', 'firma', 'isletme', 'marka', 'toplu'],
      a: 'İşletmen için jingle, reklam müziği veya toplu şarkı projelerinde sana özel teklif hazırlıyoruz.<br>' + WA_BTN('Merhaba, kurumsal / jingle projesi için teklif almak istiyorum.', 'Kurumsal teklif iste') },

    { k: ['nerede', 'adres', 'sehir', 'yurt disi', 'online', 'gelmem'],
      a: 'Merkezimiz Akyazı, Sakarya\'da. Tüm süreç online ilerliyor; Türkiye\'nin 81 iline ve yurt dışına hizmet veriyoruz. Bir yere gelmene gerek yok. 🌍' },

    { k: ['yapay zeka', 'ai', 'robot', 'gercek mi', 'insan mi'],
      a: 'Beste ve vokal üretiminde yapay zeka kullanıyoruz; sözleri yazan, üretimi yönlendiren ve mix-mastering ile son dokunuşu yapan ise ekibimiz. Sonuç, stüdyo kalitesinde sana özel bir şarkı.' },

    { k: ['iletisim', 'telefon', 'numara', 'whatsapp', 'temsilci', 'insanla', 'yetkili', 'ara'],
      a: 'Müşteri temsilcimize her gün 09:00 – 24:00 arasında ulaşabilirsin. 📞 <a href="tel:+905331510419">0533 151 04 19</a><br>' + WA_BTN('Merhaba, POV müşteri temsilcisi ile görüşmek istiyorum.') },

    { k: ['tesekkur', 'sagol', 'sag ol', 'eyvallah', 'tamam', 'super', 'harika'],
      a: 'Rica ederim! 💜 Başka bir sorun olursa buradayım. Şarkına başlamak istediğinde <a href="siparis.html">sipariş formu</a> seni bekliyor.' }
  ];

  var FALLBACK = 'Bu konuda en doğru bilgiyi müşteri temsilcimiz verebilir. 😊 Paketler, süre, kendi sesinle şarkı veya ödeme hakkında da sorabilirsin.<br>' + WA_BTN('Merhaba, bir sorum var:');
  var CHIPS = ['Paketler ve fiyatlar', 'Kendi sesimle şarkı', 'Ne kadar sürede teslim?', 'Nasıl sipariş veririm?'];

  /* ---------------- Yardımcılar ---------------- */
  var norm = function (s) {
    return (' ' + String(s).toLocaleLowerCase('tr-TR') + ' ')
      .replace(/ı/g, 'i').replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ş/g, 's').replace(/ö/g, 'o').replace(/ç/g, 'c').replace(/â/g, 'a').replace(/î/g, 'i').replace(/û/g, 'u')
      .replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ');
  };
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  };
  function answer(q) {
    var t = norm(q), best = null, score = 0;
    BILGI.forEach(function (item) {
      var s = 0;
      item.k.forEach(function (kw) {
        var n = norm(kw).trim();
        if (!n) return;
        // Kısa kelimeler tam kelime, uzunlar kelime başı olarak eşleşir (ör. "fiyat" → "fiyatları")
        var hit = n.length <= 3 ? t.indexOf(' ' + n + ' ') !== -1 : t.indexOf(' ' + n) !== -1;
        if (hit) s += n.length;
      });
      if (s > score) { score = s; best = item; }
    });
    return best ? best.a : FALLBACK;
  }

  /* ---------------- Depolama ---------------- */
  var KEY = 'pov-asistan-v1';
  var store = { open: false, msgs: [] };
  try { var saved = JSON.parse(localStorage.getItem(KEY) || 'null'); if (saved && Array.isArray(saved.msgs)) store = saved; } catch (e) {}
  var persist = function () { try { store.msgs = store.msgs.slice(-40); localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} };

  /* ---------------- Stil ---------------- */
  var css = '' +
    '.pa-launch{position:fixed;right:26px;bottom:94px;z-index:995;display:flex;align-items:center;gap:10px;padding:8px 16px 8px 8px;border-radius:999px;border:1px solid rgba(160,150,255,.28);background:rgba(10,8,24,.88);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);color:#fff;cursor:pointer;box-shadow:0 14px 34px -12px rgba(124,58,237,.7);transition:transform .3s cubic-bezier(.2,.8,.2,1),opacity .3s;font-family:Sora,system-ui,sans-serif}' +
    '.pa-launch:hover{transform:translateY(-3px)}' +
    '.pa-launch.hide{opacity:0;pointer-events:none;transform:translateY(10px)}' +
    '.pa-orb{width:36px;height:36px;border-radius:50%;flex:none;background:radial-gradient(circle at 35% 30%,#fff 0,#c4b5fd 22%,#7c3aed 55%,#1e1b4b 100%);box-shadow:0 0 18px rgba(168,85,247,.7),inset 0 0 8px rgba(0,0,0,.4);position:relative}' +
    '.pa-orb::after{content:"";position:absolute;inset:-4px;border-radius:50%;border:1px solid rgba(168,85,247,.6);animation:paRing 2.4s ease-out infinite}' +
    '@keyframes paRing{0%{transform:scale(.9);opacity:.9}100%{transform:scale(1.35);opacity:0}}' +
    '.pa-launch b{display:block;font-size:12.5px;font-weight:700;line-height:1.2;text-align:left}' +
    '.pa-launch small{display:flex;align-items:center;gap:5px;font-size:10.5px;color:#9ea3c7;line-height:1.2}' +
    '.pa-launch small i{width:6px;height:6px;border-radius:50%;background:#34d399}' +
    '.pa-teaser{position:fixed;right:26px;bottom:150px;z-index:995;max-width:250px;padding:13px 34px 13px 15px;border-radius:16px 16px 4px 16px;background:#fff;color:#14112b;font:500 13px/1.45 Sora,system-ui,sans-serif;box-shadow:0 18px 40px -12px rgba(0,0,0,.6);animation:paIn .5s cubic-bezier(.2,.8,.2,1)}' +
    '.pa-teaser button{position:absolute;top:6px;right:8px;border:0;background:none;color:#6b6f93;cursor:pointer;font-size:16px;line-height:1}' +
    '.pa-panel{position:fixed;right:26px;bottom:26px;z-index:1002;width:380px;max-width:calc(100vw - 24px);height:600px;max-height:calc(100vh - 40px);display:flex;flex-direction:column;border-radius:22px;overflow:hidden;background:#0a0818;border:1px solid rgba(160,150,255,.22);box-shadow:0 30px 80px -20px rgba(0,0,0,.8),0 0 0 1px rgba(168,85,247,.08);font-family:Sora,system-ui,sans-serif;color:#eef0ff;animation:paIn .4s cubic-bezier(.2,.8,.2,1)}' +
    '.pa-panel[hidden]{display:none}' +
    '@keyframes paIn{from{opacity:0;transform:translateY(16px) scale(.98)}to{opacity:1;transform:none}}' +
    '.pa-head{display:flex;align-items:center;gap:12px;padding:14px 14px 14px 16px;border-bottom:1px solid rgba(160,150,255,.14);background:linear-gradient(120deg,rgba(168,85,247,.16),rgba(59,130,246,.1))}' +
    '.pa-head .pa-orb{width:38px;height:38px}' +
    '.pa-head b{font-size:14.5px;display:flex;align-items:center;gap:6px}' +
    '.pa-head b span{font-family:"JetBrains Mono",monospace;font-size:9px;letter-spacing:1px;padding:2px 6px;border-radius:5px;background:rgba(34,211,238,.15);color:#67e8f9}' +
    '.pa-head small{display:flex;align-items:center;gap:6px;font-size:11px;color:#9ea3c7}' +
    '.pa-head small i{width:6px;height:6px;border-radius:50%;background:#34d399}' +
    '.pa-head .pa-tools{margin-left:auto;display:flex;gap:4px}' +
    '.pa-head .pa-tools button{width:34px;height:34px;border-radius:10px;border:0;background:transparent;color:#c9cbe8;cursor:pointer;display:grid;place-items:center}' +
    '.pa-head .pa-tools button:hover{background:rgba(255,255,255,.08);color:#fff}' +
    '.pa-head .pa-tools svg{width:17px;height:17px}' +
    '.pa-body{flex:1;overflow-y:auto;padding:18px 16px;display:flex;flex-direction:column;gap:12px;scroll-behavior:smooth}' +
    '.pa-body::-webkit-scrollbar{width:5px}.pa-body::-webkit-scrollbar-thumb{background:rgba(160,150,255,.3);border-radius:5px}' +
    '.pa-msg{max-width:86%;padding:11px 14px;border-radius:16px;font-size:13.5px;line-height:1.55;word-wrap:break-word;animation:paIn .3s ease}' +
    '.pa-msg.bot{align-self:flex-start;background:rgba(139,92,246,.1);border:1px solid rgba(160,150,255,.16);border-bottom-left-radius:5px}' +
    '.pa-msg.me{align-self:flex-end;background:linear-gradient(120deg,#8b5cf6,#3b82f6);color:#fff;border-bottom-right-radius:5px}' +
    '.pa-msg a{color:#c4b5fd;font-weight:600}' +
    '.pa-msg a.pa-wa{display:inline-block;margin-top:9px;padding:8px 13px;border-radius:999px;background:#16a34a;color:#fff;text-decoration:none;font-size:12.5px}' +
    '.pa-typing{align-self:flex-start;display:flex;gap:4px;padding:14px 16px;border-radius:16px;background:rgba(139,92,246,.1);border:1px solid rgba(160,150,255,.16)}' +
    '.pa-typing i{width:6px;height:6px;border-radius:50%;background:#c4b5fd;animation:paDot 1s infinite}' +
    '.pa-typing i:nth-child(2){animation-delay:.15s}.pa-typing i:nth-child(3){animation-delay:.3s}' +
    '@keyframes paDot{0%,100%{opacity:.3;transform:translateY(0)}50%{opacity:1;transform:translateY(-3px)}}' +
    '.pa-welcome{text-align:center;padding:16px 8px 4px}' +
    '.pa-welcome .pa-orb{width:64px;height:64px;margin:0 auto 14px}' +
    '.pa-welcome h4{font-size:16px;margin-bottom:6px}' +
    '.pa-welcome p{font-size:12.5px;color:#9ea3c7;line-height:1.55}' +
    '.pa-chips{display:flex;flex-wrap:wrap;gap:7px;justify-content:center;padding:4px 0}' +
    '.pa-chips button{border:1px solid rgba(160,150,255,.28);background:rgba(10,8,24,.6);color:#e4e6ff;padding:8px 12px;border-radius:999px;font:600 12px Sora,system-ui,sans-serif;cursor:pointer;transition:all .2s}' +
    '.pa-chips button:hover{border-color:#a855f7;background:rgba(139,92,246,.16)}' +
    '.pa-foot{padding:12px;border-top:1px solid rgba(160,150,255,.14);background:rgba(5,4,13,.6)}' +
    '.pa-form{display:flex;gap:8px;align-items:center;padding:5px 5px 5px 14px;border-radius:999px;border:1px solid rgba(160,150,255,.24);background:rgba(10,8,24,.9)}' +
    '.pa-form:focus-within{border-color:#8b5cf6;box-shadow:0 0 0 3px rgba(139,92,246,.2)}' +
    '.pa-form input{flex:1;min-width:0;border:0;outline:0;background:transparent;color:#fff;font:14px Sora,system-ui,sans-serif;padding:8px 0}' +
    '.pa-form button{width:38px;height:38px;border-radius:50%;border:0;cursor:pointer;background:linear-gradient(120deg,#a855f7,#3b82f6);color:#fff;display:grid;place-items:center;flex:none}' +
    '.pa-form button:disabled{opacity:.4;cursor:default}' +
    '.pa-form button svg{width:16px;height:16px}' +
    '.pa-note{text-align:center;font-size:10.5px;color:#6b6f93;margin-top:8px}' +
    '@media (max-width:768px){.pa-launch{right:14px;bottom:88px;padding:6px}.pa-launch .pa-txt{display:none}.pa-teaser{right:14px;bottom:142px}' +
    '.pa-panel{right:0;left:0;bottom:0;width:100%;max-width:100%;height:100%;max-height:100%;border-radius:0;border:0;z-index:10000}}' +
    '@media (prefers-reduced-motion:reduce){.pa-orb::after,.pa-typing i{animation:none}}';
  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  /* ---------------- DOM ---------------- */
  var SEND = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
  var CLOSE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  var RESET = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>';

  var launch = document.createElement('button');
  launch.type = 'button';
  launch.className = 'pa-launch';
  launch.setAttribute('aria-label', 'POV Asistan sohbetini aç');
  launch.innerHTML = '<span class="pa-orb" aria-hidden="true"></span><span class="pa-txt"><b>POV Asistan</b><small><i></i>Sorularını yanıtlar</small></span>';

  var panel = document.createElement('section');
  panel.className = 'pa-panel';
  panel.hidden = true;
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', 'POV Asistan');
  panel.innerHTML =
    '<div class="pa-head"><span class="pa-orb" aria-hidden="true"></span><div><b>POV Asistan <span>AI</span></b><small><i></i>Çevrimiçi · hemen yanıtlar</small></div>' +
    '<div class="pa-tools"><button type="button" class="pa-reset" aria-label="Sohbeti sıfırla" title="Sohbeti sıfırla">' + RESET + '</button>' +
    '<button type="button" class="pa-close" aria-label="Kapat" title="Kapat">' + CLOSE + '</button></div></div>' +
    '<div class="pa-body" aria-live="polite"></div>' +
    '<div class="pa-foot"><form class="pa-form"><input type="text" maxlength="300" placeholder="Bir şey sor…" aria-label="Mesajın"><button type="submit" aria-label="Gönder" disabled>' + SEND + '</button></form>' +
    '<div class="pa-note">Otomatik asistan · Kesin bilgi için temsilcimize danışın</div></div>';

  document.body.appendChild(launch);
  document.body.appendChild(panel);

  var body = panel.querySelector('.pa-body');
  var formEl = panel.querySelector('.pa-form');
  var input = formEl.querySelector('input');
  var sendBtn = formEl.querySelector('button');
  var busy = false;

  function welcome() {
    var w = document.createElement('div');
    w.className = 'pa-welcome';
    w.innerHTML = '<div class="pa-orb" aria-hidden="true"></div><h4>Merhaba, ben POV Asistan</h4><p>Şarkı paketleri, fiyatlar, kendi sesinle şarkı ve sipariş süreci hakkında her şeyi sorabilirsin.</p>';
    body.appendChild(w);
    var c = document.createElement('div');
    c.className = 'pa-chips';
    CHIPS.forEach(function (t) {
      var b = document.createElement('button');
      b.type = 'button'; b.textContent = t;
      b.addEventListener('click', function () { ask(t); });
      c.appendChild(b);
    });
    body.appendChild(c);
  }
  function bubble(who, html) {
    var m = document.createElement('div');
    m.className = 'pa-msg ' + who;
    m.innerHTML = html;
    body.appendChild(m);
    body.scrollTop = body.scrollHeight;
  }
  function render() {
    body.innerHTML = '';
    welcome();
    store.msgs.forEach(function (m) { bubble(m.w, m.h); });
  }
  function ask(text) {
    text = String(text || '').trim();
    if (!text || busy) return;
    busy = true;
    var mine = esc(text);
    bubble('me', mine);
    store.msgs.push({ w: 'me', h: mine });
    persist();
    var ty = document.createElement('div');
    ty.className = 'pa-typing';
    ty.innerHTML = '<i></i><i></i><i></i>';
    body.appendChild(ty);
    body.scrollTop = body.scrollHeight;
    var a = answer(text);
    setTimeout(function () {
      ty.remove();
      bubble('bot', a);
      store.msgs.push({ w: 'bot', h: a });
      persist();
      busy = false;
    }, 550 + Math.min(900, a.length * 3));
  }
  function openPanel() {
    panel.hidden = false;
    launch.classList.add('hide');
    removeTeaser();
    store.open = true; persist();
    body.scrollTop = body.scrollHeight;
    if (window.matchMedia('(min-width: 769px)').matches) setTimeout(function () { input.focus(); }, 60);
  }
  function closePanel() {
    panel.hidden = true;
    launch.classList.remove('hide');
    store.open = false; persist();
    launch.focus();
  }

  launch.addEventListener('click', openPanel);
  panel.querySelector('.pa-close').addEventListener('click', closePanel);
  panel.querySelector('.pa-reset').addEventListener('click', function () { store.msgs = []; persist(); render(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) closePanel(); });
  input.addEventListener('input', function () { sendBtn.disabled = !input.value.trim(); });
  formEl.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = input.value;
    input.value = ''; sendBtn.disabled = true;
    ask(v);
  });

  render();
  if (store.open && window.matchMedia('(min-width: 769px)').matches) openPanel();

  /* ---------------- Karşılama balonu (oturumda bir kez) ---------------- */
  var teaser = null;
  function removeTeaser() { if (teaser) { teaser.remove(); teaser = null; } }
  var seen = false;
  try { seen = sessionStorage.getItem('pov-teaser') === '1'; } catch (e) {}
  if (!seen && !store.open && !store.msgs.length) {
    setTimeout(function () {
      if (!panel.hidden) return;
      teaser = document.createElement('div');
      teaser.className = 'pa-teaser';
      teaser.setAttribute('role', 'status');
      teaser.innerHTML = 'Merhaba! 👋 Şarkın için paket ya da fiyat hakkında merak ettiğin bir şey var mı?<button type="button" aria-label="Kapat">×</button>';
      teaser.addEventListener('click', function (e) { if (e.target.tagName === 'BUTTON') { removeTeaser(); } else { openPanel(); } });
      teaser.style.cursor = 'pointer';
      document.body.appendChild(teaser);
      try { sessionStorage.setItem('pov-teaser', '1'); } catch (e) {}
      setTimeout(removeTeaser, 12000);
    }, 7000);
  }
})();
