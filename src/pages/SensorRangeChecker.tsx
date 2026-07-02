import React, { useState, useEffect } from 'react';

const SENSORS = [
  {id:'room_temp', name:'Room Temp', unit:'°F', hardMin:55, hardMax:90, normMin:68, normMax:76, slope:'2°F / min'},
  {id:'supply_temp', name:'Supply Air Temp', unit:'°F', hardMin:45, hardMax:130, normMin:55, normMax:65, slope:'5°F / min'},
  {id:'oat', name:'Outside Air Temp', unit:'°F', hardMin:-40, hardMax:120, normMin:-20, normMax:100, slope:'3°F / min'},
  {id:'chw_supply', name:'Chilled Water Supply', unit:'°F', hardMin:35, hardMax:60, normMin:42, normMax:45, slope:'1°F / min'},
  {id:'hw_supply', name:'Hot Water Supply', unit:'°F', hardMin:90, hardMax:210, normMin:140, normMax:180, slope:'3°F / min'},
  {id:'rh', name:'Relative Humidity', unit:'% RH', hardMin:0, hardMax:100, normMin:30, normMax:60, slope:'2% / min'},
  {id:'co2', name:'CO₂', unit:'ppm', hardMin:350, hardMax:5000, normMin:400, normMax:1000, slope:'50 ppm / min'},
  {id:'static', name:'Duct Static Pressure', unit:'inWC', hardMin:0, hardMax:6, normMin:1, normMax:2.5, slope:'0.3 inWC / min'},
  {id:'filter_dp', name:'Filter Differential', unit:'inWC', hardMin:0, hardMax:3, normMin:0, normMax:1, slope:'0.05 inWC / hr'},
  {id:'co', name:'Carbon Monoxide', unit:'ppm', hardMin:0, hardMax:200, normMin:0, normMax:9, slope:'5 ppm / min'},
];

function polarToXY(cx: number, cy: number, r: number, angleDeg: number){
  const rad = (angleDeg-180) * Math.PI/180;
  return { x: cx + r*Math.cos(rad), y: cy + r*Math.sin(rad) };
}

function Gauge({ pct }: { pct: number | null }) {
  const cx=120, cy=130, r=95;
  
  const zones = [
    {from:0, to:0.08, color:'var(--fault)'},
    {from:0.08, to:0.24, color:'var(--warn)'},
    {from:0.24, to:0.76, color:'var(--green)'},
    {from:0.76, to:0.92, color:'var(--warn)'},
    {from:0.92, to:1, color:'var(--fault)'},
  ];

  const ticks = Array.from({length: 9}).map((_, i) => {
    const a = i*22.5;
    const outer = polarToXY(cx,cy,r+10,a);
    const inner = polarToXY(cx,cy,r+2,a);
    return (
      <line key={i} x1={inner.x.toFixed(2)} y1={inner.y.toFixed(2)} x2={outer.x.toFixed(2)} y2={outer.y.toFixed(2)} stroke="var(--hairline)" strokeWidth="1.5"/>
    );
  });

  const angle = pct !== null ? pct * 180 - 90 : -90;

  return (
    <svg className="w-full max-w-[240px] h-[150px] shrink-0" viewBox="0 0 240 150">
      {zones.map((z, i) => {
        const a1 = z.from*180, a2 = z.to*180;
        const p1 = polarToXY(cx,cy,r,a1);
        const p2 = polarToXY(cx,cy,r,a2);
        const largeArc = (a2-a1) > 180 ? 1 : 0;
        return (
          <path key={i} d={`M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)} A ${r} ${r} 0 ${largeArc} 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`}
            stroke={z.color} strokeWidth="10" fill="none" strokeLinecap="butt" opacity="0.85"/>
        );
      })}
      {ticks}
      <g className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]" style={{ transformOrigin: `${cx}px ${cy}px`, transform: `rotate(${angle}deg)` }}>
        <line x1={cx} y1={cy} x2={cx} y2={cy-r+18} stroke="var(--amber)" strokeWidth="3" strokeLinecap="round"/>
      </g>
      <circle cx={cx} cy={cy} r="6" fill="var(--panel-bg-2)" stroke="var(--amber)" strokeWidth="2"/>
    </svg>
  );
}

