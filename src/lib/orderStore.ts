import { Order, OrderStatus } from '@/lib/types';

const STORAGE_KEY = 'bhashani_orders';
const ORDERS_EVENT = 'bhashani_orders_updated';

// Seed sample orders if none exist
const INITIAL_SAMPLE_ORDERS: Order[] = [
  {
    orderId: 'BPC-921844',
    userId: 'sample-cust-1',
    customerName: 'Muhammad Ezaan',
    customerEmail: 'customer@bhashani.com',
    customerPhone: '03145118338',
    deliveryAddress: 'Sector 14-A, Akbar Shaheed Chowk, Orangi Town, Karachi',
    customerNotes: 'Please deliver extra raita and mint chutney.',
    items: [
      {
        id: 'item-1',
        menuItemId: 'deals-1',
        name: 'Special Deal 1 (2 Zingers + Fries + Drinks)',
        price: 950,
        quantity: 1,
        image: '/images/menu/deal-1.webp',
      },
      {
        id: 'item-2',
        menuItemId: 'bbq-1',
        name: 'Chicken Malai Tikka Skewer',
        price: 380,
        quantity: 2,
        image: '/images/menu/malai-tikka.webp',
      },
    ],
    subtotal: 1710,
    deliveryFee: 0,
    total: 1710,
    paymentMethod: 'Cash on Delivery (COD)',
    status: 'Preparing',
    createdAt: new Date(Date.now() - 25 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
  },
  {
    orderId: 'BPC-884321',
    userId: 'sample-cust-2',
    customerName: 'Tariq Mehmood',
    customerEmail: 'tariq.khi@gmail.com',
    customerPhone: '03001234567',
    deliveryAddress: 'Block 4, Nazimabad, Karachi',
    items: [
      {
        id: 'item-3',
        menuItemId: 'broast-1',
        name: 'Crispy Quarter Chest Broast',
        price: 520,
        quantity: 2,
        image: '/images/menu/broast.webp',
      },
    ],
    subtotal: 1040,
    deliveryFee: 100,
    total: 1140,
    paymentMethod: 'Cash on Delivery (COD)',
    status: 'Delivered',
    createdAt: new Date(Date.now() - 3 * 3600 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
  },
];

const getStoredOrders = (): Order[] => {
  if (typeof window === 'undefined') return INITIAL_SAMPLE_ORDERS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_SAMPLE_ORDERS));
      return INITIAL_SAMPLE_ORDERS;
    }
    return JSON.parse(raw) as Order[];
  } catch (err) {
    console.error('Failed to parse stored orders', err);
    return INITIAL_SAMPLE_ORDERS;
  }
};

const notifyOrderChange = () => {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(ORDERS_EVENT));
  }
};

export const getAllOrders = (): Order[] => {
  return getStoredOrders();
};

export const getOrdersByUserId = (userId: string): Order[] => {
  const orders = getStoredOrders();
  return orders.filter((o) => o.userId === userId);
};

export const getOrderById = (orderId: string): Order | null => {
  const orders = getStoredOrders();
  return orders.find((o) => o.orderId === orderId || o.id === orderId) || null;
};

export const saveOrder = (order: Order): Order => {
  if (typeof window === 'undefined') return order;
  const orders = getStoredOrders();
  const existingIndex = orders.findIndex((o) => o.orderId === order.orderId);

  const cleanOrder: Order = {
    ...order,
    id: order.orderId,
    createdAt: order.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  if (existingIndex >= 0) {
    orders[existingIndex] = cleanOrder;
  } else {
    orders.unshift(cleanOrder);
  }

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
    notifyOrderChange();
  } catch (err) {
    console.error('Failed to save order to localStorage', err);
  }

  return cleanOrder;
};

export const updateOrderStatus = (
  orderId: string,
  status: OrderStatus,
  statusNotes?: string
): boolean => {
  if (typeof window === 'undefined') return false;
  const orders = getStoredOrders();
  const index = orders.findIndex((o) => o.orderId === orderId || o.id === orderId);

  if (index === 0 || index > 0) {
    orders[index] = {
      ...orders[index],
      status,
      statusNotes: statusNotes !== undefined ? statusNotes : orders[index].statusNotes,
      updatedAt: new Date().toISOString(),
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
      notifyOrderChange();
      return true;
    } catch (err) {
      console.error('Failed to update order status in localStorage', err);
    }
  }

  return false;
};

export const subscribeToOrders = (callback: (orders: Order[]) => void): (() => void) => {
  if (typeof window === 'undefined') return () => {};

  const handleUpdate = () => {
    callback(getStoredOrders());
  };

  // Immediate invocation
  handleUpdate();

  window.addEventListener(ORDERS_EVENT, handleUpdate);
  window.addEventListener('storage', handleUpdate);

  return () => {
    window.removeEventListener(ORDERS_EVENT, handleUpdate);
    window.removeEventListener('storage', handleUpdate);
  };
};
