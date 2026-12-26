// Chat-created prescription orders (demo, localStorage). No store/cart:
// ordering happens in the ticket chat; confirmed orders land in My Orders.
export type MedicineStamp = 'Rx' | 'Specific' | 'OTC';
export type ChatOrder = { id: string; date: string; status: string; total: number;
  ticketId: string; prescription: string; items: { name: string; qty: number; price: number; stamp: MedicineStamp }[] };
const KEY = 'careflow_chat_orders';
export function loadChatOrders(): ChatOrder[] {
  try { const p = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(p) ? p : []; } catch { return []; }
}
export function addChatOrder(o: ChatOrder): ChatOrder[] {
  const next = [o, ...loadChatOrders().filter(x => x.id !== o.id)];
  try { localStorage.setItem(KEY, JSON.stringify(next)); } catch {}
  return next;
}
export const newOrderId = () => 'CF-' + Math.floor(1000 + Math.random() * 9000);
