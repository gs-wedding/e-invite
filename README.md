# Wedding e-invitation

A single-page wedding invite: a tap-to-open envelope, scratch-to-reveal date, countdown, venue, timeline, rituals, families, note from the couple, and an RSVP that saves to a Google Sheet. It's plain HTML, CSS and JavaScript with no build step, hosted free on GitHub Pages.

## Files

| File / folder | What it is |
|---|---|
| `config.js` | **All the content.** Names, dates, venue, timeline, rituals, families, note, RSVP link, music path. This is usually the only file you edit. |
| `images/venue.jpg`, `images/venue-2.jpg` | Venue photos (landscape, about 16:10). Optional: a card without a photo just hides the photo area. |
| `images/rituals/*.svg` | Ritual illustrations. To use your own, add a jpg/png and point that ritual's `image` to it in `config.js` (portrait, about 5:6) |
| `images/ganesha.mp4` | The animated Ganesha above the names (plays silently on a loop). To change it, upload a new file and update `heroIcon` / `heroIconSize` in `config.js`. `images/ganesha.svg` is the backup if the video can't play. |
| `images/peacock-feather.png` | The peacock feather on the opening envelope (also used in the opening animation). |
| `vendor/` | canvas-confetti (the popper after scratching) and its licence. |
| `images/share.jpg` | The WhatsApp link-preview image (1200×630). The preview only works once the site is live at https://gs-wedding.github.io/e-invite/ |
| `music/song.mp3` | Background music. If it's missing, the music button simply hides. |
| `rsvp-google-apps-script.gs` | Code for the RSVP Google Sheet. It goes into Google Apps Script, not into the website. |

Missing images show soft placeholders, so you can publish first and add images later.

## 1. Put it on GitHub Pages

1. Sign in at github.com → **New repository** → name it (e.g. `wedding`) → **Public** → Create.
2. On the new repo page click **uploading an existing file**, drag in everything from this folder (keep the `images` and `music` folders), and **Commit changes**.
3. Go to **Settings → Pages** → Source: **Deploy from a branch** → Branch: `main`, folder `/ (root)` → Save.
4. After a minute or two the site is live at `https://<your-username>.github.io/wedding/`.

To change anything later, open the file on GitHub, click the pencil icon, edit, and commit. The site updates within a minute or two.

## 2. Connect the RSVP form (about 5 minutes)

1. Open your RSVP Google Sheet.
2. **Extensions → Apps Script**. Delete what's there and paste in the contents of `rsvp-google-apps-script.gs`. Save.
3. **Deploy → New deployment** → gear icon → **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
   - Click **Deploy**, then authorise with your Google account. Google will warn that the app isn't verified: choose **Advanced → Go to … (unsafe)**. It's your own script.
4. Copy the **Web app URL** (it ends in `/exec`).
5. Paste it into `config.js` → `rsvpEndpoint: "https://script.google.com/macros/s/…/exec"` and commit.
6. Send a test RSVP. A row should appear in a new "RSVPs" tab of the sheet, with a Yes/No column for each day. Delete the test row afterwards.

If you edit the script later, use **Deploy → Manage deployments → Edit → New version**. Otherwise the URL keeps running the old code.

## 3. Optional: custom domain

Buy a domain (e.g. from GoDaddy or Hostinger). In the repo go to **Settings → Pages → Custom domain**, enter it, and add the DNS records GitHub shows you. Then turn on **Enforce HTTPS**.

## Notes

- The repo is public, so anyone with the link can see the content. RSVP answers stay private in your Google Sheet.
- Browsers block autoplaying sound, so the music starts when the guest taps the envelope. They can mute it with the round button.
- Before sharing, test on a phone: most guests will open the link from WhatsApp.
