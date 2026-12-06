const SPREADSHEET_ID = "1IbbxiJ74IurJxWIXFHS1RsnHWTj4OhtHN2AXwE-EVhw";

const HEADERS = [
  "Timestamp",
  "Name",
  "Phone",
  "Email",
  "Event category",
  "Event date",
  "Event location",
  "Guest count",
  "Budget",
  "Requirements",
];

function doPost(event) {
  try {
    const data = readPayload_(event);
    const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheets()[0];

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
    }

    sheet.appendRow([
      new Date(),
      data.name || "",
      data.phone || "",
      data.email || "",
      data.eventCategory || "",
      data.eventDate || "",
      data.eventLocation || "",
      data.guestCount || "",
      data.budget || "",
      data.requirements || "",
    ]);

    return jsonResponse_({ ok: true });
  } catch (error) {
    return jsonResponse_({ ok: false, error: String(error) });
  }
}

function readPayload_(event) {
  if (event && event.parameter && Object.keys(event.parameter).length > 0) {
    return event.parameter;
  }

  const body = event && event.postData && event.postData.contents;
  return body ? JSON.parse(body) : {};
}

function jsonResponse_(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}
