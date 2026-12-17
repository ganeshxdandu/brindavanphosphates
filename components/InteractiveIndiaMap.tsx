"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  INDIA_MAP_VIEWBOX,
  INDIA_PRESENCE_STATES,
} from "@/data/indiaStatesPaths";

interface ConnectorGeometry {
  points: string;
  labelX: number;
  labelY: number;
  textAnchor: "start" | "end";
}

const STATE_CONNECTORS: Record<string, ConnectorGeometry> = {
  uttarakhand: {
    points: "84,67 118,44 146,44",
    labelX: 151,
    labelY: 44,
    textAnchor: "start",
  },
  "uttar-pradesh": {
    points: "95,111 134,111 146,111",
    labelX: 151,
    labelY: 111,
    textAnchor: "start",
  },
  gujarat: {
    points: "29,138 2,138 -10,138",
    labelX: -15,
    labelY: 138,
    textAnchor: "end",
  },
  karnataka: {
    points: "69,210 18,210 -10,210",
    labelX: -15,
    labelY: 210,
    textAnchor: "end",
  },
};

/**
 * Interactive & animated India presence map overlay for the 4-state bento card.
 * Cycles through Uttarakhand, Uttar Pradesh, Gujarat, and Karnataka with connector
 * callouts and responds immediately to hover, tap, or keyboard focus.
 */
export function InteractiveIndiaMap() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % INDIA_PRESENCE_STATES.length);
    }, 2800);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  return (
    <div
      className="relative z-10 mt-2 flex min-h-0 flex-1 items-center justify-center"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      <div className="relative aspect-[246/275] h-[86%] max-h-full max-w-[66%] sm:h-[88%] sm:max-w-[68%] md:translate-x-8 lg:h-full lg:max-w-full lg:translate-x-3">
        <Image
          src="/indian-map.svg?v=3"
          alt="India map highlighting Uttarakhand, Uttar Pradesh, Gujarat, and Karnataka"
          width={246}
          height={275}
          unoptimized
          className="pointer-events-none h-full w-full object-contain opacity-90 select-none"
        />

        {/* Interactive Vector Overlay aligned 1:1 with public/indian-map.svg */}
        <svg
          viewBox={INDIA_MAP_VIEWBOX}
          aria-label="Interactive state highlights"
          className="absolute inset-0 h-full w-full overflow-visible"
        >
          {INDIA_PRESENCE_STATES.map((state, index) => {
            const active = index === activeIndex;
            const connector = STATE_CONNECTORS[state.id];

            return (
              <g
                key={state.id}
                role="button"
                tabIndex={0}
                aria-label={state.name}
                aria-pressed={active}
                onMouseEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setActiveIndex(index);
                  }
                }}
                className="cursor-pointer focus:outline-none"
              >
                <path
                  d={state.d}
                  fill="#ffffff"
                  fillOpacity={active ? 1 : 0.72}
                  stroke={active ? "#ffffff" : "#12616D"}
                  strokeWidth={active ? 1 : 0.45}
                  style={{
                    filter: active
                      ? "drop-shadow(0 0 8px rgba(255,255,255,0.45))"
                      : undefined,
                  }}
                  className="transition-all duration-300 ease-out motion-reduce:transition-none"
                />

                {/* Pulse ring on active state */}
                {active && (
                  <circle
                    cx={state.cx}
                    cy={state.cy}
                    r={6}
                    fill="none"
                    stroke="#12616D"
                    strokeWidth={1.8}
                    style={{
                      transformOrigin: `${state.cx}px ${state.cy}px`,
                      animation:
                        "map-beacon-pulse 2.2s cubic-bezier(0.22, 1, 0.36, 1) infinite",
                    }}
                    className="pointer-events-none motion-reduce:hidden"
                  />
                )}

                {/* Crisp hub marker dot */}
                <circle
                  cx={state.cx}
                  cy={state.cy}
                  r={active ? 3.2 : 2}
                  fill={active ? "#12616D" : "#35A7B6"}
                  stroke="#ffffff"
                  strokeWidth={active ? 1.2 : 0.8}
                  className="pointer-events-none transition-all duration-300 motion-reduce:transition-none"
                />

                {/* Connector line + state name */}
                {connector && (
                  <g className="pointer-events-none">
                    <polyline
                      points={connector.points}
                      fill="none"
                      stroke="#ffffff"
                      strokeOpacity={active ? 0.95 : 0.42}
                      strokeWidth={active ? 1.15 : 0.8}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="transition-all duration-300 motion-reduce:transition-none"
                    />
                    <text
                      x={connector.labelX}
                      y={connector.labelY}
                      textAnchor={connector.textAnchor}
                      dominantBaseline="central"
                      fill="#ffffff"
                      fillOpacity={active ? 1 : 0.72}
                      fontSize="11.5"
                      fontWeight={active ? 600 : 400}
                      fontFamily="var(--font-plus-jakarta), sans-serif"
                      letterSpacing="-0.02em"
                      className="transition-all duration-300 select-none motion-reduce:transition-none"
                    >
                      {state.name}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
