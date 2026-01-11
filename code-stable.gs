function doGet(e) {
  return HtmlService.createHtmlOutput("Request received");
}

function doPost(e) {
  var sheet = SpreadsheetApp.openByUrl("https://docs.google.com/spreadsheets/d/1stvOSoAS7JKs1WZZA5mPrTaC_XtITB39-t7_UE6e5-w/edit?gid=0#gid=0").getActiveSheet();
  
  var rowData = [];
  
  // Define the columns in the order they appear in your spreadsheet
  var columns = ["timestamp", "name", "email", "contact_number", "rental_date", "price", "payment_status", "message"];
  
  // Add timestamp (date only without time)
  var today = new Date();
  var dateOnly = today.getFullYear() + "-" + (today.getMonth() + 1) + "-" + today.getDate();
  rowData.push(dateOnly);
  
  // Add form data in the same order as columns
  for (var i = 1; i < columns.length; i++) {
    var key = columns[i];
    rowData.push(e.parameter[key] || "");
  }
  
  // Append data to sheet
  var result = sheet.appendRow(rowData);
  
  return ContentService.createTextOutput(JSON.stringify({"result": "success"}))
  .setMimeType(ContentService.MimeType.JSON);
}