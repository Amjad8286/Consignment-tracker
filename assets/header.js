/* AWB Tracker: the site header (skip link, brand and main navigation), shared by every page.
   Edit the header here and nowhere else. Its styles are in header.css.

   Each page loads this as the first thing in <body>: <script src="assets/header.js"></script>
   It writes the header where that tag is, while the page is still being read, so the header is there
   from the first paint and also works from file:// (nothing is fetched). Don't add defer, async or
   type="module": the script has to run in place. */
(() => {
  'use strict';

  // "/about.html" → "about"; "/" (the home page on a server) → "index".
  const page = location.pathname.split('/').pop().replace(/\.html$/, '') || 'index';
  const current = (name) => (page === name ? ' aria-current="page"' : '');
  // On the home page these links stay within the page, so a search on screen (?awb=…) isn't reloaded.
  const home = page === 'index' ? '' : 'index.html';

  document.currentScript.insertAdjacentHTML('beforebegin', `
<a class="skip-link" href="#main">Skip to main content</a>

<header class="site-header" id="top">
  <div class="wrap">
    <a class="brand" href="index.html">
      <span class="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="3.5" cy="9" r="1.5"/><circle cx="14.5" cy="9" r="1.5"/><path d="M5.5 9h7"/></svg>
      </span>
      <span class="brand-text">
        <span class="brand-name">AWB Tracker</span>
        <span class="brand-sub">Tirupati Courier Tracker</span>
      </span>
    </a>
    <nav class="nav" aria-label="Main">
      <ul class="nav-list">
        <li><a href="${home}#search-form">Track</a></li>
        <li><a href="${home}#help">How to use</a></li>
        <li><a href="about.html"${current('about')}>About</a></li>
        <li><a href="contact.html"${current('contact')}>Contact</a></li>
        <li><a class="ext" href="https://www.shreetirupaticourier.net" target="_blank" rel="noopener noreferrer">Courier site</a></li>
      </ul>
    </nav>
  </div>
</header>
`);
})();
