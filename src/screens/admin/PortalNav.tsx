// Separate portal shells: Admin and Staff have different privileges, so each
// portal has its own navigation. Staff nav never links to admin screens
// (dashboard/accounts/catalogue); both portals have System Configuration
// (admin full, staff limited); admin nav covers the full
// clinic including reception/fulfillment views. Mock routing only — real
// enforcement is backend RBAC/RLS.
import { Icon } from '@iconify/react';

type Props = { active: string; onNavigate: (s: string) => void; toast: (m: string) => void };

const ADMIN_ITEMS = [
  { key: 'admin-dashboard', icon: 'lucide:layout-dashboard', label: 'Dashboard & Analytics' },
  { key: 'admin-patients', icon: 'lucide:user', label: 'Patient Directory' },
  { key: 'admin-staff', icon: 'lucide:shield', label: 'Staff Accounts & RBAC' },
  { key: 'admin-catalogue', icon: 'lucide:shopping-cart', label: 'Medicine Catalogue CMS' },
  { key: 'admin-reception', icon: 'lucide:list', label: 'Reception Queue' },
  { key: 'admin-fulfillment', icon: 'lucide:file', label: 'Order Fulfillment Board' },
  { key: 'admin-inbox', icon: 'lucide:message-circle', label: 'Patient Query Inbox' },
  { key: 'admin-config', icon: 'lucide:settings', label: 'System Configuration' },
];
const STAFF_ITEMS = [
  { key: 'staff-reception', icon: 'lucide:list', label: 'Reception Queue' },
  { key: 'staff-fulfillment', icon: 'lucide:shopping-cart', label: 'Order Fulfillment View' },
  { key: 'staff-inbox', icon: 'lucide:message-circle', label: 'Patient Query Inbox' },
  { key: 'staff-patients', icon: 'lucide:user', label: 'Patient Directory' },
  { key: 'staff-config', icon: 'lucide:settings', label: 'System Configuration' },
];

function Nav({ items, active, onNavigate, toast, accent, extraLabel }: Props & {
  items: typeof ADMIN_ITEMS; accent: string; extraLabel?: string;
}) {
  return (
    <nav className="p-3 md:p-4 flex md:block gap-1 md:space-y-1 overflow-x-auto md:overflow-visible">
      {items.map(i => (
        <button key={i.key} onClick={() => onNavigate(i.key)}
          className={`w-auto md:w-full shrink-0 whitespace-nowrap min-h-10 flex items-center gap-2 md:gap-3 px-3 py-2.5 rounded-lg text-xs text-left cursor-pointer transition-all ${active === i.key
            ? `bg-accent ${accent} font-semibold`
            : 'text-muted-foreground hover:text-foreground hover:bg-muted font-medium'}`}>
          <Icon icon={i.icon} className="text-base" /><span>{i.label}</span>
        </button>
      ))}
      {extraLabel && <button onClick={() => toast(`${extraLabel} — no supplied screen in this set`)}
        className="w-auto md:w-full shrink-0 whitespace-nowrap min-h-10 flex items-center gap-2 md:gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted text-xs font-medium transition-all text-left cursor-pointer">
        <Icon icon="lucide:file" className="text-base" /><span>{extraLabel}</span>
      </button>}
    </nav>
  );
}

export function AdminNav(props: Props) {
  return <Nav {...props} items={ADMIN_ITEMS} accent="text-primary" />;
}
export function StaffNav(props: Props) {
  return <Nav {...props} items={STAFF_ITEMS} accent="text-secondary" extraLabel="Draft Content Submission" />;
}
