# Google Sheet lead capture — setup (one time, ~3 minutes)

Every time someone submits the booking form, a new row is added to your Google
Sheet **and** WhatsApp opens with their details. This guide connects the two.

## 1. Create the sheet

1. Go to <https://sheets.new> (signed in with the salon's Google account).
2. Rename it something like **"Babs Salon Leads"**. You don't need to add any
   columns — the script creates them automatically.

## 2. Add the script

1. In the sheet, click **Extensions → Apps Script**.
2. Delete whatever is in the editor, then paste the entire contents of
   [`Code.gs`](./Code.gs) from this folder.
3. Click the **Save** icon (💾).

## 3. Deploy as a Web App

1. Click **Deploy → New deployment**.
2. Click the gear icon ⚙ next to "Select type" and choose **Web app**.
3. Set:
   - **Description:** `Babs lead capture` (anything)
   - **Execute as:** **Me**
   - **Who has access:** **Anyone**
4. Click **Deploy**.
5. Click **Authorize access**, pick the Google account, and allow the
   permissions. (You may see a "Google hasn't verified this app" screen — click
   **Advanced → Go to … (unsafe)**. It's your own script, so this is expected.)
6. Copy the **Web app URL**. It looks like:
   `https://script.google.com/macros/s/AKfy…long…/exec`

> Tip: open that URL in a browser — it should say
> "Babs Salon lead endpoint is live."

## 4. Connect it to the website

Pick **one** of these:

- **Easiest:** open `src/lib/siteConfig.ts` and paste the URL into
  `sheetEndpoint: ""` → `sheetEndpoint: "https://script.google.com/.../exec"`.
- **Recommended on Vercel:** add an environment variable
  `NEXT_PUBLIC_LEAD_SHEET_URL` = the web app URL (Project → Settings →
  Environment Variables), then redeploy. (This takes priority over the config
  value.)

That's it. Submit a test booking on the site and watch a row appear in the
**Leads** tab.

## Updating the script later

If you edit `Code.gs`, you must **Deploy → Manage deployments → edit (✏) → New
version → Deploy** for changes to take effect. The URL stays the same.

## Notes

- Submissions are sent fire-and-forget with `mode: "no-cors"`, so the website
  never waits on Google — WhatsApp always opens instantly.
- Because of `no-cors`, the browser can't read the script's response; that's
  fine, the row is still written.
- The endpoint is public by design (the browser calls it directly). It only
  accepts data and appends rows — it never returns your sheet's contents.
