// ============================================
// AISELA CONTAINER TRACKER — Apps Script
// Aisela Logistics Ltd, Nairobi
// Built by Shawn Eddy Ouko
// ============================================

function onFormSubmit(e) {
  try {
    var ss       = SpreadsheetApp.getActiveSpreadsheet();
    var registry = ss.getSheetByName('REGISTRY');

    if (!registry) {
      Logger.log('ERROR: REGISTRY tab not found');
      return;
    }

    // Read all form answers
    var responses   = e.namedValues;
    var updateType  = responses['UPDATE TYPE']       ? responses['UPDATE TYPE'][0].toString().trim().toUpperCase()      : '';
    var containerNo = responses['CONTAINER NUMBER']  ? responses['CONTAINER NUMBER'][0].toString().trim().toUpperCase() : '';
    var size        = responses['SIZE']              ? responses['SIZE'][0].toString().trim()                           : '';
    var clientName  = responses['CLIENT NAME']       ? responses['CLIENT NAME'][0].toString().trim()                    : '';
    var date        = responses['DATE']              ? responses['DATE'][0].toString().trim()                           : '';
    var notes       = responses['NOTES']             ? responses['NOTES'][0].toString().trim()                         : '';

    Logger.log('--- NEW SUBMISSION ---');
    Logger.log('Update Type:  ' + updateType);
    Logger.log('Container No: ' + containerNo);
    Logger.log('Size:         ' + size);
    Logger.log('Client:       ' + clientName);
    Logger.log('Date:         ' + date);
    Logger.log('Notes:        ' + notes);

    // Validate required fields
    if (!updateType || !containerNo) {
      Logger.log('ERROR: Missing update type or container number');
      return;
    }

    // Route to correct function
    if (updateType === 'NEW ARRIVAL') {
      handleNewArrival(registry, containerNo, size, clientName, date, notes);

    } else if (updateType === 'PURCHASE RECORDED') {
      handleUpdate(registry, containerNo, clientName, size, 5, date, 'Purchase Recorded');

    } else if (updateType === 'FABRICATION STARTED') {
      handleUpdate(registry, containerNo, clientName, size, 6, date, 'Fabrication Started');

    } else if (updateType === 'FABRICATION ENDED') {
      handleUpdate(registry, containerNo, clientName, size, 7, date, 'Fabrication Ended');

    } else if (updateType === 'STORAGE STARTED') {
      handleUpdate(registry, containerNo, clientName, size, 8, date, 'Storage Started');

    } else if (updateType === 'CONTAINER LEFT') {
      handleUpdate(registry, containerNo, clientName, size, 9, date, 'Container Left');

    } else {
      Logger.log('ERROR: Unknown update type → ' + updateType);
    }

  } catch (err) {
    Logger.log('SCRIPT ERROR: ' + err.toString());
  }
}

// ============================================
// HANDLE NEW ARRIVAL
// ============================================
function handleNewArrival(registry, containerNo, size, clientName, date, notes) {
  registry.appendRow([
    containerNo,      // A - Container No
    size,             // B - Size
    clientName,       // C - Client
    parseDate(date),  // D - Date Arrived
    '',               // E - Date Purchased
    '',               // F - Fabrication Start
    '',               // G - Fabrication End
    '',               // H - Storage Start
    '',               // I - Date Left
    notes             // J - Notes
  ]);
  Logger.log('SUCCESS: New arrival added → ' + containerNo);
}

// ============================================
// HANDLE ALL OTHER UPDATES
// ============================================
function handleUpdate(registry, containerNo, clientName, size, colNumber, date, label) {
  // Find the container row
  var data     = registry.getDataRange().getValues();
  var rowIndex = -1;

  for (var i = 1; i < data.length; i++) {
    var existing = data[i][0].toString().trim().toUpperCase();
    if (existing === containerNo) {
      rowIndex = i + 1;
      break;
    }
  }

  // Container not found in REGISTRY
  if (rowIndex === -1) {
    Logger.log('ERROR: Container not found → ' + containerNo);
    return;
  }

  // Update SIZE if currently empty and provided
  var existingSize = registry.getRange(rowIndex, 2).getValue().toString().trim();
  if (!existingSize && size) {
    registry.getRange(rowIndex, 2).setValue(size);
    Logger.log('Size updated → ' + size);
  }

  // Update CLIENT if currently empty and provided
  var existingClient = registry.getRange(rowIndex, 3).getValue().toString().trim();
  if (!existingClient && clientName) {
    registry.getRange(rowIndex, 3).setValue(clientName);
    Logger.log('Client updated → ' + clientName);
  }

  // Write the date to the correct column
  registry.getRange(rowIndex, colNumber).setValue(parseDate(date));
  Logger.log('SUCCESS: ' + label + ' updated for → ' + containerNo);
}

// ============================================
// PARSE DATE SAFELY
// ============================================
function parseDate(dateStr) {
  if (!dateStr) return '';
  var d = new Date(dateStr);
  return isNaN(d.getTime()) ? dateStr : d;
}

// ============================================
// RUN ONCE TO CONNECT FORM TO SCRIPT
// ============================================
function setupTrigger() {
  // Remove all old triggers
  var triggers = ScriptApp.getProjectTriggers();
  for (var i = 0; i < triggers.length; i++) {
    ScriptApp.deleteTrigger(triggers[i]);
  }

  // Create fresh trigger
  ScriptApp.newTrigger('onFormSubmit')
    .forSpreadsheet(SpreadsheetApp.getActiveSpreadsheet())
    .onFormSubmit()
    .create();

  Logger.log('SUCCESS: Trigger created!');
}
