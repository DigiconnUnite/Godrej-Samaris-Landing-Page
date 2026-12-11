# Google Sheets setup

The website sends enquiries to `/api/leads`. `server.js` forwards them to this Apps Script endpoint using server-side secrets.

## Configure the spreadsheet

1. Create or open the target spreadsheet. Name its tab `Sheet1`.
2. Put these headers in row 1, one per column: `Timestamp`, `name`, `phone`, `interest`, `message`, `email`, `Consent`, `Consent Recorded At`, `Page URL`, `Source`. The script adds the `email` header if it is missing.
3. From the spreadsheet, open **Extensions > Apps Script**. Replace the editor contents with `Code.gs` from this folder and save.
4. Run `initialSetup` and approve the requested access. This connects the script to the open spreadsheet.
5. In **Project Settings > Script Properties**, add `GOOGLE_FORM_SECRET` with the same value used by the server. Keep it private.
6. Choose **Deploy > Manage deployments**, edit the web app deployment, select **New version**, and deploy. Set **Execute as** to your account and access to **Anyone**. Copy the web app URL ending in `/exec` into the server's `GOOGLE_SCRIPT_URL` setting.

## Run locally

Use Node.js 18 or newer. Set `GOOGLE_SCRIPT_URL` and `GOOGLE_FORM_SECRET` in `.env`, then run `npm start` and open `http://localhost:3000`. Do not open `index.html` directly. Visit the Apps Script `/exec` URL; it should report that the lead endpoint is ready. Submit a test enquiry and confirm the new row appears in `Sheet1`.

## Production

Set both environment variables in your hosting provider's server settings. Do not upload `.env` or expose either value in browser code. Keep the spreadsheet private and share it only with people who should receive leads. Never share Google account passwords.
