/* Analitik NaikGred (26 Nov 2026). Satu fail untuk semua laman dewasa:
   naikgred.com, /anak, /planner, landing.html setiap subjek, halaman /bab/.
   TIDAK dimuat dalam app murid (index.html Jejak TP) - tiada penjejak semasa murid bermain.

   - Google Analytics 4 (G-Y0LFRMKCHB): satu property untuk semua subdomain naikgred.com
     (kuki pada naikgred.com, jadi perjalanan landing -> app dikira satu pelawat).
   - Microsoft Clarity (zjm1br7lpo): rakaman sesi HANYA pada halaman landing dewasa,
     BUKAN pada /bab/ (murid mungkin sampai melalui carian). Input borang disorok.
   Acara GA4: daftar_guru / daftar_keluarga / cuba_demo (klik ke app), klik_whatsapp. */
(function(){
  if (window.__ngAnalitik) return; window.__ngAnalitik = 1;
  if (/bot|crawl|spider|lighthouse/i.test(navigator.userAgent)) return;
  var GA = "G-Y0LFRMKCHB", CL = "zjm1br7lpo";

  var s = document.createElement("script"); s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA; document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function(){ dataLayer.push(arguments); };
  gtag("js", new Date());
  gtag("config", GA, { cookie_domain: "naikgred.com" });

  if (!/^\/bab(\/|$)/.test(location.pathname)) {
    (function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
    t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
    y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script",CL);
  }

  var sudah = {};
  document.addEventListener("click", function(e){
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a) return;
    var u; try { u = new URL(a.href, location.href); } catch(x) { return; }
    if (/wa\.me|whatsapp\.com/.test(u.hostname)) { gtag("event", "klik_whatsapp", { link_url: u.origin + u.pathname }); return; }
    if (!/^jejaktp[a-z]*\.naikgred\.com$/.test(u.hostname)) return;
    if (!/^\/(index\.html)?$/.test(u.pathname)) return;
    var q = u.search;
    var jenis = /[?&]demo=/.test(q) ? "cuba_demo"
      : /[?&]keluarga\b/.test(q) ? "daftar_keluarga"
      : /[?&](daftar|cikgu)\b/.test(q) ? "daftar_guru" : "";
    if (!jenis || sudah[jenis]) return;
    sudah[jenis] = true;
    gtag("event", jenis, { subjek: u.hostname.split(".")[0], dari_halaman: location.hostname + location.pathname });
  }, true);
})();
