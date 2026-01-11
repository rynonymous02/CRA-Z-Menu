function doGet(e) {
  return HtmlService.createHtmlOutput("Checkout request received");
}

function doPost(e) {
  var sheet = SpreadsheetApp.openByUrl("https://docs.google.com/spreadsheets/d/1LCge2_jhAO4DawmxKOYV1UMzLkFcO7uUDXUHREd_N5M/edit?gid=0#gid=0").getActiveSheet();
  
  var rowData = [];
  
  // Define the columns in the order they appear in your spreadsheet
  var columns = ["timestamp", "products", "total_price"];
  
  // Add timestamp
  var now = new Date();
  rowData.push(now.toString());
  
  // Add products data in the format "quantity product_name"
  var products = e.parameter.products || "";
  rowData.push(products);
  
  // Add total price
  var totalPrice = e.parameter.total_price || "";
  rowData.push(totalPrice);
  
  // Append data to sheet
  var result = sheet.appendRow(rowData);
  
  return ContentService.createTextOutput(JSON.stringify({"result": "success"}))
  .setMimeType(ContentService.MimeType.JSON);
}