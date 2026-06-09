import { Solution } from './types';

export const solutionsData: Record<string, Solution> = {
  pulseguard: {
    id: "pulseguard",
    title: "PulseGuard",
    category: "01 / Electrical & Pumps",
    icon: "⚡",
    description: "PulseGuard monitors your motor's electrical heartbeat. It learns your pump's normal behavior over the first 24 hours, then alerts you to issues like bearing friction or dry-running long before a breakdown.",
    hardware: [
      "1x Smart Monitoring Hub (Weatherproof)",
      "1x Clip-on Current Sensor (No wire cutting)",
      "1x Cellular SIM for rural coverage"
    ],
    software: [
      "Power usage history charts",
      "Remaining lifespan estimates",
      "Emergency text message alerts"
    ],
    install: [
      "Clip the sensor around any single power wire inside your breaker box.",
      "Magnetically mount the weatherproof box nearby.",
      "Scan the QR code to link it to your phone."
    ],
    price: "$249 + $25/mo"
  },
  flowwatch: {
    id: "flowwatch",
    title: "FlowWatch",
    category: "02 / Water & Resources",
    icon: "💧",
    description: "Keep an eye on your water supply without driving out to check. FlowWatch measures tank levels and pipeline flow, warning you before stock water runs dry.",
    hardware: [
      "1x Waterproof Top-Mount Sensor",
      "1x Long-Range Wireless Transmitter",
      "1x 10-Year Battery Pack"
    ],
    software: [
      "Daily water usage tracking",
      "Live water level charts",
      "Low-water emergency alerts"
    ],
    install: [
      "Bolt the sensor to the top of your water tank.",
      "Point the sensor straight down at the water.",
      "Swipe the included magnetic tag over the box to turn it on."
    ],
    price: "$199 + $15/mo"
  },
  gatelog: {
    id: "gatelog",
    title: "GateLog",
    category: "03 / Perimeter Security",
    icon: "🛡️",
    description: "Simple access tracking for boundary gates. Uses heavy-duty, tap-to-scan tags so workers and contractors can prove they physically checked a location.",
    hardware: [
      "5x Heavy-Duty Metal Gate Tags",
      "All-weather mounting screws",
      "10x Keychain tags for employees"
    ],
    software: [
      "Timestamped access logs",
      "GPS-verified check-ins",
      "Maintenance checklists"
    ],
    install: [
      "Screw the metal tag to your gate post.",
      "Give the keychain tags to your team.",
      "Workers tap the tag with their phone when opening the gate."
    ],
    price: "$89 One-time (No Subs)"
  },
  tempshield: {
    id: "tempshield",
    title: "TempShield",
    category: "04 / Environmental & Climate",
    icon: "🌡️",
    description: "Protect sensitive areas from extreme weather. Monitor chicken houses, barns, or greenhouses from anywhere and get immediate alerts if it gets too hot or freezing.",
    hardware: [
      "3x Wireless Temperature & Humidity Sensors",
      "1x Long-Range Main Hub",
      "Setup cables and power adapter"
    ],
    software: [
      "Temperature history charts",
      "Freeze and high-heat alerts",
      "Backup generator triggers"
    ],
    install: [
      "Hang the wireless sensors in the areas you want to track.",
      "Plug the main hub into a standard outlet nearby.",
      "Set your safe temperature range in the app."
    ],
    price: "$159 + $10/mo"
  },
  fencelink: {
    id: "fencelink",
    title: "FenceLink",
    category: "05 / Perimeter & Control",
    icon: "🚧",
    description: "Stop walking the fence line to find faults. FenceLink connects to your electric fence and alerts your phone the moment voltage drops because of falling branches or shorts.",
    hardware: [
      "1x High-Voltage Fence Monitor",
      "1x Smart alert radio board",
      "Outdoor UV-protected mounting straps"
    ],
    software: [
      "Ground fault locate tools",
      "Daily voltage health history",
      "Dead fence text alerts"
    ],
    install: [
      "Clip the monitor wire directly to your hot fence line.",
      "Push the ground rod deep into damp dirt nearby.",
      "Press the calibrate button to set your normal voltage."
    ],
    price: "$179 + $12/mo"
  },
  leakspot: {
    id: "leakspot",
    title: "LeakSpot",
    category: "06 / Resource Conservation",
    icon: "🌊",
    description: "Find hidden water leaks before the bill spikes. Listens to water flowing through your pipes to spot tiny drips or running water that shouldn't be there.",
    hardware: [
      "1x Clip-on Flow Sensor",
      "1x Solar-powered analyzer box",
      "Metal pipe mounting brackets"
    ],
    software: [
      "Slow leak detection",
      "Lost water estimates",
      "Daily usage comparison charts"
    ],
    install: [
      "Strap the flow sensor to the outside of your main water pipe.",
      "Mount the solar box in direct sunlight.",
      "Enter your pipe size in the app to calibrate it."
    ],
    price: "$299 + $20/mo"
  },
  energysentry: {
    id: "energysentry",
    title: "EnergySentry",
    category: "07 / Power & Consumption",
    icon: "🔋",
    description: "Avoid expensive peak-hour electric bills. Tracks how much power your heavy equipment uses and suggests the cheapest times to run it.",
    hardware: [
      "1x Main Electrical Panel Monitor",
      "3x Heavy-duty Clip-on Sensors",
      "1x Cellular hub"
    ],
    software: [
      "Time-of-use cost tracking",
      "Equipment scheduling advice",
      "Live power usage meters"
    ],
    install: [
      "Clip the sensors over your main breaker wires.",
      "Mount the box near your electrical panel.",
      "Enter your utility company's pricing plan in the app."
    ],
    price: "$189 + $15/mo"
  },
  humidguard: {
    id: "humidguard",
    title: "HumidGuard",
    category: "08 / Storage Preservation",
    icon: "🌫️",
    description: "Keep your stored crops fresh and mold-free. Monitors the deep temperature and humidity inside grain bins or hay sheds to prevent spoilage.",
    hardware: [
      "1x Heavy-Duty Grain Probe Sensor",
      "1x Wireless roof transmitter",
      "Weatherproof mounting clips"
    ],
    software: [
      "Deep grain temperature tracking",
      "Spoilage risk warnings",
      "Aeration fan scheduling advice"
    ],
    install: [
      "Push the long probe directly into your stored grain.",
      "Mount the wireless radio outside the bin.",
      "Choose your crop type in the app to set safety alerts."
    ],
    price: "$229 + $18/mo"
  },
  pumplogic: {
    id: "pumplogic",
    title: "PumpLogic",
    category: "09 / Motor Diagnostic Systems",
    icon: "⚙️",
    description: "Automated checkups for heavy motors. Tracks physical vibration and heat to warn you when a machine is working too hard or about to fail.",
    hardware: [
      "1x Magnetic Vibration Sensor",
      "1x Magnetic Temperature Sensor",
      "1x Battery-powered wireless hub"
    ],
    software: [
      "Vibration tracking logs",
      "Motor heat alerts",
      "Maintenance reminder scheduling"
    ],
    install: [
      "Stick the magnetic vibration sensor onto your motor.",
      "Stick the temperature sensor onto the bearing housing.",
      "Turn it on and let it learn the machine's normal rhythm."
    ],
    price: "$149 + $10/mo"
  },
  sitesentinel: {
    id: "sitesentinel",
    title: "SiteSentinel",
    category: "10 / The Command Center",
    icon: "👁️",
    description: "Your entire operation on one screen. Connects all your sensors into one easy-to-use dashboard, letting you set up simple rules to automate your farm.",
    hardware: [
      "1x Main Control Screen (Wall or Desk mount)",
      "1x Wireless Signal Booster",
      "Master admin access keys"
    ],
    software: [
      "Full property map with live alerts",
      "Simple If/Then automation rules",
      "Downloadable reports for inspectors"
    ],
    install: [
      "Plug the screen in anywhere in your house or office.",
      "It automatically finds all other sensors on your property.",
      "Open the dashboard to set up your custom alerts."
    ],
    price: "$349 + $35/mo"
  }
};