export function SensorRangeChecker() {
  const [current, setCurrent] = useState(SENSORS[0]);
  const [rawInput, setRawInput] = useState('');

  let status = 'idle';
  let pct = null;
  const val = parseFloat(rawInput);
  
  if (rawInput !== '' && !isNaN(val)) {
    pct = (val - current.hardMin) / (current.hardMax - current.hardMin);
    pct = Math.max(0, Math.min(1, pct));
    
    if (val < current.hardMin || val > current.hardMax) {
      status = 'fault';
    } else if (val < current.normMin || val > current.normMax) {
      status = 'warn';
    } else {
      status = 'ok';
    }
  }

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
      
      <div className="max-w-[760px] mx-auto px-4 py-8 pb-16">
        <div className="font-mono text-[11px] tracking-[0.18em] text-[#f97316] flex items-center gap-2 mb-2.5 uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e] shadow-[0_0_6px_1px_#22c55e] animate-pulse"></span>
          AUTOMATIONSOLVE / INSTRUMENT PANEL
        </div>
        <h1 className="font-bold text-3xl md:text-4xl leading-tight mb-2 tracking-tight">Sensor Range Checker</h1>
        <p className="text-[#a3a3a3] text-[14.5px] leading-[1.55] max-w-[56ch] mb-6.5">Pick a sensor type, enter a live reading, and get an instant normal / warning / fault verdict against standard BAS operating ranges.</p>

        <div className="bg-[#0a0a0a] border border-[#262626] p-5 pb-6 mb-5 relative shadow-[inset_0_1px_0_rgba(255,255,255,0.03),0_12px_30px_-14px_rgba(0,0,0,0.6)]">
          <div className="absolute w-[5px] h-[5px] rounded-full top-[9px] left-[9px] shadow-[0_1px_0_rgba(255,255,255,0.06)]" style={{background: 'radial-gradient(circle at 35% 35%, #55595b, #16181a 70%)'}}></div>
          <div className="absolute w-[5px] h-[5px] rounded-full top-[9px] right-[9px] shadow-[0_1px_0_rgba(255,255,255,0.06)]" style={{background: 'radial-gradient(circle at 35% 35%, #55595b, #16181a 70%)'}}></div>
          <div className="absolute w-[5px] h-[5px] rounded-full bottom-[9px] left-[9px] shadow-[0_1px_0_rgba(255,255,255,0.06)]" style={{background: 'radial-gradient(circle at 35% 35%, #55595b, #16181a 70%)'}}></div>
          <div className="absolute w-[5px] h-[5px] rounded-full bottom-[9px] right-[9px] shadow-[0_1px_0_rgba(255,255,255,0.06)]" style={{background: 'radial-gradient(circle at 35% 35%, #55595b, #16181a 70%)'}}></div>

          <div className="font-mono text-[10.5px] tracking-[0.14em] text-[#737373] uppercase mb-3.5">01 — Select sensor type</div>
          <div className="flex flex-wrap gap-[7px] mb-5">
            {SENSORS.map(s => (
              <div 
                key={s.id}
                className={`font-mono text-xs px-3 py-1.5 border cursor-pointer transition-colors duration-150 select-none ${current.id === s.id ? 'border-[#f97316] text-[#f97316]' : 'border-[#262626] bg-[#000000] text-[#a3a3a3] hover:border-[#565b5e] hover:text-[#ffffff]'}`}
                style={current.id === s.id ? {background: 'linear-gradient(180deg, rgba(245,166,35,.12), rgba(245,166,35,.04))'} : {}}
                onClick={() => {setCurrent(s); setRawInput('');}}
              >
                {s.name}
              </div>
            ))}
          </div>

          <div className="font-mono text-[10.5px] tracking-[0.14em] text-[#737373] uppercase mb-3.5">02 — Enter reading</div>
          <div className="flex gap-2.5 mb-6">
            <div className="flex-1 bg-[#000000] border border-[#262626] px-3.5 flex items-center gap-2.5">
              <input 
                type="number" 
                value={rawInput}
                onChange={e => setRawInput(e.target.value)}
                placeholder="0.0" 
                step="any"
                className="bg-transparent border-none outline-none text-[#f97316] font-mono text-[22px] font-semibold w-full py-3 tracking-[0.02em] placeholder:text-[#4d5457] placeholder:font-medium"
              />
              <span className="font-mono text-[13px] text-[#737373] whitespace-nowrap">{current.unit}</span>
            </div>
          </div>

          <div className="font-mono text-[10.5px] tracking-[0.14em] text-[#737373] uppercase mb-3.5">03 — Verdict</div>
          <div className="flex flex-wrap items-center gap-6">
            <Gauge pct={pct} />
            
            <div className="flex-1 min-w-[220px]">
              <div className="flex items-center gap-2.5 mb-2">
                <div className={`w-[11px] h-[11px] rounded-full transition-all duration-250 ${status === 'ok' ? 'bg-[#22c55e] shadow-[0_0_10px_2px_rgba(95,191,119,0.55)]' : 'bg-[#262626]'}`}></div>
                <div className={`w-[11px] h-[11px] rounded-full transition-all duration-250 ${status === 'warn' ? 'bg-[#eab308] shadow-[0_0_10px_2px_rgba(232,163,61,0.55)]' : 'bg-[#262626]'}`}></div>
                <div className={`w-[11px] h-[11px] rounded-full transition-all duration-250 ${status === 'fault' ? 'bg-[#ef4444] shadow-[0_0_10px_2px_rgba(217,83,79,0.6)]' : 'bg-[#262626]'}`}></div>
              </div>
              <div className={`font-bold text-xl tracking-[0.02em] ${status === 'ok' ? 'text-[#22c55e]' : status === 'warn' ? 'text-[#eab308]' : status === 'fault' ? 'text-[#ef4444]' : 'text-[#737373]'}`}>
                {status === 'idle' && 'AWAITING INPUT'}
                {status === 'ok' && 'NORMAL'}
                {status === 'warn' && 'WARNING — OUTSIDE NORMAL'}
                {status === 'fault' && 'FAULT — OUT OF RANGE'}
              </div>
              <div className="text-[13px] text-[#a3a3a3] leading-[1.5] mt-1">
                {status === 'idle' && 'Enter a value above to evaluate against the normal operating range.'}
                {status === 'ok' && <><b className="text-white font-semibold">{val} {current.unit}</b> is within the expected operating range ({current.normMin}–{current.normMax} {current.unit}).</>}
                {status === 'warn' && <><b className="text-white font-semibold">{val} {current.unit}</b> is within physical limits but outside the typical operating band ({current.normMin}–{current.normMax} {current.unit}). Worth investigating.</>}
                {status === 'fault' && <><b className="text-white font-semibold">{val} {current.unit}</b> is outside the physically plausible range for this sensor. Check wiring, calibration, or sensor failure.</>}
              </div>
            </div>
          </div>

          <div className="mt-5.5">
            <div className="flex justify-between font-mono text-[10.5px] text-[#737373] mb-1">
              <span>{current.hardMin} {current.unit}</span>
              <span>{current.hardMax} {current.unit}</span>
            </div>
            <div className="h-2 rounded-full relative border border-[#262626]" style={{background: 'linear-gradient(90deg, var(--fault-dim) 0%, var(--warn-dim) 12%, var(--green-dim) 30%, var(--green-dim) 70%, var(--warn-dim) 88%, var(--fault-dim) 100%)'}}>
              <div className="absolute top-[-4px] w-[2px] h-4 bg-white rounded-[1px] shadow-[0_0_4px_rgba(0,0,0,0.5)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]" style={{ left: pct !== null ? `${pct * 100}%` : '50%', opacity: pct !== null ? 1 : 0 }}></div>
            </div>
          </div>

          <div className="grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-[1px] bg-[#262626] border border-[#262626] mt-5">
            <div className="bg-[#000000] p-3">
              <div className="font-mono text-[9.5px] tracking-[0.1em] text-[#737373] uppercase mb-1">Normal range</div>
              <div className="font-mono text-sm text-white">{current.normMin} – {current.normMax} {current.unit}</div>
            </div>
            <div className="bg-[#000000] p-3">
              <div className="font-mono text-[9.5px] tracking-[0.1em] text-[#737373] uppercase mb-1">Hard limits</div>
              <div className="font-mono text-sm text-white">{current.hardMin} – {current.hardMax} {current.unit}</div>
            </div>
            <div className="bg-[#000000] p-3">
              <div className="font-mono text-[9.5px] tracking-[0.1em] text-[#737373] uppercase mb-1">Max plausible slope</div>
              <div className="font-mono text-sm text-white">{current.slope}</div>
            </div>
          </div>

          <div className="mt-5.5 text-xs text-[#737373] leading-[1.6] border-t border-[#262626] pt-4">
            <b className="text-[#a3a3a3] font-semibold">Reference note —</b> ranges reflect common commercial BAS practice (ASHRAE-informed). Always confirm against manufacturer specs and your building's sequence of operations before acting on an alarm.
          </div>
        </div>
      </div>
    </div>
  );
}
