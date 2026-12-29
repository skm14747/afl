"use client";

import React, { useEffect, useState } from "react";
import { Flame, Heart, MessageSquare, Clock } from "lucide-react";
import { Card } from "@/components/ui/Card";

function ScoreRing({
  score,
  size = 120,
  label,
  animate,
}: {
  score: number;
  size?: number;
  label: string;
  animate: boolean;
}) {
  const radius = (size - 12) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const color =
    score >= 80
      ? "var(--cosmic-rose)"
      : score >= 60
        ? "var(--rose-gold)"
        : "var(--crimson-love)";

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90" aria-hidden>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="var(--color-border)"
            strokeWidth="8"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{
              transition: animate ? "stroke-dashoffset 0.8s ease" : "none",
            }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span
            className="font-semibold"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: size > 100 ? "1.75rem" : "1.25rem",
              color: "var(--color-fg)",
            }}
          >
            {score}%
          </span>
        </div>
      </div>
      <span className="text-xs text-[var(--color-muted-fg)] font-medium uppercase tracking-wider">
        {label}
      </span>
    </div>
  );
}

function DimensionBar({
  label,
  score,
  icon,
  animate,
}: {
  label: string;
  score: number;
  icon: React.ReactNode;
  animate: boolean;
}) {
  const color =
    score >= 80
      ? "var(--cosmic-rose)"
      : score >= 60
        ? "var(--rose-gold)"
        : "var(--crimson-love)";

  return (
    <div className="flex items-center gap-3">
      <div className="text-[var(--color-muted-fg)] w-5">{icon}</div>
      <div className="flex-1">
        <div className="flex justify-between mb-1">
          <span className="text-sm font-medium">{label}</span>
          <span className="text-sm font-semibold" style={{ color }}>
            {score}%
          </span>
        </div>
        <div className="h-2 bg-[var(--color-muted)] rounded-full overflow-hidden">
          <div
            className="h-full rounded-full"
            style={{
              width: `${score}%`,
              backgroundColor: color,
              transition: animate ? "width 0.7s ease" : "none",
            }}
          />
        </div>
      </div>
    </div>
  );
}

export function PairScorePanel({
  overall,
  romance,
  emotion,
  communication,
  longTerm,
}: {
  overall: number;
  romance: number;
  emotion: number;
  communication: number;
  longTerm: number;
}) {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setAnimate(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <>
      <div className="flex flex-wrap justify-center gap-8 mb-12">
        <ScoreRing score={overall} size={140} label="Overall" animate={animate} />
        <ScoreRing score={romance} label="Romance" animate={animate} />
        <ScoreRing score={emotion} label="Emotion" animate={animate} />
        <ScoreRing score={communication} label="Communication" animate={animate} />
        <ScoreRing score={longTerm} label="Long-term" animate={animate} />
      </div>

      <Card variant="default" padding="lg" className="max-w-2xl mx-auto">
        <div className="space-y-5">
          <DimensionBar
            label="Romantic Chemistry"
            score={romance}
            icon={<Flame className="w-4 h-4" />}
            animate={animate}
          />
          <DimensionBar
            label="Emotional Bond"
            score={emotion}
            icon={<Heart className="w-4 h-4" />}
            animate={animate}
          />
          <DimensionBar
            label="Communication"
            score={communication}
            icon={<MessageSquare className="w-4 h-4" />}
            animate={animate}
          />
          <DimensionBar
            label="Long-term Potential"
            score={longTerm}
            icon={<Clock className="w-4 h-4" />}
            animate={animate}
          />
        </div>
      </Card>
    </>
  );
}
