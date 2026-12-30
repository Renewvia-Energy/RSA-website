// Cookie consent banner. Stores the visitor's choice so the banner shows once.
// The site sets no non-essential cookies itself; the choice is recorded so any
// future analytics or embeds can check it before loading:
//   window.rsaCookieConsent()  ->  "accepted" | "rejected" | null
(function () {
	var KEY = 'rsa-cookie-consent';
	var POLICY_URL = ''; // set to 'privacy.html' once the Privacy Policy is approved

	function read() {
		try { return window.localStorage.getItem(KEY); } catch (e) { return null; }
	}
	function save(value) {
		try { window.localStorage.setItem(KEY, value); } catch (e) { /* storage unavailable */ }
	}
	window.rsaCookieConsent = read;

	function build() {
		if (read()) return;
		var bar = document.createElement('div');
		bar.className = 'cookie-banner';
		bar.setAttribute('role', 'region');
		bar.setAttribute('aria-label', 'Cookie notice');
		var text = 'We use cookies to run this site and, with your permission, to understand how it\u2019s used. You can accept or reject non-essential cookies.';
		var link = POLICY_URL ? ' <a href="' + POLICY_URL + '">Privacy Policy</a>' : '';
		bar.innerHTML =
			'<p class="cookie-banner-text">' + text + link + '</p>' +
			'<div class="cookie-banner-actions">' +
				'<button type="button" class="cookie-btn cookie-reject">Reject</button>' +
				'<button type="button" class="cookie-btn cookie-accept">Accept</button>' +
			'</div>';
		function choose(value) {
			save(value);
			bar.parentNode && bar.parentNode.removeChild(bar);
		}
		bar.querySelector('.cookie-accept').addEventListener('click', function () { choose('accepted'); });
		bar.querySelector('.cookie-reject').addEventListener('click', function () { choose('rejected'); });
		document.body.appendChild(bar);
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', build);
	} else {
		build();
	}
})();
