/**
 * RSVP receiver for the wedding invite.
 * Paste this into Extensions → Apps Script of your RSVP Google Sheet, then deploy as a Web App
 * (see README.md, "Connect the RSVP form"). It adds an "RSVPs" tab with one row per response.
 * This file is NOT used by the website itself — it lives in your Google account.
 */
const SHEET_NAME = "RSVPs";
const HEADERS = [
  "Submitted At", "Name", "Attending", "Guests",
  "3 Mar · Haldi & Sangeet", "4 Mar · Wedding & Reception", "6 Mar · Tirunelveli Reception",
  "Who cries first?", "Mood", "Message",
];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sh = ss.getSheetByName(SHEET_NAME);
    if (!sh) {
      sh = ss.insertSheet(SHEET_NAME);
      sh.appendRow(HEADERS);
      sh.setFrozenRows(1);
      sh.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    }
    const p = e.parameter || {};
    const clean = (v, max) => String(v || "").slice(0, max).replace(/^[=+\-@]/, "'$&");
    sh.appendRow([
      new Date(),
      clean(p.name, 120),
      clean(p.attending, 40),
      clean(p.guests, 20),
      clean(p.day1, 5),
      clean(p.day2, 5),
      clean(p.day3, 5),
      clean(p.guess, 40),
      clean(p.mood, 40),
      clean(p.message, 2000),
    ]);
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService.createTextOutput("RSVP endpoint is running.");
}
