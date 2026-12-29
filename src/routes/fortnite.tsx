import { createFileRoute } from "@tanstack/react-router";
import { invoke } from "@tauri-apps/api/core";
import { useState } from "react";
import { Card, Page } from "@/components/fx";

export const Route = createFileRoute("/fortnite")({ component: Fortnite });

const GUIDE = [
  ["Window mode", "Fullscreen"],
  ["Resolution", "Your monitor's native resolution"],
  ["Rendering mode", "Performance (restart the game after changing)"],
  ["3D resolution", "100%. Lower it only if you cannot hold your frame rate"],
  ["View distance", "Near on weak PCs, Medium if it stays smooth"],
  ["Textures and meshes", "Low"],
  ["VSync", "Off"],
  ["Frame rate limit", "A number you can hold: 60 on a 60 Hz or weak PC, otherwise match your screen (144, 165 or 240)"],
  ["NVIDIA Reflex", "On, if your graphics card offers it"],
  ["Record replays", "Off, including large team and creative replays"],
  ["High resolution textures", "Off (in the launcher's Fortnite options)"],
  ["Show FPS", "On, to compare changes"],
];

function Fortnite() {
  const [message, setMessage] = useState("");
  const run = (cmd: string) =>
    invoke<string>(cmd).then(setMessage).catch((e) => setMessage(String(e)));
  const button = "rounded-md border px-4 py-2 text-sm font-medium hover:border-line-strong";

  return (
    <Page title="Fortnite" summary="Recommended settings to set in the game. Results depend on your PC, so change one thing at a time and compare.">
      <Card title="Best settings for FPS">
        <dl className="divide-y text-sm">{GUIDE.map(([k, v]) => (
          <div key={k} className="grid gap-1 py-3 sm:grid-cols-[14rem_1fr]"><dt className="text-muted-foreground">{k}</dt><dd className="text-foreground">{v}</dd></div>
        ))}</dl>
      </Card>
      <Card title="Quick apply">
        <p className="text-sm text-muted-foreground">Sets shadows, effects and post processing to low. Your settings are backed up first. Close Fortnite before using it.</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <button className={`${button} border-primary`} onClick={() => run("apply_fortnite")}>Apply settings</button>
          <button className={button} onClick={() => run("restore_fortnite")}>Restore my settings</button>
        </div>
        <p role="status" className="mt-4 text-sm">{message}</p>
      </Card>
    </Page>
  );
}
