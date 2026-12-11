# Cali Terrain: form backend (Google Sheet)

Both forms on the site (the **Book Free Trial** pop-up and the **Contact** page)
append one row to a Google Sheet, then send the visitor to WhatsApp with their
details pre-filled. If the Sheet is down, the visitor still lands on WhatsApp,
so no lead is lost.

Code: `src/lib/leads.js` posts to the URL in `VITE_SHEET_URL`.

## One-time setup (about 5 minutes)

1. Create a Google Sheet, e.g. **Cali Terrain Leads**.
2. In the Sheet: **Extensions → Apps Script**. Delete what's there and paste the
   script below. Save.
3. **Deploy → New deployment** → type **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
   - Deploy, approve the Google permission prompt, copy the **Web app URL**
     (ends in `/exec`).
4. Put the URL in `.env.local` for local dev:
   `VITE_SHEET_URL=https://script.google.com/macros/s/…/exec`
   and in Vercel: **Project → Settings → Environment Variables →
   `VITE_SHEET_URL`** (Production + Preview), then **redeploy**. Vite bakes the
   value in at build time, so an existing deployment won't pick it up.
   If the URL is missing, the forms still open WhatsApp but log
   `VITE_SHEET_URL not set` in the browser console and save nothing.
5. Email alerts are built in: every lead also emails you its details (see
   `ALERT_TO` in the script). The first deploy asks for permission to "send
   email as you"; approve it.

If you edit the script later, use **Deploy → Manage deployments → Edit →
New version** so the URL stays the same (and approve any new permission prompt).

## Test it

```bash
curl -L "https://script.google.com/macros/s/…/exec" -d '{"source":"Test","name":"Test Lead","phone":"9999999999"}'
```

PowerShell (Windows):

```powershell
curl.exe -L "https://script.google.com/macros/s/…/exec" -d '{\"source\":\"Test\",\"name\":\"Test Lead\",\"phone\":\"9999999999\"}'
```

Expect `{"ok":true}`, a new row in the Sheet, and an alert email.

## Apps Script (`Code.gs`)

```js
const HEADERS = ["Timestamp", "Source", "Name", "Phone", "Age", "Program", "Goal", "Preferred time", "Message"];
// Lead alerts go to the Google account that owns this script.
// To send them somewhere else, replace with a fixed address: const ALERT_TO = "you@example.com";
const ALERT_TO = Session.getEffectiveUser().getEmail();

function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (_) { return out({ ok: false, error: "Invalid request" }); }

  const s = (v, max) => String(v == null ? "" : v).trim().slice(0, max || 500);
  // Leading = + - @ would run as a formula in Sheets; the ' keeps it as text.
  const cell = (v, max) => { const t = s(v, max); return /^[=+\-@]/.test(t) ? "'" + t : t; };

  const name = s(d.name, 120);
  const phone = s(d.phone, 20).replace(/[^\d+]/g, "");
  if (d.company || !name || phone.length < 7) return out({ ok: false, error: "Name and a valid phone are required." });

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);
    sheet.appendRow([
      new Date(), cell(d.source, 20), cell(name), "'" + phone, cell(d.age, 3),
      cell(d.program, 120), cell(d.goal), cell(d.preferred_time, 60), cell(d.message, 2000),
    ]);
  } finally {
    lock.releaseLock();
  }

  try {
    MailApp.sendEmail({
      to: ALERT_TO,
      subject: `New lead: ${name} (${s(d.source, 20)})`,
      // Plain text on purpose: form input never renders as HTML.
      body: [
        `Source: ${s(d.source, 20)}`, `Name: ${name}`, `Phone: ${phone}`,
        `Age: ${s(d.age, 3)}`, `Program: ${s(d.program, 120)}`, `Goal: ${s(d.goal)}`,
        `Preferred time: ${s(d.preferred_time, 60)}`, `Message: ${s(d.message, 2000)}`,
        ``, `WhatsApp: https://wa.me/${phone.replace(/\D/g, "")}`,
      ].join("\n"),
    });
  } catch (_) { /* row is already saved; a mail failure must not fail the request */ }

  return out({ ok: true });
}

function out(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
```
