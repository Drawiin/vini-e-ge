"use client";

import { useEffect, useState } from "react";

const WEDDING_DATE = new Date("2026-03-21T20:00:00-03:00");

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeLeft(): TimeLeft {
  const now = new Date();
  const diff = Math.max(WEDDING_DATE.getTime() - now.getTime(), 0);

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

const units: { key: keyof TimeLeft; label: string }[] = [
  { key: "days", label: "Dias" },
  { key: "hours", label: "Horas" },
  { key: "minutes", label: "Minutos" },
  { key: "seconds", label: "Segundos" },
];

export function Countdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setTimeLeft(getTimeLeft());
    const id = setInterval(() => setTimeLeft(getTimeLeft()), 1_000);
    return () => clearInterval(id);
  }, []);

  if (!timeLeft) return null;

  return (
    <div className="flex items-center gap-8">
      {units.map(({ key, label }) => (
        <div key={key} className="flex flex-col items-center gap-1">
          <span className="font-serif text-4xl font-light md:text-5xl">
            {String(timeLeft[key]).padStart(2, "0")}
          </span>
          <span className="text-[0.6rem] font-semibold uppercase tracking-[0.35em] text-white/60">
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}
