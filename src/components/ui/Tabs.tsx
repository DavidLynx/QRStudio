type TabsProps = {
  items: string[];
};

export function Tabs({ items }: TabsProps) {
  return (
    <div className="flex flex-wrap gap-2 rounded-xl border border-slate-200 bg-slate-50/80 p-1">
      {items.map((item, index) => (
        <button
          className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-white data-[active=true]:bg-gradient-to-r data-[active=true]:from-sky-400 data-[active=true]:to-emerald-300 data-[active=true]:text-slate-950"
          data-active={index === 0}
          key={item}
          type="button"
        >
          {item}
        </button>
      ))}
    </div>
  );
}
