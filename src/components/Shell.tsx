import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Activity, CircuitBoard, Cpu, LayoutDashboard, RotateCcw, Settings, Gamepad2, Terminal, LifeBuoy } from "lucide-react";

const ITEMS = [
  { to: "/", label: "Overview", icon: LayoutDashboard },
  { to: "/tweaks", label: "Optimizations", icon: Cpu },
  { to: "/terminal", label: "Terminal tweaks", icon: Terminal },
  { to: "/fortnite", label: "Fortnite", icon: Gamepad2 },
  { to: "/monitor", label: "Hardware", icon: Activity },
  { to: "/bios", label: "BIOS guide", icon: CircuitBoard },
  { to: "/restore", label: "Restore", icon: RotateCcw },
  { to: "/settings", label: "Settings", icon: Settings },
  { to: "/recovery", label: "If your PC breaks", icon: LifeBuoy },
] as const;

const linkCls = "flex shrink-0 items-center gap-3 rounded-md px-4 py-2.5 text-sm text-muted-foreground hover:bg-hover hover:text-foreground";
const activeCls = "bg-hover text-foreground shadow-[inset_3px_0_0_var(--primary)] [&>svg]:text-primary";

export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen md:grid md:grid-cols-[240px_1fr]">
      <nav aria-label="Main" className="sticky top-0 z-20 border-b bg-void md:flex md:h-screen md:flex-col md:overflow-y-auto md:border-r md:border-b-0">
        <div className="flex items-center gap-3 px-6 py-5">
          <svg width="26" height="30" viewBox="0 0 26 30" className="text-primary" stroke="currentColor" strokeWidth="3.5" aria-hidden>
            <path d="M2 28 10 6M9 28 17 2M16 28 24 6" />
          </svg>
          <div className="text-xl font-semibold leading-tight text-foreground">Fixovsky<span className="block text-[10px] font-normal tracking-[0.4em] text-muted-foreground">TWEAKS</span></div>
        </div>
        <div className="flex gap-1 overflow-x-auto px-3 pb-3 md:flex-1 md:flex-col">
          {ITEMS.map(({ to, label, icon: Icon }) => (
            <Link key={to} to={to} className={to === "/settings" ? `${linkCls} md:mt-6` : linkCls} activeProps={{ className: activeCls }} activeOptions={{ exact: to === "/" }}>
              <Icon size={18} aria-hidden /> {label}
            </Link>
          ))}
        </div>
        <div className="m-4 hidden rounded-lg border p-4 text-sm md:block">
          <p className="text-foreground">Before you change anything</p>
          <p className="mt-1 text-muted-foreground">Create a restore point so you can go back.</p>
          <Link to="/restore" className="mt-3 inline-block text-primary">Restore options</Link>
        </div>
      </nav>
      <main className="min-w-0">{children}</main>
    </div>
  );
}
