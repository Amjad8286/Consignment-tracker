/* AWB Tracker: the site footer, shared by every page.
   Edit the footer here and nowhere else. Its styles are in footer.css.

   Each page loads this right after </main>: <script src="assets/footer.js"></script>
   It writes the footer where that tag is. Like header.js, it must run in place (no defer, async or
   type="module"). */
(() => {
  'use strict';

  const page = location.pathname.split('/').pop().replace(/\.html$/, '') || 'index';
  const current = (name) => (page === name ? ' aria-current="page"' : '');

  document.currentScript.insertAdjacentHTML('beforebegin', `
<footer class="site-footer">
  <div class="wrap">
    <div class="foot-cols">
      <div>
        <h2 class="foot-title">Tirupati Courier Services Pvt. Ltd.</h2>
        <p>Follow your shipment from booking to delivery. Enter the 12-digit AWB number from your booking receipt to see its route, current status and full tracking history.</p>
        <p>Details are shown as recorded in the courier’s tracking system. If a status looks out of date, use Refresh or check again a little later.</p>
      </div>
      <div>
        <h2 class="foot-title">Need help?</h2>
        <p>For any query about a shipment, contact the help desk number shown with your tracking result, or visit <a href="https://www.shreetirupaticourier.net" target="_blank" rel="noopener noreferrer">shreetirupaticourier.net</a>.</p>
      </div>
    </div>
    <nav class="foot-nav" aria-label="Footer">
      <ul class="foot-links">
        <li><a href="about.html"${current('about')}>About Us</a></li>
        <li><a href="contact.html"${current('contact')}>Contact Us</a></li>
        <li><a href="disclaimer.html"${current('disclaimer')}>Disclaimer</a></li>
        <li><a href="privacy-policy.html"${current('privacy-policy')}>Privacy Policy</a></li>
        <li><a href="terms-and-conditions.html"${current('terms-and-conditions')}>Terms &amp; Conditions</a></li>
      </ul>
    </nav>
    <div class="foot-bottom">
      <span>&copy; <span id="year">${new Date().getFullYear()}</span> Tirupati Courier Services Pvt. Ltd. All rights reserved.</span>
      <a href="#top">Back to top</a>
    </div>
  </div>
</footer>
`);
})();
