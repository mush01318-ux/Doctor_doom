import AsyncStorage from '@react-native-async-storage/async-storage';

// Shared order store (in-memory cache + AsyncStorage persistence).
// There is no Medicine Store / Cart: prescription orders are created from
// the staff chat (RaiseQuery > Prescription Order) and land here, where
// My Orders (PatientOrders) and OrderDetail read them. Backend sync later.
export type MedicineStamp = 'Rx' | 'Specific' | 'OTC';

export type OrderItem = { name: string; qty: number; price: number; stamp: MedicineStamp };

export type Order = {
  id: string;
  status: string;
  items: OrderItem[];
  /** Chat-created prescription orders only. */
  prescriptionName?: string;
  ticketId?: string;
  source?: 'chat' | 'seed';
  createdAt?: number;
};

// Existing demo orders shown in Order History detail.
export const SEED_ORDERS: Order[] = [
  { id: 'CF-8924', status: 'Out for delivery', source: 'seed', items: [{ name: 'Paracetamol 500mg', qty: 1, price: 60, stamp: 'OTC' }, { name: 'Vitamin D3 1000 IU', qty: 1, price: 125, stamp: 'Specific' }] },
  { id: 'CF-8910', status: 'Delivered', source: 'seed', items: [{ name: 'Lipitor 10mg Tablets', qty: 1, price: 245, stamp: 'Rx' }] },
  { id: 'CF-8895', status: 'Delivered', source: 'seed', items: [{ name: 'Vitamin C 500mg', qty: 2, price: 99, stamp: 'OTC' }] },
];

const KEY = 'careflow_chat_orders_v1';
let chatOrders: Order[] = [];
let loaded = false;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach(f => f());

export const readChatOrders = (): Order[] => chatOrders;
export function subscribeOrders(f: () => void): () => void {
  listeners.add(f);
  return () => { listeners.delete(f); };
}

function persist(): void {
  AsyncStorage.setItem(KEY, JSON.stringify(chatOrders)).catch(() => undefined);
}

/** Load persisted chat orders once (pruning is a ticket concern, not orders). */
export async function loadOrders(): Promise<Order[]> {
  if (loaded) return chatOrders;
  loaded = true;
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        // Keep anything created in-memory before the load finished.
        const known = new Set(chatOrders.map(o => o.id));
        chatOrders = [...chatOrders, ...parsed.filter((o: Order) => o && o.id && !known.has(o.id))];
      }
    }
  } catch { /* storage unavailable: keep in-memory orders */ }
  emit();
  return chatOrders;
}

function nextOrderId(): string {
  const nums = [...SEED_ORDERS, ...chatOrders]
    .map(o => parseInt(o.id.replace(/\D/g, ''), 10))
    .filter(n => Number.isFinite(n));
  return `CF-${(nums.length ? Math.max(...nums) : 8924) + 1}`;
}

/** Create the My Orders entry for a confirmed chat prescription order. */
export function addChatOrder(input: { prescriptionName: string; ticketId: string }): Order {
  const existing = chatOrders.find(o => o.ticketId === input.ticketId);
  if (existing) return existing;
  const order: Order = {
    id: nextOrderId(),
    status: 'Prescription verification',
    source: 'chat',
    prescriptionName: input.prescriptionName,
    ticketId: input.ticketId,
    createdAt: Date.now(),
    // Price is confirmed by staff after verification, hence 0 for now.
    items: [{ name: `Prescription order — ${input.prescriptionName}`, qty: 1, price: 0, stamp: 'Rx' }],
  };
  chatOrders = [order, ...chatOrders];
  persist();
  emit();
  return order;
}

// OrderDetail selection (state navigation has no route params yet).
let currentOrder: Order = SEED_ORDERS[0];
export const openOrder = (o: Order): void => { currentOrder = o; };
export const getCurrentOrder = (): Order => currentOrder;
