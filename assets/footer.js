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
        <h2 class="foot-title">Tirupati Courier Tracker</h2>
        <p>This website was developed solely to provide convenient tracking for your Shree Tirupati Courier shipments. The single purpose of this AWB Tracker is to allow you to check your delivery status easily.</p>
        <p>If any individual, company, or legal entity has any concerns or issues regarding the domain name or website, please <a href="tirupaticourier.in/contact.html">contact us.</a></p>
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
