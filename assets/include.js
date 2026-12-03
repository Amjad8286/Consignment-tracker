/* Loads the shared header/footer, then loads the page's other scripts.
   Usage in every page (this is the ONLY script tag needed):
     <script src="assets/include.js" data-scripts="site.js"></script>
   index.html (tracker page):
     <script src="assets/include.js" data-scripts="site.js,tracker.js"></script>
   Placeholders:  <div data-include="/header.html"></div>  and  <div data-include="/footer.html"></div>
   Needs a web server (node server.js, Live Server, Netlify). It does not work from file://. */
(function () {
  'use strict';

  var self = document.currentScript;
  var list = ((self && self.getAttribute('data-scripts')) || 'site.js')
    .split(',').map(function (s) { return s.trim(); }).filter(Boolean);
  var base = self && self.src ? self.src.replace(/[^\/]*$/, '') : 'assets/';

  function markCurrentPage() {
    var here = location.pathname.replace(/index\.html$/, '').replace(/\/$/, '') || '/';
    document.querySelectorAll('.nav-list a[href]').forEach(function (a) {
      if (a.hash || a.origin !== location.origin) return;
      var p = a.pathname.replace(/index\.html$/, '').replace(/\/$/, '') || '/';
      if (p === here) a.setAttribute('aria-current', 'page');
    });
  }

  function loadScript(name) {
    return new Promise(function (resolve) {
      var s = document.createElement('script');
      s.src = base + name;
      s.onload = resolve;
      s.onerror = function () { console.error('Script failed to load:', name); resolve(); };
      document.body.appendChild(s);
    });
  }

  var slots = Array.prototype.slice.call(document.querySelectorAll('[data-include]'));
  var jobs = slots.map(function (el) {
    return fetch(el.getAttribute('data-include'))
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
      .then(function (html) { el.innerHTML = html; })
      .catch(function (err) { console.error('Include failed:', el.getAttribute('data-include'), err); });
  });

  Promise.all(jobs).then(function () {
    var y = document.getElementById('year');
    if (y) y.textContent = new Date().getFullYear();
    markCurrentPage();

    // load scripts one after another, in the order written in data-scripts
    return list.reduce(function (chain, name) {
      return chain.then(function () { return loadScript(name); });
    }, Promise.resolve());
  }).then(function () {
    // Scripts loaded late miss the browser's DOMContentLoaded; replay it for their listeners.
    if (document.readyState !== 'loading') {
      document.dispatchEvent(new Event('DOMContentLoaded', { bubbles: true }));
    }
    document.dispatchEvent(new CustomEvent('includes:loaded'));
  });
})();
