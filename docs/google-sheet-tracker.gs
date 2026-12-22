// Google Apps Script: receives visits from the portfolio and writes them to a sheet.
// Paste this into Extensions > Apps Script from the Google Sheet you want to use.

const SHEET_NAME = "Visits";
const HEADERS = ["Time", "Visit ID", "Page", "Referrer", "Device", "Language", "Screen", "Timezone", "Seconds on page"];

// Stops visitors from sneaking spreadsheet formulas into your cells.
function clean(value, max) {
  let text = String(value == null ? "" : value).slice(0, max || 100);
  if (/^[=+\-@\t\r]/.test(text)) text = "'" + text;
  return text;
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const data = JSON.parse(e.postData.contents);
    const visitId = clean(data.visitId, 64);
    if (!/^[A-Za-z0-9-]{8,64}$/.test(visitId)) return ContentService.createTextOutput("ignored");

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.setFrozenRows(1);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    }

    if (data.type === "visit") {
      sheet.appendRow([
        new Date(),
        visitId,
        clean(data.page, 200),
        clean(data.referrer, 100),
        clean(data.device, 20),
        clean(data.language, 20),
        clean(data.screen, 20),
        clean(data.timezone, 60),
        "",
      ]);
    } else if (data.type === "leave") {
      const seconds = Math.max(0, Math.min(Number(data.seconds) || 0, 86400));
      const found = sheet
        .getRange(2, 2, Math.max(sheet.getLastRow() - 1, 1), 1)
        .createTextFinder(visitId)
        .matchEntireCell(true)
        .findNext();
      if (found) sheet.getRange(found.getRow(), 9).setValue(seconds);
    }
    return ContentService.createTextOutput("ok");
  } catch (err) {
    return ContentService.createTextOutput("error");
  } finally {
    lock.releaseLock();
  }
}
