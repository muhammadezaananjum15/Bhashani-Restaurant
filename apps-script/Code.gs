/**
 * Deploy as a Google Apps Script web app (execute as owner, access as anyone).
 * Optional Script Property SPREADSHEET_ID stores accepted orders in an Orders tab.
 */
function doPost(e) {
  try {
    var payload = JSON.parse(e && e.postData ? e.postData.contents : '{}');
    validateOrder_(payload);
    var properties = PropertiesService.getScriptProperties();
    var spreadsheetId = properties.getProperty('SPREADSHEET_ID');
    if (spreadsheetId) saveOrder_(spreadsheetId, payload);
    return json_({ success: true, orderId: payload.orderId, message: 'Order received.' });
  } catch (error) {
    return json_({ success: false, message: error.message || 'Order could not be accepted.' });
  }
}

function validateOrder_(order) {
  if (!order || !order.orderId || !order.customer || !order.customer.name || !order.customer.phone || !order.customer.address) {
    throw new Error('Order ID and complete customer contact details are required.');
  }
  if (!Array.isArray(order.items) || order.items.length === 0) throw new Error('At least one order item is required.');
  order.items.forEach(function(item) {
    if (!item.name || !Number.isInteger(item.quantity) || item.quantity < 1 || !Number.isFinite(item.unitPrice)) {
      throw new Error('Each item needs a name, positive quantity, and valid price.');
    }
  });
  if (!Number.isFinite(order.total) || order.total < 0) throw new Error('A valid order total is required.');
}

function saveOrder_(spreadsheetId, order) {
  var spreadsheet = SpreadsheetApp.openById(spreadsheetId);
  var sheet = spreadsheet.getSheetByName('Orders') || spreadsheet.insertSheet('Orders');
  if (sheet.getLastRow() === 0) sheet.appendRow(['Received At', 'Order ID', 'Customer', 'Phone', 'Address', 'Items JSON', 'Subtotal', 'Delivery Fee', 'Total', 'Payment', 'Notes']);
  sheet.appendRow([new Date(), order.orderId, order.customer.name, order.customer.phone, order.customer.address,
    JSON.stringify(order.items), order.subtotal, order.deliveryFee, order.total, order.paymentMethod, order.notes || '']);
}

function json_(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);
}
