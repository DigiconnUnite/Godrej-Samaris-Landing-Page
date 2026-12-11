const sheetName = "Sheet1";
const scriptProp = PropertiesService.getScriptProperties();

/** Run once from the Apps Script project bound to the target spreadsheet. */
function initialSetup() {
  const activeSpreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  if (!activeSpreadsheet) {
    throw new Error("Open Apps Script from the target Google Sheet and run initialSetup() again.");
  }

  scriptProp.setProperty("key", activeSpreadsheet.getId());
  return activeSpreadsheet.getUrl();
}

/** Health check for the web app deployment. */
function doGet() {
  return jsonOutput_({ ok: true, message: "Lead endpoint is ready." });
}

/** Receives URL-encoded form fields from api/leads.php. */
function doPost(e) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) {
    return jsonOutput_({ result: "error", error: "Could not acquire the lead sheet lock." });
  }

  try {
    const params = e && e.parameter ? e.parameter : {};
    const expectedSecret = scriptProp.getProperty("GOOGLE_FORM_SECRET");
    if (!expectedSecret || params.secret !== expectedSecret) {
      return jsonOutput_({ result: "error", error: "Unauthorized request." });
    }

    // Ignore automated submissions caught by the hidden honeypot field.
    if (params.website && params.website.trim() !== "") {
      return jsonOutput_({ result: "error", error: "Submission rejected." });
    }

    const spreadsheetId = scriptProp.getProperty("key");
    if (!spreadsheetId) {
      return jsonOutput_({ result: "error", error: "Run initialSetup() from the target Sheet first." });
    }

    const name = String(params.Name || "").trim();
    const phone = String(params.Phone || "").trim();
    const email = String(params.email || params.Email || "").trim();
    const interest = String(params.Interest || "").trim();
    if (!name || !/^[0-9+\s()-]{8,20}$/.test(phone) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !interest || params.Consent !== "Yes") {
      return jsonOutput_({ result: "error", error: "Required fields or consent are missing." });
    }

    const spreadsheet = SpreadsheetApp.openById(spreadsheetId);
    const sheet = spreadsheet.getSheetByName(sheetName);
    if (!sheet) {
      return jsonOutput_({ result: "error", error: "The configured Sheet1 tab was not found." });
    }

    let lastColumn = sheet.getLastColumn();
    if (lastColumn < 1) {
      return jsonOutput_({ result: "error", error: "Add the lead column headers to row 1 of Sheet1." });
    }

    let headers = sheet.getRange(1, 1, 1, lastColumn).getValues()[0];
    if (!headers.some((header) => String(header).trim().toLowerCase() === "email")) {
      lastColumn += 1;
      sheet.getRange(1, lastColumn).setValue("email");
      headers = headers.concat("email");
    }
    const nextRow = sheet.getLastRow() + 1;
    const now = new Date();
    const newRow = headers.map((header) => {
      if (header === "Timestamp") {
        return Utilities.formatDate(now, "Asia/Kolkata", "dd/MM/yyyy HH:mm:ss");
      }
      if (header === "Consent Recorded At") {
        return params[header] || Utilities.formatDate(now, "Asia/Kolkata", "dd/MM/yyyy HH:mm:ss");
      }
      if (String(header).trim().toLowerCase() === "email") {
        return safeCell_(email);
      }
      return safeCell_(params[header] || "");
    });

    sheet.getRange(nextRow, 1, 1, newRow.length).setValues([newRow]);
    return jsonOutput_({ result: "success", row: nextRow });
  } catch (error) {
    console.error(error);
    return jsonOutput_({ result: "error", error: String(error) });
  } finally {
    lock.releaseLock();
  }
}

function safeCell_(value) {
  const text = String(value == null ? "" : value);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function jsonOutput_(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
