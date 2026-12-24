// Quantity stepper for added medicines: white background, blue border and
// blue contents. Decreasing to 0 removes the item / returns the Add button.
export default function QtyStepper({ qty, onChange }: { qty: number; onChange: (q: number) => void }) {
  return <span className="inline-flex items-center gap-1 bg-white border border-primary text-primary rounded-full p-1 shadow-sm">
    <button aria-label="Decrease quantity" onClick={() => onChange(qty - 1)}
      className="w-7 h-7 rounded-full bg-white text-primary font-extrabold cursor-pointer">−</button>
    <b className="min-w-5 text-center text-sm text-primary">{qty}</b>
    <button aria-label="Increase quantity" onClick={() => onChange(qty + 1)}
      className="w-7 h-7 rounded-full bg-white text-primary font-extrabold cursor-pointer">+</button>
  </span>;
}
