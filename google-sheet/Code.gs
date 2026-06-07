/**
 * Babs Salon — Google Sheet lead capture (DEPLOYED VERSION).
 *
 * Standalone Apps Script (created at script.new) that appends one row per lead
 * to the "Leads" tab of the spreadsheet identified by SHEET_ID. Deployed as a
 * Web App (Execute as: Me, Who has access: Anyone).
 *
 * Setup: see google-sheet/SETUP.md.
 */

const SHEET_ID = "1pW2y638uQP-HiN61rEbrrBd3nXACoSfg_5TzK8-ry_w";
const SHEET_NAME = "Leads";

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);

    const ss = SpreadsheetApp.openById(SHEET_ID);
    let sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) sheet = ss.insertSheet(SHEET_NAME);

    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "Timestamp",
        "Name",
        "Phone",
        "Service",
        "Preferred Date",
        "Notes",
        "Source",
      ]);
    }

    let data = {};
    if (e && e.postData && e.postData.contents) {
      try {
        data = JSON.parse(e.postData.contents);
      } catch (err) {
        data = (e && e.parameter) || {};
      }
    } else {
      data = (e && e.parameter) || {};
    }

    sheet.appendRow([
      new Date(),
      data.name || "",
      data.phone || "",
      data.service || "",
      data.date || "",
      data.notes || "",
      data.source || "Website",
    ]);

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

// Open the /exec URL in a browser to confirm the deployment is live.
function doGet() {
  return ContentService.createTextOutput("Babs Salon lead endpoint is live.");
}
