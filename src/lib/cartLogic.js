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
  const lines = [
    `Order ${order.orderId}`,
    ...order.items.map((item) => `${item.quantity} × ${item.name}${(item.options || (item.size ? [item.size] : [])).length ? ` (${(item.options || [item.size]).join(', ')})` : ''} — Rs. ${item.price * item.quantity}`),
    `Total: Rs. ${order.total}`,
    `Name: ${order.customerName}`,
    `Phone: ${order.customerPhone}`,
    `Address: ${order.deliveryAddress}`,
    `Payment: ${order.paymentMethod}`,
  ];
  if (order.customerNotes) lines.push(`Notes: ${order.customerNotes}`);
  return lines.join('\n');
}
