const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync(require.resolve('../src/lib/cartLogic.js'), 'utf8').replaceAll('export function', 'function');
const moduleBox = { exports: {} };
vm.runInNewContext(`${source}\nmodule.exports = { mergeCartItem, getCartSubtotal, buildOrderPayload, buildWhatsAppOrderText };`, { module: moduleBox });
const { mergeCartItem, getCartSubtotal, buildOrderPayload, buildWhatsAppOrderText } = moduleBox.exports;

test('adding the same selected item increments quantity and preserves separate options', () => {
  const one = { id: 'karahi-half', name: 'Chicken Karahi', price: 900, quantity: 1, options: ['Half'] };
  const cart = mergeCartItem([one], one);
  assert.equal(cart[0].quantity, 2);
  assert.equal(mergeCartItem(cart, { ...one, id: 'karahi-full' }).length, 2);
  assert.equal(getCartSubtotal(cart), 1800);
});

test('order and WhatsApp builders include items, options, totals, and contact info', () => {
  const order = { orderId: 'BPC-123', customerName: 'Amina', customerEmail: 'a@b.c', customerPhone: '0300', deliveryAddress: 'Karachi', customerNotes: '', items: [{ name: 'Karahi', quantity: 2, price: 900, size: 'Half' }], subtotal: 1800, deliveryFee: 100, total: 1900, paymentMethod: 'COD' };
  const payload = buildOrderPayload(order);
  assert.equal(payload.items[0].options.join(','), 'Half');
  assert.equal(payload.items[0].lineTotal, 1800);
  assert.equal(payload.customer.phone, '0300');
  const message = buildWhatsAppOrderText(order);
  assert.match(message, /NEW RESTAURANT ORDER/);
  assert.match(message, /Karahi \(Half\)/);
  assert.match(message, /Quantity: 2/);
  assert.match(message, /Total Amount: PKR 1,900/);
  assert.match(message, /Delivery Address: Karachi/);
  assert.match(message, /Please confirm this order\. Thank you!/);
});
