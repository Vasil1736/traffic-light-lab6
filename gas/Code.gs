function json_(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

function jsonOk_(data) {
  return json_({
    ok: true,
    data: data,
    error: null
  });
}

function jsonError_(code, message) {
  return json_({
    ok: false,
    data: null,
    error: {
      code: code,
      message: message
    }
  });
}

function getSheet_() {
  const spreadsheetId = PropertiesService
    .getScriptProperties()
    .getProperty("DB_SPREADSHEET_ID");

  if (!spreadsheetId) {
    throw new Error("DB_SPREADSHEET_ID is not configured");
  }

  const spreadsheet = SpreadsheetApp.openById(spreadsheetId);
  const sheet = spreadsheet.getSheetByName("TRAFFIC_LIGHTS");

  if (!sheet) {
    throw new Error("TRAFFIC_LIGHTS sheet not found");
  }

  return sheet;
}

function listTrafficLights_() {
  const sheet = getSheet_();
  const values = sheet.getDataRange().getValues();

  if (values.length < 2) {
    return [];
  }

  const result = [];

  for (let i = 1; i < values.length; i++) {
    result.push({
      id: String(values[i][0]),
      currentSignal: String(values[i][1])
    });
  }

  return result;
}

function doGet(e) {
  try {
    const action = e && e.parameter
      ? e.parameter.action
      : null;

    if (action !== "list") {
      return jsonError_("unknown_action", "Unsupported action");
    }

    return jsonOk_({
      trafficLights: listTrafficLights_()
    });

  } catch (error) {
    return jsonError_("storage_error", error.message);
  }
}

function doPost(e) {
  try {
    const command = JSON.parse(
      e && e.postData ? e.postData.contents : "{}"
    );

    if (command.action !== "updateState") {
      return jsonError_("unknown_action", "Unsupported action");
    }

    if (!command.id) {
      return jsonError_("invalid_id", "Record id is required");
    }

    const allowedSignals = ["red", "yellow", "green"];

    if (!allowedSignals.includes(command.currentSignal)) {
      return jsonError_("invalid_signal", "Unsupported traffic-light signal");
    }

    const sheet = getSheet_();
    const values = sheet.getDataRange().getValues();

    let rowIndex = -1;

    for (let i = 1; i < values.length; i++) {
      if (String(values[i][0]) === String(command.id)) {
        rowIndex = i + 1;
        break;
      }
    }

    if (rowIndex === -1) {
      return jsonError_("not_found", "Traffic light not found");
    }

    sheet.getRange(rowIndex, 2).setValue(command.currentSignal);

    return jsonOk_({
      trafficLight: {
        id: String(command.id),
        currentSignal: command.currentSignal
      }
    });

  } catch (error) {
    return jsonError_("bad_request", error.message);
  }
}