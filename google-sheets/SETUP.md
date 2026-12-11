# Google Sheets setup

The website sends enquiries to `api/leads.php`, which forwards them to this Apps Script endpoint using server-side secrets.

## Configure the spreadsheet

1. Create or open the target spreadsheet. Name its tab `Sheet1`.
2. Put these headers in row 1, one per column: `Timestamp`, `name`, `phone`, `interest`, `message`, `email`, `Consent`, `Consent Recorded At`, `Page URL`, `Source`. The script adds the `email` header if it is missing.
3. From the spreadsheet, open **Extensions > Apps Script**. Replace the editor contents with `Code.gs` from this folder and save.
4. Run `initialSetup` and approve the requested access. This connects the script to the open spreadsheet.
5. In **Project Settings > Script Properties**, add `GOOGLE_FORM_SECRET` with the same value used by the server. Keep it private.
6. Choose **Deploy > Manage deployments**, edit the web app deployment, select **New version**, and deploy. Set **Execute as** to your account and access to **Anyone**. Copy the web app URL ending in `/exec` into `GOOGLE_SCRIPT_URL` in `api/config.php`.

## Server settings

Copy `api/config.example.php` to `api/config.php` and fill in `GOOGLE_SCRIPT_URL` and `GOOGLE_FORM_SECRET`. PHP never sends this file's contents to visitors. Do not commit it.

## Run locally

Use PHP 7.4 or newer with the `curl` and `mbstring` extensions. Run `php -S localhost:3000` in the project folder and open `http://localhost:3000`. Do not open `index.html` directly. Visit the Apps Script `/exec` URL; it should report that the lead endpoint is ready. Submit a test enquiry and confirm the new row appears in `Sheet1`.

On Windows, if the log shows `unable to get local issuer certificate`, set `curl.cainfo` in `php.ini` to a CA bundle file (https://curl.se/docs/caextract.html). Linux hosting does not need this.

Keep the spreadsheet private and share it only with people who should receive leads. Never share Google account passwords.
