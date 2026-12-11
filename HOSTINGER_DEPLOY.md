# Hostinger deployment

The site uses a Node.js server for `/api/leads`. Deploy it as a Node.js Web App so the Google Apps Script URL and secret stay on the server.

1. In Hostinger hPanel, create a Web App for `godrejsamaris.space` and upload `hostinger-deploy.zip`.
2. Set the entry file to `server.js`. The project requires Node.js 18 or newer and has no build step.
3. Add these environment variables in the app settings, using the values from your local `.env` file:
   - `GOOGLE_SCRIPT_URL`
   - `GOOGLE_FORM_SECRET`
4. Deploy the app, enable HTTPS, and open `https://godrejsamaris.space`.
5. Submit a test enquiry and confirm it appears in the `Sheet1` tab of the configured Google Sheet.

Never upload `.env` or place these secret values in browser code. If your Hostinger plan does not offer Node.js Web Apps, use a plan that supports them or deploy the server on a Hostinger VPS.
