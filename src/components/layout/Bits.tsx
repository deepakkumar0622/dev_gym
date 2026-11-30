export const Bar = ({ value }: { value: number }) => (
  <div className="h-2 w-full overflow-hidden rounded-full bg-edge" role="progressbar" aria-valuenow={Math.round(value)} aria-valuemin={0} aria-valuemax={100}>
    <div className="h-full rounded-full bg-accent transition-all" style={{ width: `${value}%` }} />
  </div>
);
export const Code = ({ children }: { children: string }) => (
  <pre className="overflow-x-auto rounded-lg border border-edge bg-black/40 p-3 text-sm leading-relaxed text-chalk">{children}</pre>
);
export const Stat = ({ label, value }: { label: string; value: string | number }) => (
  <div className="card"><div className="text-2xl font-semibold">{value}</div><div className="text-sm text-mute">{label}</div></div>
);
