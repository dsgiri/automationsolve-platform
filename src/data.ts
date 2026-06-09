import { Solution } from './types';

export const solutionsData: Record<string, Solution> = {
  pulseguard: {
    id: "pulseguard",
    title: "PulseGuard",
    category: "01 / Electrical & Pumps",
    icon: "⚡",
    description: "PulseGuard analyzes the harmonic waveforms and current cycles of your motor. By learning the pump's signature baseline over the first 24 hours, it flags issues such as bearing friction, shaft imbalance, or dry-running risks well before structural failure.",
    hardware: [
      "1x Pre-configured ESP32-S3 IoT Gateway (IP66 Housing)",
      "1x Clamp-on Non-invasive Split-Core Current Transformer",
      "1x LTE-M Pre-paid SIM for reliable rural data sync"
    ],
    software: [
      "Waveform phase distortion charts",
      "Estimated remaining mechanical life indicators",
      "SMS/Email emergency threshold override notifications"
    ],
    install: [
      "Snap the split-core clamp around any single conductor power leg inside your breaker box (no wire slicing).",
      "Mount the IP66 dynamic controller housing near the box using the integrated heavy magnet.",
      "Scan the printed QR Code to associate the hardware with your dashboard account."
    ],
    price: "$249 + $25/mo"
  },
  flowwatch: {
    id: "flowwatch",
    title: "FlowWatch",
    category: "02 / Water & Resources",
    icon: "💧",
    description: "Keep absolute surveillance over your water supply channels. FlowWatch provides continuous level tracking for open wells, stock tanks, and closed pressure mains, warning you before stock troughs go critically dry.",
    hardware: [
      "1x Ultrasonic Top-Mount Sump Probe (IP68 Waterproof)",
      "1x Sub-Ghz Low-Power Long-Range Gateway Transmitter",
      "1x Sealed 10-Year Lithium battery core pack"
    ],
    software: [
      "Daily fluid consumption metric models",
      "Continuous drawdown & replenishment charts",
      "Critical drought safety threshold rules alerts"
    ],
    install: [
      "Bolt the top-mount ultrasonic sensor cluster to the top structure of your water tank.",
      "Ensure the transducer face points straight down towards the center level of the liquid.",
      "Slide the magnetic activation tag over the gateway to wake cellular sync protocols."
    ],
    price: "$199 + $15/mo"
  },
  gatelog: {
    id: "gatelog",
    title: "GateLog",
    category: "03 / Perimeter Security",
    icon: "🛡️",
    description: "Designed for boundary fences and high-importance ranch access points. GateLog uses heavy-duty, passive NFC markers on gate posts to ensure inspectors, employees, and utility technicians check in physically.",
    hardware: [
      "5x Ruggedized CNC Machined Aluminum NFC Gate Medallions",
      "All-weather mounting screws & anchor adhesive inserts",
      "10x Heavy-Duty NFC keychain micro-tags for employees"
    ],
    software: [
      "NFC handshake time stamp visual registers",
      "Physical presence validation audits (GPS matching)",
      "Technician field task verification checklists"
    ],
    install: [
      "Attach a GateLog medallion directly to your exterior boundary or utility gate post.",
      "Assign the keychain tags to your trusted workers or regular utility contractor.",
      "Instruct users to tap their smartphone screen when physically opening/closing gates."
    ],
    price: "$89 One-time (No Subs)"
  },
  tempshield: {
    id: "tempshield",
    title: "TempShield",
    category: "04 / Environmental & Climate",
    icon: "🌡️",
    description: "Maintain optimum safety ranges in critical climates. Monitor chicken houses, crop storage sheds, or sensitive server spaces and receive instant, low-latency threshold breaches.",
    hardware: [
      "3x Wireless Sub-1Ghz Ambient Temperature/Humidity Probes",
      "1x Long-Distance receiver station (with backup battery)",
      "USB configuration charging harness set"
    ],
    software: [
      "Thermal mapping with micro-climate gradient tracking",
      "Automated dew-point and freeze threshold warnings",
      "Integration links for backup auxiliary generator triggers"
    ],
    install: [
      "Hang the ambient probes at your critical zone checkpoints (calving stalls, barns, etc.).",
      "Mount the master Hub controller in a sheltered, powered hub near utility connection points.",
      "Select your target target safe range bounds directly via our web portal dashboards."
    ],
    price: "$159 + $10/mo"
  },
  fencelink: {
    id: "fencelink",
    title: "FenceLink",
    category: "05 / Perimeter & Control",
    icon: "🚧",
    description: "FenceLink monitors the actual load pulse running along your high-tensile electric fencing. It flags dynamic ground faults (like falling tree branches or weeds) that normally drain standard energizers.",
    hardware: [
      "1x Extreme-Voltage Isolation Grounding Probe System",
      "1x Dynamic pulse signal logic interpreter board",
      "Heavy duty outdoor UV-shielded cable bindings"
    ],
    software: [
      "Current-leak and ground short locate indicators",
      "Daily voltage health charts",
      "Alert parameters for critical system collapses"
    ],
    install: [
      "Clip the diagnostic input wire directly to any operational electric fence hot wire.",
      "Insert the companion reference rod deep into structural damp earth nearby.",
      "Power on and tap the local calibrate link to match your current fence configuration."
    ],
    price: "$179 + $12/mo"
  },
  leakspot: {
    id: "leakspot",
    title: "LeakSpot",
    category: "06 / Resource Conservation",
    icon: "🌊",
    description: "Saves thousands of gallons of wasted water. Evaluates pipe pressure baselines over standard operations to find hairline cracks in underground pipes.",
    hardware: [
      "1x Clamp-on High-Resolution Ultrasonic Pipe Transducer",
      "1x Flow baseline analyzer box (solar panel bundle)",
      "Stainless steel pipe mounting clamps"
    ],
    software: [
      "Micro-flow continuous trickle algorithms",
      "Water leakage volume estimation calculators",
      "Continuous usage patterns overlay dashboards"
    ],
    install: [
      "Strap the ultrasound transducers around the exterior metal or PVC supply pipe.",
      "Connect the transmitter cable run directly to the main solar gateway.",
      "Complete the pipe dimension calibration settings inside the portal configuration page."
    ],
    price: "$299 + $20/mo"
  },
  energysentry: {
    id: "energysentry",
    title: "EnergySentry",
    category: "07 / Power & Consumption",
    icon: "🔋",
    description: "Avoid costly peak-load electrical surcharges. EnergySentry advises scheduling shifts for high-power devices based on target regional time-of-use parameters.",
    hardware: [
      "1x Triple-Phase Main Box Panel Monitoring Unit",
      "3x 100A Split-Core Current Panel Clamps",
      "1x Cellular system connection interface block"
    ],
    software: [
      "Regional Peak tariff monitoring models",
      "Daily load-shifting recommendation alerts",
      "Real-time watt consumption gauges"
    ],
    install: [
      "Clamp the 100A probes over your mains breaker line interfaces.",
      "Secure the master energy gateway box safely within your distribution hub.",
      "Enter your local utility account structure parameters inside the portal interface."
    ],
    price: "$189 + $15/mo"
  },
  humidguard: {
    id: "humidguard",
    title: "HumidGuard",
    category: "08 / Storage Preservation",
    icon: "🌫️",
    description: "Ensure valuable crop yields remain fresh and mold-free. HumidGuard monitors inner silo conditions to calculate storage safety scores.",
    hardware: [
      "1x High-Tensile Stainless steel grain spike sensor head",
      "1x External canopy wireless transceiver pod",
      "Weatherproof dynamic wire mounting bracket clips"
    ],
    software: [
      "Deep grain core temp and moisture metrics",
      "Molded hazard timeline forecasts",
      "Aeration fan cycle suggestions tracker"
    ],
    install: [
      "Insert the heavy-duty grain spike directly down into your grain silo structure.",
      "Affix the external canopy radio safely onto the side utility structural panel.",
      "Calibrate standard threshold targets matching your stored crop category parameters."
    ],
    price: "$229 + $18/mo"
  },
  pumplogic: {
    id: "pumplogic",
    title: "PumpLogic",
    category: "09 / Motor Diagnostic Systems",
    icon: "⚙️",
    description: "Automated analysis of heavy motor behaviors. PumpLogic tracks physical vibration profiles and temperature variations to calculate dynamic health grades.",
    hardware: [
      "1x Multi-axis dynamic accelerometer pod",
      "1x Dynamic chassis temperature thermal patch probe",
      "1x High-efficiency backup local power backup unit"
    ],
    software: [
      "Vibration harmonic analysis and imbalance logs",
      "Motor casing thermal gradient maps",
      "Automated replacement forecast scheduling"
    ],
    install: [
      "Affix the mechanical vibration pod directly to your pump's drive motor head.",
      "Strap the thermal probe closely onto the outer operational bearing shell.",
      "Turn on the controller core and start the standard self-tuning calibration mode."
    ],
    price: "$149 + $10/mo"
  },
  sitesentinel: {
    id: "sitesentinel",
    title: "SiteSentinel",
    category: "10 / The Command Center",
    icon: "👁️",
    description: "The supreme brain. Connects and coordinates your entire estate metrics, establishing dynamic conditions and logic flows to automate your entire homestead.",
    hardware: [
      "1x Unified central desktop/wall-mount control console",
      "1x System mesh radio base hub booster",
      "Master administrative key configurations kit"
    ],
    software: [
      "Universal multi-device data map and live alerts dashboard",
      "Custom conditions rule trigger engine (If/Then macros)",
      "Complete local area exportable safety and compliance audit files"
    ],
    install: [
      "Mount the master dashboard console securely in your home base or central office.",
      "Power up the device to automatically mesh with any active sensors on the property.",
      "Access the interactive interface to define custom rules for all assets."
    ],
    price: "$349 + $35/mo"
  }
};
