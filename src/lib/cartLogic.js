/** Pure cart helpers shared by the UI and the node:test suite. */
export function mergeCartItem(cart, incoming) {
  const index = cart.findIndex((item) => item.id === incoming.id);
  if (index < 0) return [...cart, { ...incoming, quantity: 1 }];
  return cart.map((item, itemIndex) => itemIndex === index
    ? { ...item, quantity: item.quantity + 1 }
    : item);
}

export function getCartSubtotal(cart) {
  return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

export function buildOrderPayload(order) {
  return {
    orderId: order.orderId,
    customer: {
      name: order.customerName,
      email: order.customerEmail,
      phone: order.customerPhone,
      address: order.deliveryAddress,
    },
    notes: order.customerNotes || '',
    items: order.items.map(({ name, quantity, price, size, options }) => ({
      name, quantity, unitPrice: price, options: options || (size ? [size] : []),
      lineTotal: price * quantity,
    })),
    subtotal: order.subtotal,
    deliveryFee: order.deliveryFee,
    total: order.total,
    paymentMethod: order.paymentMethod,
  };
}

export function buildWhatsAppOrderText(order) {
  const itemBlocks = order.items.map((item, index) => {
    const sizePart = (item.options || (item.size ? [item.size] : [])).length
      ? ` (${(item.options || [item.size]).join(', ')})`
      : '';
    const linePrice = item.price * item.quantity;
    return `${index + 1}. ${item.name}${sizePart}\n   Quantity: ${item.quantity}\n   Price: PKR ${linePrice.toLocaleString()}`;
  }).join('\n\n');

  const deliveryStr = order.deliveryFee > 0
    ? `PKR ${order.deliveryFee.toLocaleString()}`
    : 'Free / According to Area';

  const parts = [
    'NEW RESTAURANT ORDER',
    '',
    'CUSTOMER INFORMATION',
    '',
    `Name: ${order.customerName}`,
    '',
    `Phone: ${order.customerPhone}`,
    '',
    `Email: ${order.customerEmail || 'Not provided'}`,
    '',
    `Delivery Address: ${order.deliveryAddress}`,
    '',
    'ORDER DETAILS',
    '',
    itemBlocks,
    '',
    'ORDER SUMMARY',
    '',
    `Subtotal: PKR ${order.subtotal.toLocaleString()}`,
    '',
    `Delivery Charges: ${deliveryStr}`,
    '',
    `Total Amount: PKR ${order.total.toLocaleString()}`,
  ];

  if (order.customerNotes && order.customerNotes.trim()) {
    parts.push('', `Special Instructions: ${order.customerNotes.trim()}`);
  }

  parts.push('', 'Please confirm this order. Thank you!');

  return parts.join('\n');
}
