"use client";

import React, { useState, useRef, useCallback } from "react";
import { Sun, Moon, Zap, Battery, BatteryCharging, House } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

export default function HeroSunWidget() {
  const [sunPosition, setSunPosition] = useState<number>(62); // 0 = dawn, 100 = dusk
  const reduceMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  // Derived values
  const t = sunPosition / 100; // 0..1
  const intensity = Math.max(0, Math.sin(t * Math.PI)); // 0 at edges, 1 at midday
  const powerKw = Math.max(0, Number((intensity * 5.0).toFixed(1))); // illustrative 5kW system
  const isNight = sunPosition < 12 || sunPosition > 88;
  const skyTop = isNight ? "#0b1a2e" : `rgb(${Math.round(15 + (1 - intensity) * 30)}, ${Math.round(42 + intensity * 80)}, ${Math.round(74 + intensity * 120)})`;
  const skyBottom = isNight ? "#142033" : `rgb(${Math.round(120 + intensity * 60)}, ${Math.round(160 + intensity * 60)}, ${Math.round(200 + intensity * 55)})`;
  const sunX = 60 + t * 380; // within 500px viewbox
  const sunY = 140 - Math.sin(t * Math.PI) * 100;
  const shadowSkew = (0.5 - t) * 18;
  const shadowScale = 0.4 + (1 - intensity) * 0.6;
  const panelGlow = 0.25 + intensity * 0.75;

  const updateFromClientX = useCallback((clientX: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    setSunPosition(Math.round(ratio * 100));
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    draggingRef.current = true;
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    updateFromClientX(e.clientX);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };
  const onPointerUp = () => {
    draggingRef.current = false;
  };

  return (
    <div className="bg-slate-900 rounded-3xl border border-slate-800 p-5 sm:p-6 shadow-2xl text-white relative overflow-hidden">
      <div
        className="absolute -top-20 -right-20 w-64 h-64 rounded-full blur-3xl pointer-events-none transition-opacity duration-500 motion-reduce:transition-none"
        style={{ background: `rgba(245, 163, 0, ${0.12 + intensity * 0.25})` }}
        aria-hidden="true"
      />

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4 relative">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sun/10 text-sun text-xs font-semibold border border-sun/20 mb-2">
            <Sun className="w-3.5 h-3.5" /> Interactive Solar Simulator
          </span>
          <h2 className="text-lg sm:text-xl font-bold font-heading">Drag the sun. See your roof generate power.</h2>
          <p className="text-xs text-slate-400 mt-1">Move from morning to evening to watch panel output change.</p>
        </div>
        <div className="bg-slate-950/80 border border-slate-700 px-4 py-3 rounded-2xl flex items-center gap-3 min-w-[170px]">
          <div className="w-10 h-10 rounded-xl bg-sun/20 flex items-center justify-center text-sun">
            {isNight ? <Battery className="w-5 h-5" /> : <Zap className="w-5 h-5" />}
          </div>
          <div>
            <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Live Output (5 kW)</div>
            <div className="text-lg font-bold text-sun font-heading tabular-nums">
              {powerKw.toFixed(1)} <span className="text-xs font-medium text-slate-300">kW</span>
            </div>
            <div className="text-[10px] text-slate-400">{isNight ? "Battery / grid mode" : "Generating clean power"}</div>
          </div>
        </div>
      </div>

      {/* SVG Scene */}
      <motion.div
        className="rounded-2xl border border-slate-800 overflow-hidden bg-slate-950"
        initial={reduceMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
      >
        <svg viewBox="0 0 500 220" className="w-full h-auto block" role="img" aria-label="Illustration of a house with rooftop solar panels. The sun position controls how much power the panels generate.">
          <defs>
            <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={skyTop} />
              <stop offset="100%" stopColor={skyBottom} />
            </linearGradient>
            <linearGradient id="panelGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1e3a5f" />
              <stop offset="100%" stopColor="#0f2744" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Sky */}
          <rect x="0" y="0" width="500" height="220" fill="url(#skyGrad)" />

          {/* Stars when night */}
          {isNight && (
            <g fill="#fff" opacity="0.7">
              <circle cx="60" cy="30" r="1.2" /><circle cx="140" cy="50" r="1" /><circle cx="220" cy="25" r="1.3" />
              <circle cx="320" cy="45" r="1" /><circle cx="410" cy="28" r="1.4" /><circle cx="460" cy="60" r="0.9" />
            </g>
          )}

          {/* Ground */}
          <rect x="0" y="170" width="500" height="50" fill={isNight ? "#1a2433" : "#7a9b6a"} />
          <rect x="0" y="170" width="500" height="6" fill={isNight ? "#223044" : "#8fb07a"} />

          {/* Sun / Moon (draggable target visual) */}
          <g style={{ cursor: "grab" }}>
            <circle cx={sunX} cy={sunY} r="22" fill={isNight ? "#dbe4f0" : "#F5A300"} opacity={isNight ? 0.9 : 0.25} />
            <circle cx={sunX} cy={sunY} r="14" fill={isNight ? "#eef2f7" : "#FFC44D"} filter={isNight ? undefined : "url(#glow)"} />
            {isNight && <circle cx={sunX + 5} cy={sunY - 3} r="10" fill={skyTop} />}
          </g>

          {/* Sun rays */}
          {!isNight && intensity > 0.2 && (
            <g stroke="#F5A300" strokeWidth="2" strokeLinecap="round" opacity={intensity * 0.8}>
              {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
                const rad = (a * Math.PI) / 180;
                return (
                  <line
                    key={a}
                    x1={sunX + Math.cos(rad) * 20}
                    y1={sunY + Math.sin(rad) * 20}
                    x2={sunX + Math.cos(rad) * 28}
                    y2={sunY + Math.sin(rad) * 28}
                  />
                );
              })}
            </g>
          )}

          {/* House body */}
          <g transform="translate(150, 78)">
            {/* Shadow */}
            <ellipse
              cx={75 + shadowSkew * 2}
              cy="100"
              rx={70 * shadowScale}
              ry="8"
              fill="rgba(0,0,0,0.2)"
              transform={`skewX(${shadowSkew})`}
            />
            {/* Walls */}
            <rect x="20" y="45" width="150" height="55" rx="2" fill="#F7F9FC" stroke="#d7dde5" />
            {/* Door */}
            <rect x="88" y="65" width="24" height="35" rx="2" fill="#0F2A4A" />
            <circle cx="107" cy="84" r="1.5" fill="#F5A300" />
            {/* Windows */}
            <rect x="35" y="60" width="28" height="20" rx="2" fill={isNight ? "#F5A300" : "#cfe8ff"} stroke="#b8c7d9" />
            <line x1="49" y1="60" x2="49" y2="80" stroke="#b8c7d9" />
            <line x1="35" y1="70" x2="63" y2="70" stroke="#b8c7d9" />
            <rect x="127" y="60" width="28" height="20" rx="2" fill={isNight ? "#F5A300" : "#cfe8ff"} stroke="#b8c7d9" />
            <line x1="141" y1="60" x2="141" y2="80" stroke="#b8c7d9" />
            <line x1="127" y1="70" x2="155" y2="70" stroke="#b8c7d9" />

            {/* Roof */}
            <polygon points="95,-5 185,48 5,48" fill="#334a63" stroke="#263a50" />
            <polygon points="95,-5 185,48 170,48 95,8 20,48 5,48" fill="#3d5a78" />

            {/* Solar panels on roof */}
            <g transform="translate(28, 18) skewY(-0)">
              {[
                { x: 0, y: 10 },
                { x: 34, y: 10 },
                { x: 68, y: 10 },
                { x: 17, y: -8 },
                { x: 51, y: -8 },
              ].map((p, i) => (
                <g key={i} transform={`translate(${p.x}, ${p.y})`}>
                  <rect
                    x="0"
                    y="0"
                    width="30"
                    height="16"
                    rx="1.5"
                    fill="url(#panelGrad)"
                    stroke={intensity > 0.3 ? "#5aa0d8" : "#3a5570"}
                    strokeWidth="0.8"
                    style={{ filter: intensity > 0.4 ? `drop-shadow(0 0 ${4 * intensity}px rgba(90,160,216,${panelGlow}))` : undefined }}
                  />
                  <line x1="10" y1="0" x2="10" y2="16" stroke="#4a6a8a" strokeWidth="0.5" />
                  <line x1="20" y1="0" x2="20" y2="16" stroke="#4a6a8a" strokeWidth="0.5" />
                  <line x1="0" y1="8" x2="30" y2="8" stroke="#4a6a8a" strokeWidth="0.5" />
                  {/* glint */}
                  {intensity > 0.5 && <rect x="2" y="2" width="8" height="3" rx="0.5" fill={`rgba(180,220,255,${intensity * 0.25})`} />}
                </g>
              ))}
            </g>
          </g>

          {/* Energy flow line to a small home/battery icon */}
          <g>
            <path
              d="M330 135 C 360 135, 370 135, 395 135"
              fill="none"
              stroke={isNight ? "#64748b" : "#F5A300"}
              strokeWidth="2.5"
              strokeDasharray="6 4"
              opacity={0.4 + intensity * 0.6}
            >
              {!isNight && !reduceMotion && (
                <animate attributeName="stroke-dashoffset" from="20" to="0" dur="1.2s" repeatCount="indefinite" />
              )}
            </path>
            <circle cx="400" cy="135" r="16" fill="#0F2A4A" stroke={isNight ? "#64748b" : "#1F7A4D"} strokeWidth="2" />
            {isNight ? (
              <BatteryCharging x={391} y={126} width={18} height={18} color="#F5A300" aria-hidden="true" />
            ) : (
              <House x={391} y={126} width={18} height={18} color="#F7F9FC" aria-hidden="true" />
            )}
            <text x="400" y="162" textAnchor="middle" fontSize="8" fill="#d7e2ee" fontFamily="sans-serif">
              {isNight ? "Battery backup" : "Home powered"}
            </text>
          </g>

          {/* Label */}
          <text x="250" y="212" textAnchor="middle" fontSize="9" fill={isNight ? "#9fb0c5" : "#f4f8ec"} fontFamily="sans-serif" fontWeight="600">
            {isNight ? "Evening mode: stored energy keeps your home running" : "Daytime: panels convert sunlight into clean electricity"}
          </text>
        </svg>

        {/* Draggable track + keyboard-accessible slider */}
        <div className="px-4 sm:px-6 py-4 bg-slate-950 border-t border-slate-800 space-y-3">
          <div
            ref={trackRef}
            className="relative h-10 flex items-center cursor-pointer select-none touch-none"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerLeave={onPointerUp}
            aria-hidden="true"
          >
            <div className="absolute inset-x-0 h-2 rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-sun via-sun to-orange-400 transition-all motion-reduce:transition-none"
                style={{ width: `${sunPosition}%` }}
              />
            </div>
            <div
              className="absolute w-8 h-8 -ml-4 rounded-full bg-sun border-2 border-white shadow-lg flex items-center justify-center text-navy transition-all motion-reduce:transition-none"
              style={{ left: `${sunPosition}%` }}
            >
              {isNight ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-[11px] text-slate-400 font-medium w-12">6 AM</span>
            <input
              type="range"
              min={0}
              max={100}
              value={sunPosition}
              onChange={(e) => setSunPosition(Number(e.target.value))}
              className="w-full accent-sun cursor-pointer h-2 bg-transparent"
              aria-label="Set sun position from morning to evening"
            />
            <span className="text-[11px] text-slate-400 font-medium w-12 text-right">6 PM</span>
          </div>
          <p className="text-[10px] text-slate-500 text-center">
            Tip: drag the sun or use the slider (keyboard arrows) to see generation change. <span className="text-slate-400">Illustrative only.</span>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
