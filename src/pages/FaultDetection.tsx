import React, { useState, useEffect } from 'react';

const HOURS = 24;

function baseSeries() {
  const roomTemp: number[] = [], heatValve: number[] = [], coolValve: number[] = [], co2: number[] = [];
  for (let i = 0; i < HOURS; i++) {
    roomTemp.push(+(72 + 1.5 * Math.sin((i / 24) * 4 * Math.PI)).toFixed(2));
    heatValve.push(+((i < 7 || i >= 21) ? Math.max(0, 30 + 10 * Math.sin(i)) : (i >= 7 && i < 10 ? Math.max(0, 20 - (i - 7) * 7) : 0)).toFixed(1));
    coolValve.push(+((i >= 11 && i < 19) ? Math.max(0, 25 + 10 * Math.sin(i)) : 0).toFixed(1));
    co2.push(Math.round(500 + 300 * Math.max(0, Math.sin(((i - 6) / 24) * 2 * Math.PI))));
  }
  return { roomTemp, heatValve, coolValve, co2 };
}

function buildScenario(name: string) {
  const d = baseSeries();
  if (name === 'stuck') {
    for (let i = 12; i <= 21; i++) d.roomTemp[i] = 72.0;
  } else if (name === 'economizer') {
    for (let i = 11; i <= 14; i++) { d.heatValve[i] = 35; d.coolValve[i] = 32; }
  } else if (name === 'drift') {
    for (let i = 0; i < HOURS; i++) d.roomTemp[i] = +(70 + i * 0.65).toFixed(2);
  } else if (name === 'persistence') {
    for (let i = 9; i <= 16; i++) d.co2[i] = 1150;
  }
  return d;
}

function detectStuck(arr: number[], epsilon = 0.05, minRun = 6) {
  let best = 1, bestStart = 0, run = 1;
  for (let i = 1; i < arr.length; i++) {
    if (Math.abs(arr[i] - arr[i - 1]) <= epsilon) { run++; if (run > best) { best = run; bestStart = i - run + 1; } }
    else run = 1;
  }
  return { triggered: best >= minRun, maxRun: best, startIdx: bestStart };
}

function detectSimultaneous(heat: number[], cool: number[], threshold = 20, minRun = 2) {
  const idxs: number[] = [];
  for (let i = 0; i < heat.length; i++) if (heat[i] > threshold && cool[i] > threshold) idxs.push(i);
  return { triggered: idxs.length >= minRun, count: idxs.length, indices: idxs };
}

function linreg(arr: number[]) {
  const n = arr.length; let sx = 0, sy = 0, sxy = 0, sxx = 0;
  arr.forEach((y, x) => { sx += x; sy += y; sxy += x * y; sxx += x * x; });
  const slope = (n * sxy - sx * sy) / (n * sxx - sx * sx);
  const intercept = (sy - slope * sx) / n;
  return { slope, intercept };
}

function detectDrift(arr: number[], maxSlope = 0.3) {
  const { slope, intercept } = linreg(arr);
  return { triggered: Math.abs(slope) > maxSlope, slope, intercept };
}

function detectPersistence(arr: number[], normMin: number, normMax: number, minRun = 4) {
  let best = 0, run = 0, bestStart = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] < normMin || arr[i] > normMax) { run++; if (run > best) { best = run; bestStart = i - run + 1; } }
    else run = 0;
  }
  return { triggered: best >= minRun, maxRun: best, startIdx: bestStart };
}

