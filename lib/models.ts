export type BikeType = "sport" | "street" | "adventure" | "cruiser" | "retro";
export type RenderMode = "procedural" | "glb";

export type BikeModel = {
  id: string;
  brand: string;
  name: string;
  subtitle: string;
  description: string;
  imagePath: string;
  modelPath?: string;
  bikeType: BikeType;
  renderMode: RenderMode;
  defaultColor: string;
  accent: string;
  posterGradient: string;
  specs: {
    power: string;
    topSpeed: string;
    weight: string;
  };
};

export const bikeModels: BikeModel[] = [
  {
    id: "tvs-apache-rr-310",
    brand: "TVS",
    name: "Apache RR 310",
    subtitle: "Track-Focused Sportbike",
    description: "Indian race-inspired sportbike with aggressive aero and sharp turn-in response.",
    imagePath: "/resources/bikes/tvs-apache-rr-310.jpg",
    bikeType: "sport",
    renderMode: "procedural",
    defaultColor: "#c54242",
    accent: "#ffaaaa",
    posterGradient: "from-rose-500/55 via-red-500/25 to-transparent",
    specs: {
      power: "38 PS",
      topSpeed: "160 km/h",
      weight: "174 kg"
    }
  },
  {
    id: "bajaj-pulsar-ns200",
    brand: "Bajaj",
    name: "Pulsar NS200",
    subtitle: "Naked Street Fighter",
    description: "City and highway-ready street machine with responsive throttle and upright control.",
    imagePath: "/resources/bikes/bajaj-pulsar-ns200.jpg",
    bikeType: "street",
    renderMode: "procedural",
    defaultColor: "#5b6478",
    accent: "#9bb4ff",
    posterGradient: "from-indigo-500/55 via-slate-500/25 to-transparent",
    specs: {
      power: "24.5 PS",
      topSpeed: "136 km/h",
      weight: "158 kg"
    }
  },
  {
    id: "ktm-duke-390",
    brand: "KTM",
    name: "Duke 390",
    subtitle: "Performance Naked",
    description: "Lightweight, torque-rich street bike with quick acceleration and agile chassis balance.",
    imagePath: "/resources/bikes/ktm-duke-390.jpg",
    bikeType: "street",
    renderMode: "procedural",
    defaultColor: "#d18c36",
    accent: "#ffd495",
    posterGradient: "from-amber-500/55 via-orange-500/25 to-transparent",
    specs: {
      power: "46 PS",
      topSpeed: "167 km/h",
      weight: "168 kg"
    }
  },
  {
    id: "yamaha-r15-v4",
    brand: "Yamaha",
    name: "R15 V4",
    subtitle: "Entry Supersport",
    description: "Fully faired supersport profile inspired by Yamaha's high-end racing platform.",
    imagePath: "/resources/bikes/yamaha-r15-v4.jpg",
    bikeType: "sport",
    renderMode: "procedural",
    defaultColor: "#4f8fbf",
    accent: "#9ee4ff",
    posterGradient: "from-sky-500/55 via-blue-500/25 to-transparent",
    specs: {
      power: "18.4 PS",
      topSpeed: "140 km/h",
      weight: "141 kg"
    }
  },
  {
    id: "hero-xpulse-200-4v",
    brand: "Hero",
    name: "XPulse 200 4V",
    subtitle: "Adventure Dual-Sport",
    description: "Long-travel suspension and upright ergonomics for mixed city and trail riding.",
    imagePath: "/resources/bikes/hero-xpulse-200-4v.jpg",
    bikeType: "adventure",
    renderMode: "procedural",
    defaultColor: "#4f8d66",
    accent: "#a3f4c2",
    posterGradient: "from-emerald-500/55 via-teal-500/25 to-transparent",
    specs: {
      power: "19.1 PS",
      topSpeed: "118 km/h",
      weight: "159 kg"
    }
  },
  {
    id: "royal-enfield-continental-gt-650",
    brand: "Royal Enfield",
    name: "Continental GT 650",
    subtitle: "Cafe Racer Twin",
    description: "Retro twin-cylinder platform with café-racer stance and linear torque delivery.",
    imagePath: "/resources/bikes/royal-enfield-continental-gt-650.jpg",
    bikeType: "retro",
    renderMode: "procedural",
    defaultColor: "#9e9aa0",
    accent: "#efeef5",
    posterGradient: "from-zinc-500/55 via-slate-500/25 to-transparent",
    specs: {
      power: "47 PS",
      topSpeed: "170 km/h",
      weight: "211 kg"
    }
  },
  {
    id: "royal-enfield-super-meteor-650",
    brand: "Royal Enfield",
    name: "Super Meteor 650",
    subtitle: "Middleweight Cruiser",
    description: "Relaxed long-wheelbase cruiser tuned for steady highway comfort and planted handling.",
    imagePath: "/resources/bikes/royal-enfield-super-meteor-650.jpg",
    bikeType: "cruiser",
    renderMode: "procedural",
    defaultColor: "#616876",
    accent: "#d8dded",
    posterGradient: "from-violet-500/45 via-slate-500/25 to-transparent",
    specs: {
      power: "47 PS",
      topSpeed: "170 km/h",
      weight: "241 kg"
    }
  },
  {
    id: "royal-enfield-himalayan-450",
    brand: "Royal Enfield",
    name: "Himalayan 450",
    subtitle: "Adventure Tourer",
    description: "High ground-clearance touring ADV with stable frame dynamics for rough routes.",
    imagePath: "/resources/bikes/royal-enfield-himalayan-450.jpg",
    bikeType: "adventure",
    renderMode: "procedural",
    defaultColor: "#8b7e62",
    accent: "#ecd7ad",
    posterGradient: "from-stone-500/55 via-amber-500/20 to-transparent",
    specs: {
      power: "40 PS",
      topSpeed: "135 km/h",
      weight: "196 kg"
    }
  }
];

export const bikeModelMap = bikeModels.reduce<Record<string, BikeModel>>((acc, model) => {
  acc[model.id] = model;
  return acc;
}, {});

export const getBikeModel = (id: string) => bikeModelMap[id] ?? null;
