# Log portfolio visits to a Google Sheet

Each new visit adds one row: time, page, where the visitor came from, device,
language, screen size and time zone. When the visitor leaves or switches tab,
the row's **Seconds on page** is filled in. No IP address, name or cookie is
collected.

## Set up (about 5 minutes)

1. Create a new Google Sheet (any name).
2. In the sheet choose **Extensions > Apps Script**.
3. Delete the starter code and paste in everything from
   `docs/google-sheet-tracker.gs`. Save.
4. Choose **Deploy > New deployment**, click the gear and pick **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Click **Deploy**, approve the permission prompt, and copy the **Web app URL**
   (it ends in `/exec`).
6. Paste that URL into `src/data/tracking.js` as `SHEET_ENDPOINT`, then commit
   and push. GitHub Pages redeploys on its own.

Whenever you change the script later, use **Deploy > Manage deployments >
Edit > New version** so the live URL picks it up.

## Skip your own visits

Open your portfolio once with `?notrack=1` on the end of the address. That
browser stops logging. Use `?notrack=0` to turn it back on. Visits from
`localhost` are never logged.

## Notes

- Anyone who finds the web app URL could post fake rows, so treat the numbers
  as a good estimate, not an audit. The script blocks formula injection and
  junk IDs.
- Some visitors use tracker blockers, and those visits will not show up.