function Sparkline({ arr, yMin, yMax, color = 'var(--amber)', regression = null, highlightRange = null }: any) {
  const w = 300, h = 70, pad = 6;
  const lo = yMin !== undefined ? yMin : Math.min(...arr);
  const hi = yMax !== undefined ? yMax : Math.max(...arr);
  const xStep = (w - 2 * pad) / (arr.length - 1);
  const toY = (v: number) => h - pad - ((v - lo) / (hi - lo)) * (h - 2 * pad);
  const pts = arr.map((v: number, i: number) => `${(pad + i * xStep).toFixed(1)},${toY(v).toFixed(1)}`).join(' ');

  let highlight = null;
  if (highlightRange) {
    const [s, e] = highlightRange;
    const x1 = pad + s * xStep, x2 = pad + e * xStep;
    highlight = <rect x={x1.toFixed(1)} y="0" width={(x2 - x1).toFixed(1)} height={h} fill="var(--fault)" opacity="0.12" />;
  }

  let regLine = null;
  if (regression) {
    const y0 = toY(regression.intercept);
    const yN = toY(regression.slope * (arr.length - 1) + regression.intercept);
    regLine = <line x1={pad} y1={y0.toFixed(1)} x2={w - pad} y2={yN.toFixed(1)} stroke="var(--fault)" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.85" />;
  }

  return (
    <svg className="w-full h-[70px] block" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
      {highlight}
      {regLine}
      <polyline points={pts} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const SCENARIOS = [
  { id: 'normal', label: 'Normal Operation' },
  { id: 'stuck', label: 'Stuck Sensor' },
  { id: 'economizer', label: 'Economizer Fault' },
  { id: 'drift', label: 'Sensor Drift' },
  { id: 'persistence', label: 'CO₂ Persistence' },
];

export function FaultDetection() {
  const [currentScenario, setCurrentScenario] = useState('normal');
  const d = buildScenario(currentScenario);

  const stuck = detectStuck(d.roomTemp, 0.05, 6);
  const simul = detectSimultaneous(d.heatValve, d.coolValve, 20, 2);
  const drift = detectDrift(d.roomTemp, 0.3);
  const persist = detectPersistence(d.co2, 400, 1000, 4);

  const cards = [
    {
      num: '01', name: 'Stuck Sensor Detection',
      desc: 'Flags a reading that hasn’t meaningfully changed over a long window — usually a frozen sensor, not a stable room.',
      triggered: stuck.triggered,
      spark: <Sparkline arr={d.roomTemp} yMin={66} yMax={90} highlightRange={stuck.triggered ? [stuck.startIdx, stuck.startIdx + stuck.maxRun - 1] : null} />,
      line: stuck.triggered
        ? <><b className="font-bold">FLAT for {stuck.maxRun} consecutive hrs</b> — Room Temp held at {d.roomTemp[stuck.startIdx].toFixed(1)}°F from hr {stuck.startIdx} to hr {stuck.startIdx + stuck.maxRun - 1}.</>
        : `Longest flat run: ${stuck.maxRun} hr(s) — below the 6-hr threshold. Sensor is reporting normally.`,
      status: stuck.triggered ? 'fault' : 'ok',
      detailNote: 'Threshold: ±0.05°F change over ≥6 consecutive hours.'
    },
    {
      num: '02', name: 'Simultaneous Heating / Cooling',
      desc: 'Heating and cooling valves both open past threshold at once — classic economizer or valve-stuck fault, wastes real energy.',
      triggered: simul.triggered,
      spark: (
        <>
          <div className="absolute inset-0">
            <Sparkline arr={d.heatValve} yMin={0} yMax={50} color="var(--warn)" highlightRange={simul.triggered ? [simul.indices[0], simul.indices[simul.indices.length - 1]] : null} />
          </div>
          <div className="relative">
            <Sparkline arr={d.coolValve} yMin={0} yMax={50} color="var(--amber)" />
          </div>
        </>
      ),
      line: simul.triggered
        ? <><b className="font-bold">Overlap for {simul.count} hrs</b> — heat and cool valves both &gt;20% open simultaneously.</>
        : `No sustained overlap detected — heat/cool staging looks properly sequenced.`,
      status: simul.triggered ? 'fault' : 'ok',
      detailNote: 'Threshold: both valves >20% open for ≥2 consecutive hours. (Amber line = heat, gold line = cool)'
    },
    {
      num: '03', name: 'Drift Detection (Slope)',
      desc: 'Fits a trend line to recent readings — catches slow calibration drift that a single-point range check would miss entirely.',
      triggered: drift.triggered,
      spark: <Sparkline arr={d.roomTemp} yMin={65} yMax={90} regression={drift} />,
      line: drift.triggered
        ? <><b className="font-bold">Slope {drift.slope >= 0 ? '+' : ''}{drift.slope.toFixed(2)}°F/hr</b> — exceeds the ±0.3°F/hr plausible drift limit.</>
        : `Slope ${drift.slope >= 0 ? '+' : ''}${drift.slope.toFixed(2)}°F/hr — within normal variation.`,
      status: drift.triggered ? 'warn' : 'ok',
      detailNote: 'Threshold: |slope| > 0.3°F/hr over the 24-hr window (dashed line = fitted trend).'
    },
    {
      num: '04', name: 'Out-of-Range Persistence',
      desc: 'Distinguishes a brief spike (ignore) from a sustained condition (act) — requires several consecutive hours outside normal band.',
      triggered: persist.triggered,
      spark: <Sparkline arr={d.co2} yMin={380} yMax={1300} color="var(--warn)" highlightRange={persist.triggered ? [persist.startIdx, persist.startIdx + persist.maxRun - 1] : null} />,
      line: persist.triggered
        ? <><b className="font-bold">Out of range for {persist.maxRun} consecutive hrs</b> — CO₂ above 1000 ppm from hr {persist.startIdx} to hr {persist.startIdx + persist.maxRun - 1}.</>
        : `Longest out-of-range run: ${persist.maxRun} hr(s) — below the 4-hr persistence threshold.`,
      status: persist.triggered ? 'warn' : 'ok',
      detailNote: 'Threshold: outside 400–1000 ppm for ≥4 consecutive hours (a single spike does not trigger this).'
    },
  ];

  let faultCount = 0, warnCount = 0;
  cards.forEach(c => {
    if (c.status === 'fault') faultCount++;
    if (c.status === 'warn') warnCount++;
  });

  return (
    <div className="fault-theme flex-1 w-full bg-[#050505] text-[#ffffff] font-sans">
      <style dangerouslySetInnerHTML={{__html: `
        .fault-theme {
          --panel-bg:#050505;
          --panel-bg-2:#0a0a0a;
          --panel-inset:#000000;
          --hairline:#262626;
          --text-hi:#ffffff;
          --text-mid:#a3a3a3;
          --text-dim:#737373;
          --amber:#f97316;
          --amber-dim:#9a3412;
          --green:#22c55e;
          --green-dim:#14532d;
          --warn:#eab308;
          --warn-dim:#713f12;
          --fault:#ef4444;
          --fault-dim:#7f1d1d;
          --radius:0px;
        }
      `}} />
      <div className="max-w-[920px] mx-auto px-4 py-8 pb-16">
        <div className="font-mono text-[11px] tracking-[0.18em] text-[#f97316] flex items-center gap-2 mb-2.5 uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e] shadow-[0_0_6px_1px_#22c55e] animate-pulse"></span>
          AUTOMATIONSOLVE / FAULT DETECTION ENGINE
        </div>
        <h1 className="font-bold text-3xl md:text-4xl leading-tight mb-2 tracking-tight">Fault Detection Rules</h1>
        <p className="text-[#a3a3a3] text-[14.5px] leading-[1.55] max-w-[62ch] mb-6">Four rule-based checks run against 24 hours of sensor history to catch problems a single reading would miss — stuck sensors, simultaneous heat/cool, slope-based drift, and sustained out-of-range conditions.</p>
        
        <div className="inline-flex items-center gap-1.5 font-mono text-[10.5px] tracking-[0.08em] text-[#737373] border border-dashed border-[#262626] px-2.5 py-1.5 mb-5 uppercase">
          ● DEMO — synthetic 24-hr data. Swap scenarios below to see each rule fire.
        </div>

        <div className="bg-[#0a0a0a] border border-[#262626] p-5 pb-6 mb-5 relative shadow-[inset_0_1px_0_rgba(255,255,255,0.03),0_12px_30px_-14px_rgba(0,0,0,0.6)]">
          <div className="absolute w-[5px] h-[5px] rounded-full top-[9px] left-[9px]" style={{background: 'radial-gradient(circle at 35% 35%, #55595b, #16181a 70%)'}}></div>
          <div className="absolute w-[5px] h-[5px] rounded-full top-[9px] right-[9px]" style={{background: 'radial-gradient(circle at 35% 35%, #55595b, #16181a 70%)'}}></div>
          <div className="absolute w-[5px] h-[5px] rounded-full bottom-[9px] left-[9px]" style={{background: 'radial-gradient(circle at 35% 35%, #55595b, #16181a 70%)'}}></div>
          <div className="absolute w-[5px] h-[5px] rounded-full bottom-[9px] right-[9px]" style={{background: 'radial-gradient(circle at 35% 35%, #55595b, #16181a 70%)'}}></div>
          
          <div className="font-mono text-[10.5px] tracking-[0.14em] text-[#737373] uppercase mb-3.5">Load scenario</div>
          <div className="flex flex-wrap gap-[7px]">
            {SCENARIOS.map(s => (
              <div 
                key={s.id}
                className={`font-mono text-xs px-3 py-2 border cursor-pointer transition-colors duration-150 ${currentScenario === s.id ? 'border-[#f97316] text-[#f97316]' : 'border-[#262626] bg-[#000000] text-[#a3a3a3] hover:border-[#565b5e] hover:text-[#ffffff]'}`}
                style={currentScenario === s.id ? {background: 'linear-gradient(180deg, rgba(245,166,35,.12), rgba(245,166,35,.04))'} : {}}
                onClick={() => setCurrentScenario(s.id)}
              >
                {s.label}
              </div>
            ))}
          </div>

          <div className="flex items-center gap-3.5 mt-[18px] p-3.5 border border-[#262626] bg-[#000000]">
            <div className={`w-3.5 h-3.5 rounded-full shrink-0 transition-colors duration-250 ${faultCount > 0 ? 'bg-[#ef4444] shadow-[0_0_12px_3px_rgba(217,83,79,0.6)]' : warnCount > 0 ? 'bg-[#eab308] shadow-[0_0_12px_3px_rgba(232,163,61,0.55)]' : 'bg-[#22c55e] shadow-[0_0_12px_3px_rgba(95,191,119,0.55)]'}`}></div>
            <div>
              <div className="font-bold text-base">
                {faultCount > 0 ? `${faultCount} FAULT${faultCount > 1 ? 'S' : ''}${warnCount ? ` + ${warnCount} WARNING${warnCount > 1 ? 'S' : ''}` : ''} DETECTED` : warnCount > 0 ? `${warnCount} WARNING${warnCount > 1 ? 'S' : ''} — REVIEW RECOMMENDED` : 'ALL SYSTEMS NORMAL'}
              </div>
              <div className="font-mono text-[11.5px] text-[#737373] mt-0.5">
                Scenario: {SCENARIOS.find(s => s.id === currentScenario)?.label} · 24-hr window · 4 rules evaluated
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {cards.map((c, i) => (
            <div key={i} className={`bg-[#0a0a0a] border p-4.5 pb-4 transition-colors duration-200 ${c.status === 'fault' ? 'border-[rgba(217,83,79,0.55)]' : c.status === 'warn' ? 'border-[rgba(232,163,61,0.5)]' : 'border-[#262626]'}`}>
              <div className="flex items-center justify-between mb-1">
                <span className="font-mono text-[10.5px] text-[#737373] tracking-[0.1em]">RULE {c.num}</span>
                <span className={`w-2.5 h-2.5 rounded-full ${c.status === 'fault' ? 'bg-[#ef4444] shadow-[0_0_8px_2px_rgba(217,83,79,0.55)]' : c.status === 'warn' ? 'bg-[#eab308] shadow-[0_0_8px_2px_rgba(232,163,61,0.5)]' : 'bg-[#22c55e] shadow-[0_0_8px_2px_rgba(95,191,119,0.5)]'}`}></span>
              </div>
              <div className="font-bold text-[15.5px]">{c.name}</div>
              <div className="text-xs text-[#737373] mt-0.5 mb-3 leading-[1.4]">{c.desc}</div>
              <div className="bg-[#000000] border border-[#262626] p-2 pb-1.5 mb-2.5 relative h-[88px]">
                {c.spark}
              </div>
              <div className={`font-mono text-[12.5px] leading-[1.55] ${c.status === 'fault' ? 'text-[#ef4444]' : c.status === 'warn' ? 'text-[#eab308]' : 'text-[#22c55e]'}`}>
                {c.line}
              </div>
              <div className="text-xs text-[#a3a3a3] mt-1 leading-[1.5]">{c.detailNote}</div>
            </div>
          ))}
        </div>

        <div className="mt-5.5 text-xs text-[#737373] leading-[1.6] border-t border-[#262626] pt-4">
          <b className="text-[#a3a3a3] font-semibold">How this would work live —</b> each rule reads the last 24 hourly points per point-name from a BAS trend log (CSV export or BACnet/Niagara API). Thresholds shown here (stuck ≥6 hrs flat, valve overlap &gt;20%, drift &gt;0.3 units/hr, persistence ≥4 consecutive hrs out of range) are starting defaults — tune per building. This is the logic layer the paid monitoring tier (Phase 3) runs continuously and alerts on.
        </div>
      </div>
    </div>
  );
}
