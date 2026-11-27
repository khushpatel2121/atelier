"use client";

import { useEffect, useState } from "react";

// Live local time at the studio. Runs only in the browser (the server can't know "now" at
// build time), so it renders an empty placeholder first and fills in after mount.
export default function StudioClock({ timeZone = "Asia/Kolkata" }: { timeZone?: string }) {
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () =>
      setTime(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone }).format(new Date()));
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 15000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, [timeZone]);

  return <span className="tabular-nums">{time || "--:--"}</span>;
}
