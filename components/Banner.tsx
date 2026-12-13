export default function Banner() {
  const t = "FIVE HOT DEALS FROM RS. 849  ·  FRESH CHARCOAL B.B.Q & FAST FOOD  ·  ORDER DIRECT ON WHATSAPP  ·  ";
  return (
    <div className="fixed inset-x-0 top-0 z-[55] h-8 overflow-hidden bg-ink text-paper/90">
      <div className="flex w-max animate-[marquee_42s_linear_infinite] whitespace-nowrap py-2 text-[11px] font-medium uppercase tracking-[0.16em]">
        {[0, 1].map((i) => (
          <span key={i} className="pr-4">
            {t.repeat(4)}
          </span>
        ))}
      </div>
    </div>
  );
}
