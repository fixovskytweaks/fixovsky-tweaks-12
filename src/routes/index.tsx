import { createFileRoute, Link } from "@tanstack/react-router";
import { invoke } from "@tauri-apps/api/core";
import { useEffect, useState, type ReactNode } from "react";
import { Card, Meter, Page, Sparkline } from "@/components/fx";
import { RestorePointButton } from "@/components/RestorePointButton";
import { useSnapshot } from "@/lib/live";

export const Route = createFileRoute("/")({ component: Dashboard });

interface Info { admin: boolean; cpu: string; gpu: string; ram_gb: number; restore_point: boolean }

function Stat({ label, value, unit, note, children }: { label: string; value: string; unit?: string; note?: string; children?: ReactNode }) {
  return (
    <Card>
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="num mt-4 text-4xl text-foreground">{value} <span className="text-base text-muted-foreground">{unit}</span></p>
      <p className="mt-2 truncate text-xs text-muted-foreground" title={note}>{note}</p>
      <div className="mt-4">{children}</div>
    </Card>
  );
}

function Dashboard() {
  const { s, history, error } = useSnapshot();
  const [info, setInfo] = useState<Info>();
  const [failed, setFailed] = useState("");
  const load = () => { invoke<Info>("system_info").then(setInfo).catch((e) => setFailed(String(e))); };
  useEffect(load, []);
  const disk = s?.disks[0];
  const ready = info?.admin && info.restore_point;
  return (
    <Page title="System overview" summary="Live readings from this PC." actions={<button onClick={load} className="rounded-md border px-4 py-2 text-sm text-foreground hover:bg-hover">Check again</button>}>
      {(error || failed) && <p role="alert" className="text-sm text-warn">{error || failed}</p>}
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-lg border bg-raised p-6">
        <div>
          <h2 className="text-lg">{!info ? "Checking your PC…" : ready ? "Ready for changes" : info.admin ? "Create a restore point first" : "Run as administrator to make changes"}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{ready ? "A restore point was found." : "Tweaks need administrator access and at least one restore point."}</p>
        </div>
        <RestorePointButton />
      </section>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="CPU usage" value={s ? `${Math.round(s.cpu)}` : "…"} unit="%" note={info?.cpu}>
          <Sparkline values={history.map((h) => h.cpu)} max={100} />
        </Stat>
        <Stat label="Memory in use" value={s && info ? (s.ram / 100 * info.ram_gb).toFixed(1) : "…"} unit={info && `/ ${info.ram_gb.toFixed(0)} GB`} note={s && `${Math.round(s.ram)}% in use`}>
          <Meter label="Memory" value={Math.round(s?.ram ?? 0)} />
        </Stat>
        <Stat label={disk ? `Storage ${disk.name}` : "Storage"} value={disk ? disk.used_gb.toFixed(0) : "…"} unit={disk && `/ ${disk.total_gb.toFixed(0)} GB`} note={disk && `${(disk.total_gb - disk.used_gb).toFixed(0)} GB free`}>
          <Meter label="Used" value={Math.round(disk?.used_percent ?? 0)} />
        </Stat>
        <Stat label="Processes" value={s ? `${s.processes}` : "…"} note="Running now">
          <Sparkline values={history.map((h) => h.processes)} max={500} />
        </Stat>
      </div>
      <Card title="Graphics">
        <p className="text-sm text-foreground">{info ? info.gpu || "Not available" : "…"}</p>
        <Link to="/tweaks" className="mt-4 inline-block text-sm text-primary">Open optimizations</Link>
      </Card>
    </Page>
  );
}
