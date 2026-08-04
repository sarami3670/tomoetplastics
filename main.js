const header = `
<header class="header"><div class="shell header-inner">
  <a href="index.html" class="logo official-logo" aria-label="巴工業 ホーム"><img src="assets/images/logo.jpg" alt="Tomoet Plastics"><span>巴工業株式会社</span></a>
  <nav class="desktop-nav" aria-label="メインナビゲーション"><a href="products.html">製品案内</a><a href="index.html#strengths">私たちの強み</a><a href="news.html">お知らせ</a><a href="about.html">会社情報</a></nav>
  <div class="header-actions"><a class="shop-link" href="https://tomoetplastics.stores.jp" target="_blank" rel="noreferrer">ONLINE SHOP ↗</a><a class="contact-link" href="contact.html">お問い合わせ <span>→</span></a></div>
  <details class="mobile-menu"><summary aria-label="メニュー"><i></i><i></i><i></i></summary><nav><a href="products.html">製品案内</a><a href="index.html#strengths">私たちの強み</a><a href="news.html">お知らせ</a><a href="about.html">会社情報</a><a href="contact.html">お問い合わせ</a></nav></details>
</div></header>`;

const footer = `
<footer><div class="shell footer-top"><a href="index.html" class="logo footer-logo"><span class="logo-symbol">T</span><span><strong>巴工業株式会社</strong><small>TOMOET PLASTICS CORP.</small></span></a><nav><a href="products.html">製品案内</a><a href="index.html#strengths">私たちの強み</a><a href="news.html">お知らせ</a><a href="about.html">会社情報</a><a href="contact.html">お問い合わせ</a></nav><a class="shop-footer" href="https://tomoetplastics.stores.jp" target="_blank" rel="noreferrer">ONLINE SHOP ↗</a></div><div class="shell footer-bottom"><address>〒386-0151 長野県上田市芳田1817-1　TEL 0268-35-1212</address><p>© TOMOET PLASTICS CORP.</p></div></footer>`;

document.querySelectorAll("[data-site-header]").forEach((node) => { node.outerHTML = header; });
document.querySelectorAll("[data-site-footer]").forEach((node) => { node.outerHTML = footer; });

document.querySelectorAll(".mobile-menu nav a").forEach((link) => {
  link.addEventListener("click", () => link.closest("details")?.removeAttribute("open"));
});

