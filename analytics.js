// アクセス解析（Google Analytics 4）
// GA4 の「測定 ID」（G- で始まる文字列）を下に入れると計測が始まります。
// 空のままなら何も読み込まず、何も送信しません。
const GA_MEASUREMENT_ID = "G-DZXCBM43KX";

(function () {
  if (!GA_MEASUREMENT_ID) return;

  const s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_MEASUREMENT_ID;
  document.head.appendChild(s);

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag("js", new Date());
  gtag("config", GA_MEASUREMENT_ID);

  // リンクのクリックを「link_click」イベントとして記録する。
  // どのセクション（hero / about / credentials / training / talks / links / footer）の、
  // どのリンクが押されたかが分かる。
  document.addEventListener("click", function (e) {
    const a = e.target.closest("a[href]");
    if (!a) return;

    const section = a.closest("section");
    const area = section
      ? (section.getAttribute("aria-labelledby") || "section")
      : a.closest("header") ? "hero"
      : a.closest("footer") ? "footer"
      : "other";

    const href = a.getAttribute("href");
    const type = href.startsWith("mailto:") ? "email"
      : a.classList.contains("button") ? "cta"
      : "link";

    gtag("event", "link_click", {
      link_type: type,
      link_area: area,
      link_url: href,
      link_text: (a.textContent.trim() || a.querySelector("img")?.alt || "").slice(0, 100),
    });
  });
})();
