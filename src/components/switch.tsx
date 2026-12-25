/** The labelled switch in the corner of a figure. */
export function Switch({ label, on, change }: { label: string; on: boolean; change: (on: boolean) => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={() => change(!on)}
      className="panel absolute bottom-4 right-4 flex items-center gap-3 rounded-full py-2 pl-4 pr-2.5 text-sm font-medium"
    >
      {label}
      <span className={`flex h-6 w-10 rounded-full p-0.5 transition-colors ${on ? "bg-[#1f7ae0]" : "bg-white/20"}`}>
        <span className={`size-5 rounded-full bg-white transition-transform ${on ? "translate-x-4" : ""}`} />
      </span>
    </button>
  );
}
