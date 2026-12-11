# Hostinger deployment (PHP)

The site is static HTML/CSS/JS plus one PHP endpoint, `api/leads.php`, which keeps the Google Apps Script URL and secret on the server. It runs on any PHP hosting; no Node.js is needed.

1. In Hostinger hPanel, add `godrejsamaris.space` as a normal PHP website (not a Node.js Web App).
2. In File Manager, upload `hostinger-deploy.zip` to `public_html` and extract it there, so that `public_html/index.html` and `public_html/api/leads.php` exist.
3. In `public_html/api`, copy `config.example.php` to `config.php` and fill in `GOOGLE_SCRIPT_URL` and `GOOGLE_FORM_SECRET`.
4. Enable HTTPS and open `https://godrejsamaris.space`.
5. Submit a test enquiry and confirm it appears in the `Sheet1` tab of the configured Google Sheet.

If the form fails, open the browser's developer tools, **Network** tab, submit again and click `leads.php`. The `error` text in its response says what is wrong. A 404 there means the `api` folder was not uploaded.

Never commit `api/config.php` or add it to the zip.
