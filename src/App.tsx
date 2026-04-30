// src/App.tsx
import React, { useEffect, useMemo, useRef, useState } from "react";
import "./styles.css";

// ✅ Add this file in: src/assets/sands-glendale-logo.png
// If you don't have the file yet, upload it or comment this import out temporarily.
const sandsLogo = "";

/**
 * =========================
 * CONFIG
 * =========================
 */
// const WEBHOOK_URL = "PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE";
// const SHARED_SECRET = "CHANGE_ME_TO_MATCH_APPS_SCRIPT_SECRET";

const WEBHOOK_URL = "PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE";
const SHARED_SECRET = "CHANGE_ME_TO_MATCH_APPS_SCRIPT_SECRET";

// Optional Google Places Autocomplete for STREET only
const GOOGLE_MAPS_API_KEY = "";

/**
 * =========================
 * ROSTER
 * Andres Palma Torres is NEW INTERNET only
 * =========================
 */
type Department = "New/Internet" | "Preowned";

type ConsultantProfile = {
  id: string;
  name: string;
  pin: string;
  department: Department;
};

const ROSTER: ConsultantProfile[] = [
  // NEW INTERNET
  {
    id: "test01",
    name: "Sands Test",
    pin: "9999",
    department: "New/Internet",
  },
  {
    id: "n01",
    name: "Andres Palma Torres",
    pin: "2703",
    department: "New/Internet",
  },
  {
    id: "n02",
    name: "Anthony Arvizo",
    pin: "8606",
    department: "New/Internet",
  },
  {
    id: "n03",
    name: "Arturo Cervantes",
    pin: "4047",
    department: "New/Internet",
  },
  { id: "n04", name: "Blas Espinoza", pin: "5511", department: "New/Internet" },
  {
    id: "n05",
    name: "Carlos Alvarez",
    pin: "5609",
    department: "New/Internet",
  },
  {
    id: "n06",
    name: "Ernest Hickman",
    pin: "5686",
    department: "New/Internet",
  },
  {
    id: "n07",
    name: "Estefany Mota Martinez",
    pin: "6519",
    department: "New/Internet",
  },
  {
    id: "n08",
    name: "Fabricio Daher",
    pin: "5188",
    department: "New/Internet",
  },
  { id: "n09", name: "Hamza Daher", pin: "3228", department: "New/Internet" },
  { id: "n10", name: "Jesus Reyes", pin: "5733", department: "New/Internet" },
  { id: "n11", name: "Jesus Solano", pin: "5326", department: "New/Internet" },
  { id: "n12", name: "Tony Balderas", pin: "3199", department: "New/Internet" },
  { id: "n13", name: "Oscar Aguilar", pin: "6933", department: "New/Internet" },
  { id: "n14", name: "Kenny Moncayo", pin: "7262", department: "New/Internet" },
  {
    id: "n15",
    name: "Luis Acosta III",
    pin: "8064",
    department: "New/Internet",
  },
  {
    id: "n16",
    name: "Lupita Zazueta",
    pin: "1421",
    department: "New/Internet",
  },
  {
    id: "n17",
    name: "Miguel Arambula",
    pin: "8716",
    department: "New/Internet",
  },
  { id: "n18", name: "NEW", pin: "", department: "New/Internet" },
  {
    id: "n19",
    name: 'Rogelio "Roger" Guerrero',
    pin: "9721",
    department: "New/Internet",
  },
  {
    id: "n20",
    name: "Sebastian Garcia",
    pin: "4054",
    department: "New/Internet",
  },
  { id: "n21", name: "Vidal Robles", pin: "7690", department: "New/Internet" },
  {
    id: "n22",
    name: "Yorbran Casanova",
    pin: "6050",
    department: "New/Internet",
  },
  {
    id: "n23",
    name: "Jesus Aguirre",
    pin: "4976",
    department: "New/Internet",
  },
  { id: "n24", name: "Luis Borrego", pin: "4115", department: "New/Internet" },
  {
    id: "n24",
    name: "Shane Rettig Jr",
    pin: "6540",
    department: "New/Internet",
  },

  // PREOWNED
  { id: "p01", name: "Anthony Caraveo", pin: "0921", department: "Preowned" },
  { id: "p02", name: "Cornelius Hopson", pin: "9582", department: "Preowned" },
  { id: "p03", name: "Saul Angulo", pin: "7025", department: "Preowned" },
  { id: "p03", name: "Andrew Bollinger", pin: "7257", department: "Preowned" },
  {
    id: "p04",
    name: "Engelbert Del Castillo",
    pin: "8962",
    department: "Preowned",
  },
  { id: "p05", name: "Jacob De Leon", pin: "6701", department: "Preowned" },
  {
    id: "p06",
    name: "Marco A. Fernandez",
    pin: "2780",
    department: "Preowned",
  },
  { id: "p07", name: "Rhon McKinney", pin: "3910", department: "Preowned" },
  { id: "p07", name: "Monica Flores", pin: "2834", department: "Preowned" },
  { id: "p07", name: "Omar Al Janabi", pin: "4815", department: "Preowned" },
  { id: "p07", name: "Antonio Salgado", pin: "5849", department: "Preowned" },
  { id: "p07", name: "Gloria Spencer", pin: "8388", department: "Preowned" },
  { id: "p07", name: "Pedro Lozano", pin: "6803", department: "Preowned" },
  { id: "p08", name: "Sylvester Johnson", pin: "2008", department: "Preowned" },
  { id: "p09", name: "Uriel Camberos", pin: "9657", department: "Preowned" },
  { id: "p10", name: "Victor Lopez", pin: "6513", department: "Preowned" },
  { id: "p11", name: "Cesar Chagollan", pin: "4378", department: "Preowned" },
  {
    id: "p12",
    name: "Christopher Robles",
    pin: "8289",
    department: "Preowned",
  },
];

/**
 * =========================
 * DROPDOWN DATA
 * =========================
 */
const INSURANCE_CARRIERS = [
  "State Farm",
  "GM Insurance",
  "GEICO",
  "Progressive",
  "Allstate",
  "USAA",
  "Farmers",
  "Liberty Mutual",
  "Nationwide",
  "American Family",
  "Travelers",
  "The Hartford",
  "AAA",
  "Auto-Owners",
  "Erie Insurance",
  "Safeco",
  "Mercury",
  "Kemper",
  "National General",
  "The General",
  "Fred Loya",
  "Bristol West",
  "Dairyland",
  "Root",
  "Metromile",
  "21st Century",
  "Clearcover",
  "Elephant",
  "Aspire",
  "Assurance America",
  "Infinity",
  "First Acceptance",
  "Gainsco",
  "Hagerty",
  "Chubb",
  "AIG",
  "Tokio Marine",
  "Zurich",
  "Other",
] as const;
const INSURANCE_CARRIERS_SORTED = (() => {
  const list = [...INSURANCE_CARRIERS];

  // Remove "Other" temporarily
  const otherIndex = list.indexOf("Other");
  if (otherIndex >= 0) list.splice(otherIndex, 1);

  // Alphabetical sort (case-insensitive)
  list.sort((a, b) => a.localeCompare(b, undefined, { sensitivity: "base" }));

  // Put "Other" back at the end
  list.push("Other");

  return list;
})();

const YEAR_OPTIONS = (() => {
  const years: string[] = [];
  const now = new Date().getFullYear();
  for (let y = now; y >= now - 20; y--) years.push(String(y));
  years.push("Older than 20 years");
  return years;
})();

const STATE_OPTIONS: { abbr: string; name: string }[] = [
  { abbr: "AL", name: "Alabama" },
  { abbr: "AK", name: "Alaska" },
  { abbr: "AZ", name: "Arizona" },
  { abbr: "AR", name: "Arkansas" },
  { abbr: "CA", name: "California" },
  { abbr: "CO", name: "Colorado" },
  { abbr: "CT", name: "Connecticut" },
  { abbr: "DE", name: "Delaware" },
  { abbr: "FL", name: "Florida" },
  { abbr: "GA", name: "Georgia" },
  { abbr: "HI", name: "Hawaii" },
  { abbr: "ID", name: "Idaho" },
  { abbr: "IL", name: "Illinois" },
  { abbr: "IN", name: "Indiana" },
  { abbr: "IA", name: "Iowa" },
  { abbr: "KS", name: "Kansas" },
  { abbr: "KY", name: "Kentucky" },
  { abbr: "LA", name: "Louisiana" },
  { abbr: "ME", name: "Maine" },
  { abbr: "MD", name: "Maryland" },
  { abbr: "MA", name: "Massachusetts" },
  { abbr: "MI", name: "Michigan" },
  { abbr: "MN", name: "Minnesota" },
  { abbr: "MS", name: "Mississippi" },
  { abbr: "MO", name: "Missouri" },
  { abbr: "MT", name: "Montana" },
  { abbr: "NE", name: "Nebraska" },
  { abbr: "NV", name: "Nevada" },
  { abbr: "NH", name: "New Hampshire" },
  { abbr: "NJ", name: "New Jersey" },
  { abbr: "NM", name: "New Mexico" },
  { abbr: "NY", name: "New York" },
  { abbr: "NC", name: "North Carolina" },
  { abbr: "ND", name: "North Dakota" },
  { abbr: "OH", name: "Ohio" },
  { abbr: "OK", name: "Oklahoma" },
  { abbr: "OR", name: "Oregon" },
  { abbr: "PA", name: "Pennsylvania" },
  { abbr: "RI", name: "Rhode Island" },
  { abbr: "SC", name: "South Carolina" },
  { abbr: "SD", name: "South Dakota" },
  { abbr: "TN", name: "Tennessee" },
  { abbr: "TX", name: "Texas" },
  { abbr: "UT", name: "Utah" },
  { abbr: "VT", name: "Vermont" },
  { abbr: "VA", name: "Virginia" },
  { abbr: "WA", name: "Washington" },
  { abbr: "WV", name: "West Virginia" },
  { abbr: "WI", name: "Wisconsin" },
  { abbr: "WY", name: "Wyoming" },
  { abbr: "DC", name: "District of Columbia" },
];

const MAKE_OPTIONS = [
  "Chevrolet",
  "GMC",
  "Cadillac",
  "Buick",
  "Ford",
  "Lincoln",
  "Toyota",
  "Lexus",
  "Honda",
  "Acura",
  "Nissan",
  "Infiniti",
  "Hyundai",
  "Kia",
  "Genesis",
  "Jeep",
  "Ram",
  "Dodge",
  "Chrysler",
  "Subaru",
  "Mazda",
  "Volkswagen",
  "Audi",
  "BMW",
  "Mercedes Benz",
  "Volvo",
  "Tesla",
  "Other",
];

const MODELS_BY_MAKE: Record<string, string[]> = {
  Chevrolet: [
    "Silverado 1500",
    "Silverado 2500HD",
    "Silverado 3500HD",
    "Colorado",
    "Tahoe",
    "Suburban",
    "Traverse",
    "Equinox",
    "Blazer",
    "Trailblazer",
    "Trax",
    "Malibu",
    "Impala",
    "Camaro",
    "Corvette",
    "Bolt EV",
    "Bolt EUV",
    "Express",
    "Other",
  ],
  GMC: [
    "Sierra 1500",
    "Sierra 2500HD",
    "Sierra 3500HD",
    "Canyon",
    "Yukon",
    "Yukon XL",
    "Acadia",
    "Terrain",
    "Savana",
    "Hummer EV",
    "Other",
  ],
  Cadillac: [
    "Escalade",
    "Escalade ESV",
    "XT4",
    "XT5",
    "XT6",
    "CT4",
    "CT5",
    "Lyriq",
    "Other",
  ],
  Buick: ["Enclave", "Encore", "Encore GX", "Envision", "Other"],
  Ford: [
    "F 150",
    "F 250",
    "F 350",
    "Ranger",
    "Maverick",
    "Explorer",
    "Expedition",
    "Escape",
    "Edge",
    "Bronco",
    "Bronco Sport",
    "Mustang",
    "Mustang Mach E",
    "Transit",
    "Other",
  ],
  Lincoln: ["Navigator", "Aviator", "Nautilus", "Corsair", "Other"],
  Toyota: [
    "Camry",
    "Corolla",
    "RAV4",
    "Highlander",
    "4Runner",
    "Sequoia",
    "Tacoma",
    "Tundra",
    "Sienna",
    "Prius",
    "Other",
  ],
  Lexus: ["RX", "NX", "GX", "LX", "ES", "IS", "RZ", "Other"],
  Honda: [
    "Civic",
    "Accord",
    "CR V",
    "HR V",
    "Pilot",
    "Odyssey",
    "Ridgeline",
    "Other",
  ],
  Acura: ["MDX", "RDX", "TLX", "Integra", "Other"],
  Nissan: [
    "Altima",
    "Sentra",
    "Rogue",
    "Murano",
    "Pathfinder",
    "Armada",
    "Frontier",
    "Titan",
    "Leaf",
    "Ariya",
    "Other",
  ],
  Infiniti: ["Q50", "QX50", "QX60", "QX80", "Other"],
  Hyundai: [
    "Elantra",
    "Sonata",
    "Tucson",
    "Santa Fe",
    "Palisade",
    "Kona",
    "Ioniq 5",
    "Ioniq 6",
    "Other",
  ],
  Kia: [
    "Forte",
    "K5",
    "Sportage",
    "Sorento",
    "Telluride",
    "Niro",
    "EV6",
    "EV9",
    "Other",
  ],
  Genesis: ["G70", "G80", "G90", "GV70", "GV80", "Other"],
  Jeep: [
    "Wrangler",
    "Grand Cherokee",
    "Compass",
    "Gladiator",
    "Wagoneer",
    "Other",
  ],
  Ram: ["1500", "2500", "3500", "Promaster", "Other"],
  Dodge: ["Charger", "Challenger", "Durango", "Other"],
  Chrysler: ["300", "Pacifica", "Pacifica Hybrid", "Other"],
  Subaru: ["Outback", "Forester", "Crosstrek", "Ascent", "Other"],
  Mazda: ["Mazda3", "CX 30", "CX 5", "CX 50", "CX 90", "Other"],
  Volkswagen: ["Jetta", "Tiguan", "Atlas", "ID.4", "Other"],
  Audi: ["A4", "A6", "Q5", "Q7", "e tron", "Other"],
  BMW: ["3 Series", "5 Series", "X3", "X5", "i4", "iX", "Other"],
  "Mercedes Benz": [
    "C Class",
    "E Class",
    "GLC",
    "GLE",
    "EQS",
    "Sprinter",
    "Other",
  ],
  Volvo: ["XC40", "XC60", "XC90", "C40 Recharge", "Other"],
  Tesla: ["Model 3", "Model Y", "Model S", "Model X", "Cybertruck", "Other"],
  Other: ["Other"],
};

const LIKE_OPTIONS = [
  "Best vehicle I qualified for",
  "Only vehicle I could qualify for at the time",
  "Payment amount",
  "Looks and style",
  "Comfort",
  "Performance",
  "Space",
  "Fuel economy",
  "Third row seating",
  "Tech features",
  "Sound system",
  "Safety features",
  "Reliability",
  "Ride quality",
  "Cargo space",
  "Low maintenance cost",
  "Other",
];

const DISLIKE_OPTIONS = [
  "Payment too high",
  "Fuel economy",
  "Insurance cost",
  "Too small",
  "Too big",
  "Not enough cargo space",
  "Not enough power",
  "Rides rough",
  "Too noisy",
  "Old technology",
  "Repairs and maintenance",
  "Does not fit family needs",
  "Other",
];
const LIENHOLDER_OPTIONS = [
  // National / big banks
  "Chase Auto",
  "Wells Fargo Auto",
  "Bank of America",
  "Capital One Auto Finance",
  "Ally Financial",
  "GM Financial",
  "Kia Financial",
  "U.S. Bank",
  "PNC Bank",
  "TD Auto Finance",
  "Truist",
  "Santander Consumer USA",
  "Via",

  // Captives (common)
  "Toyota Financial Services",
  "Ford Credit",
  "American Honda Finance",

  // Military / large credit unions
  "USAA",
  "Navy Federal Credit Union",
  "PenFed Credit Union",
  "DCU (Digital Federal Credit Union)",

  // Arizona credit unions (good starters)
  "America First Credit Union",
  "Arizona Financial Federal Credit Union",
  "Credit Union West",
  "Desert Financial Credit Union",
  "First Tech Federal Credit Union",
  "Global Federal Credit Union",
  "Hughes Federal Credit Union",
  "Mountain America Federal Credit Union",
  "OneAZ Credit Union",
  "TruWest Credit Union",
  "Vantage West Credit Union",

  // Subprime / specialty (you requested)
  "Balboa",
  "CPS (Consumer Portfolio Services)",
  "Westlake Financial",
  "Regional Acceptance",
  "Exeter Finance",
  "Global Lending Services (GLS)",
  "Lendbuzz",
  "Foursight Capital",
  "Crescent (ARRA)",
  "GoFi",
  "Upgrade",
  "Unify",

  "Other",
] as const;

const LIENHOLDER_OPTIONS_SORTED = (() => {
  const list = [...LIENHOLDER_OPTIONS];
  const otherIndex = list.indexOf("Other");
  if (otherIndex >= 0) list.splice(otherIndex, 1);
  list.sort((a, b) => a.localeCompare(b, undefined, { sensitivity: "base" }));
  list.push("Other");
  return list;
})();

type EquipmentOption =
  // Engine
  | "V8"
  | "V6"
  | "4 Cylinder"
  | "Diesel"
  | "Electric"
  // Drivetrain
  | "4WD"
  | "2WD"
  // Cab
  | "Crew cab"
  | "Double cab"
  | "Regular cab"
  // Seating comfort, priority
  | "Third row seat"
  | "Leather seats"
  | "Heated seats"
  // Everything else
  | "Tow package"
  | "Bed liner"
  | "Running boards"
  | "Ventilated seats"
  | "Sunroof"
  | "Apple CarPlay"
  | "Android Auto"
  | "Navigation"
  | "Backup camera"
  | "360 camera"
  | "Blind spot monitoring"
  | "Adaptive cruise"
  | "Lane keep assist"
  | "Parking sensors"
  | "Remote start";

const EQUIPMENT_GROUPS: Array<{
  title: string;
  tone: "key" | "comfort" | "tech" | "exterior";
  options: EquipmentOption[];
}> = [
  {
    title: "Key vehicle requirements",
    tone: "key",
    options: [
      "V8",
      "V6",
      "4 Cylinder",
      "Diesel",
      "Electric",
      "4WD",
      "2WD",
      "Crew cab",
      "Double cab",
      "Regular cab",
    ],
  },
  {
    title: "Comfort features",
    tone: "comfort",
    options: [
      "Third row seat",
      "Leather seats",
      "Heated seats",
      "Ventilated seats",
      "Sunroof",
    ],
  },
  {
    title: "Technology features",
    tone: "tech",
    options: [
      "Navigation",
      "Apple CarPlay",
      "Android Auto",
      "Backup camera",
      "360 camera",
      "Blind spot monitoring",
      "Lane keep assist",
      "Adaptive cruise",
      "Parking sensors",
      "Remote start",
    ],
  },
  {
    title: "Exterior and utility",
    tone: "exterior",
    options: ["Tow package", "Bed liner", "Running boards"],
  },
];
function toggleArray<T>(arr: T[], value: T) {
  return arr.includes(value) ? arr.filter((x) => x !== value) : [...arr, value];
}
// 🔁 Backward compatibility for older saved drafts
function normalizeEquipmentValue(v: any): EquipmentOption | null {
  const s = String(v || "").trim();

  // Old values changed to new values
  if (s === "4-cylinder") return "4 Cylinder";
  if (s === "Third row") return "Third row seat";
  if (s === "Leather") return "Leather seats";

  // Keep valid current values
  return EQUIPMENT_GROUPS.some((group) =>
    group.options.includes(s as EquipmentOption)
  )
    ? (s as EquipmentOption)
    : null;
}
function normalizeEquipmentArray(arr: any): EquipmentOption[] {
  const list = Array.isArray(arr) ? arr : [];
  const normalized = list
    .map(normalizeEquipmentValue)
    .filter(Boolean) as EquipmentOption[];

  // Remove duplicates, keep order
  return Array.from(new Set(normalized));
}

type HeardAboutPrimary =
  | "Referral"
  | "Social Media"
  | "Website"
  | "Internet Search"
  | "Mailer"
  | "Service Visit"
  | "Walk In"
  | "Other";

type SocialPlatform = "Facebook" | "Instagram" | "TikTok" | "YouTube" | "Other";
type WebsiteHow =
  | "Search engine"
  | "Been on it before"
  | "Referred by someone"
  | "Clicked an ad"
  | "Other";
type WalkInHow =
  | "First time here"
  | "Been here before"
  | "Drove by"
  | "Nearby business"
  | "Other";

type ReplacementType =
  | "Sedan"
  | "Small SUV"
  | "Midsize SUV"
  | "Large SUV"
  | "3 Row SUV"
  | "Truck"
  | "Not Sure";
type CashDownPreset =
  | "500"
  | "1000"
  | "1500"
  | "2000"
  | "2500"
  | "3000"
  | "3500"
  | "4000"
  | "4500"
  | "5000"
  | "0"
  | "Other";

type VehicleHere = "Yes" | "No" | "";
type VehicleNotHereReason =
  | "Not with them today"
  | "At home"
  | "At work"
  | "In another state"
  | "Not drivable"
  | "Already sold or traded"
  | "Other"
  | "";

type TradeAssessPlan =
  | "Can bring it today"
  | "Can bring it this week"
  | "Can bring it later"
  | "Not sure"
  | "No"
  | "";
type PhotoAvailability = "Yes" | "No" | "";

type TradeIntent = "Yes" | "No" | "Maybe" | "";
type NoTradePlan =
  | "Adding to household"
  | "Belongs to someone else"
  | "Keeping as backup"
  | "Selling private party"
  | "Giving to family or friend"
  | "Already sold"
  | "Other"
  | "";

// ✅ NEW shopping fields
type VehicleCondition = "New" | "Pre-owned" | "Open to both";
type ShoppingFocus = "Specific make and model" | "Type of vehicle" | "";

/**
 * =========================
 * GUEST SHEET DATA
 * =========================
 */
type GuestSheet = {
  salesConsultant: string;
  department: Department;

  customerFirstName: string;
  customerLastName: string;
  customerPhone: string;
  customerEmail: string;

  customerStreet: string;
  customerCity: string;
  customerState: string;
  customerZip: string;

  heardPrimary: HeardAboutPrimary | "";
  heardReferralName: string;

  heardSocialPlatform: SocialPlatform | "";
  heardSocialOther: string;

  heardWebsiteHow: WebsiteHow | "";
  heardWebsiteOther: string;

  heardSearchEngine: "Google" | "Bing" | "Apple Maps" | "Other" | "";
  heardSearchOther: string;

  heardMailerName: string;

  heardServiceToday: "Yes" | "No" | "";
  heardWalkInHow: WalkInHow | "";
  heardWalkInOther: string;

  heardOtherText: string;

  // Current Vehicle: single-step capture, either VIN or Year/Make/Model
  currentVIN: string;
  currentYear: string;
  currentMake: string;
  currentMakeOther: string;
  currentModel: string;
  currentModelOther: string;

  currentVehicleHere: VehicleHere;

  vehicleNotHereReason: VehicleNotHereReason;
  vehicleNotHereOther: string;

  tradeAssessPlan: TradeAssessPlan;
  photoAvailability: PhotoAvailability;
  conditionNotes: string;

  ownedHowLong: string;

  likes: string[];
  likesOther: string;

  dislikes: string[];
  dislikesOther: string;

  plansToTrade: TradeIntent;
  noTradePlan: NoTradePlan;
  noTradePlanOther: string;
  noTradePlanNotes: string;

  oweMoney: "Yes" | "No" | "";
  lienholder: string;
  lienholderOther: string;
  hasTenDayPayoff: "Yes" | "No" | "";
  payoffAmount: string;
  currentPayment: string;
  originalLoanAmount: string;
  paidOffHasTitle: "Yes" | "No" | "";

  // ✅ NEW: Shopping condition + focus
  desiredCondition: VehicleCondition | "";
  shoppingFocus: ShoppingFocus;

  // Type-of-vehicle path
  replacementType: ReplacementType | "";

  // Specific make/model path
  desiredMake: string;
  desiredMakeOther: string;
  desiredModel: string;
  desiredModelOther: string;

  desiredMonthlyBudget: string;
  payingCash: boolean;
  mustHaveEquipment: EquipmentOption[];
  mustHaveOther: string;

  wouldLikeEquipment: EquipmentOption[];
  wouldLikeOther: string;

  hasFullCoverage: "Yes" | "No" | "";
  insuranceCarrier: string;
  insuranceCarrierOther: string;

  cashDownPreset: CashDownPreset | "";
  cashDownOtherAmount: string;

  maxCashIfRequired: string;

  readyToMoveForwardToday: "Yes" | "No" | "Maybe" | "";
};

const emptyGuestSheet = (profile: ConsultantProfile): GuestSheet => ({
  salesConsultant: profile.name,
  department: profile.department,

  customerFirstName: "",
  customerLastName: "",
  customerPhone: "",
  customerEmail: "",

  customerStreet: "",
  customerCity: "",
  customerState: "",
  customerZip: "",

  heardPrimary: "",
  heardReferralName: "",

  heardSocialPlatform: "",
  heardSocialOther: "",

  heardWebsiteHow: "",
  heardWebsiteOther: "",

  heardSearchEngine: "",
  heardSearchOther: "",

  heardMailerName: "",

  heardServiceToday: "",
  heardWalkInHow: "",
  heardWalkInOther: "",

  heardOtherText: "",

  currentVIN: "",
  currentYear: "",
  currentMake: "",
  currentMakeOther: "",
  currentModel: "",
  currentModelOther: "",

  currentVehicleHere: "",

  vehicleNotHereReason: "",
  vehicleNotHereOther: "",

  tradeAssessPlan: "",
  photoAvailability: "",
  conditionNotes: "",

  ownedHowLong: "",

  likes: [],
  likesOther: "",

  dislikes: [],
  dislikesOther: "",
  plansToTrade: "",
  noTradePlan: "",
  noTradePlanOther: "",
  noTradePlanNotes: "",

  oweMoney: "",
  lienholder: "",
  lienholderOther: "",
  hasTenDayPayoff: "",
  payoffAmount: "",
  currentPayment: "",
  originalLoanAmount: "",
  paidOffHasTitle: "",

  desiredCondition: "",
  shoppingFocus: "",

  replacementType: "",

  desiredMake: "",
  desiredMakeOther: "",
  desiredModel: "",
  desiredModelOther: "",

  desiredMonthlyBudget: "",
  payingCash: false,
  mustHaveEquipment: [],
  mustHaveOther: "",

  wouldLikeEquipment: [],
  wouldLikeOther: "",

  hasFullCoverage: "",
  insuranceCarrier: "",
  insuranceCarrierOther: "",

  cashDownPreset: "",
  cashDownOtherAmount: "",

  maxCashIfRequired: "",

  readyToMoveForwardToday: "",
});

const SESSION_KEY = "gs_logged_in_profile_v6";
const DRAFT_KEY = "gs_guest_sheet_draft_v6";

/**
 * =========================
 * HELPERS
 * =========================
 */
function onlyDigits(s: string) {
  return s.replace(/\D/g, "");
}
function formatPhoneUS(raw: string) {
  const digits = onlyDigits(raw).slice(0, 10);
  const a = digits.slice(0, 3);
  const b = digits.slice(3, 6);
  const c = digits.slice(6, 10);
  if (digits.length <= 3) return a ? `(${a}` : "";
  if (digits.length <= 6) return `(${a}) ${b}`;
  return `(${a}) ${b}-${c}`;
}
function isValidEmail(s: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.trim());
}
function isNonEmpty(s: string) {
  return s.trim().length > 0;
}
function isValidZip(zip: string) {
  const z = onlyDigits(zip);
  return z.length === 5;
}
function normalizeVin(v: string) {
  return v
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, 17);
}
function normalizeMake(m: string) {
  const cleaned = String(m || "")
    .trim()
    .replace(/\s+/g, " ");
  if (!cleaned) return "";
  if (/^MERCEDES[-\s]?BENZ$/i.test(cleaned)) return "Mercedes Benz";
  return cleaned.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());
}
function fullAddress(d: GuestSheet) {
  const parts = [
    d.customerStreet?.trim(),
    d.customerCity?.trim(),
    d.customerState?.trim(),
    onlyDigits(d.customerZip || ""),
  ].filter(Boolean);
  return parts.join(", ");
}
function moneyClean(s: string) {
  const cleaned = s.replace(/[^0-9.]/g, "");
  const parts = cleaned.split(".");
  if (parts.length <= 1) return cleaned;
  return `${parts[0]}.${parts.slice(1).join("").slice(0, 2)}`;
}
function fmtMoney(s: string) {
  const d = moneyClean(s);
  return d ? `$${d}` : "";
}

/**
 * =========================
 * OPTIONAL GOOGLE PLACES: STREET ONLY
 * =========================
 */
declare global {
  interface Window {
    google?: any;
  }
}
function useGooglePlacesLoader(apiKey: string) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!apiKey) return;
    if (window.google?.maps?.places) {
      setReady(true);
      return;
    }
    const id = "google-maps-script";
    if (document.getElementById(id)) return;

    const script = document.createElement("script");
    script.id = id;
    script.async = true;
    script.defer = true;
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places`;
    script.onload = () => setReady(true);
    script.onerror = () => setReady(false);
    document.head.appendChild(script);
  }, [apiKey]);

  return ready;
}

function StreetAutocomplete({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  const placesReady = useGooglePlacesLoader(GOOGLE_MAPS_API_KEY);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const svcRef = useRef<any>(null);

  useEffect(() => {
    if (!GOOGLE_MAPS_API_KEY) return;
    if (!placesReady) return;
    if (!svcRef.current && window.google?.maps?.places?.AutocompleteService) {
      svcRef.current = new window.google.maps.places.AutocompleteService();
    }
  }, [placesReady]);

  function fetchSuggestions(input: string) {
    if (!GOOGLE_MAPS_API_KEY) return;
    if (!placesReady) return;
    const svc = svcRef.current;
    if (!svc) return;

    const trimmed = input.trim();
    if (trimmed.length < 5) {
      setSuggestions([]);
      return;
    }

    svc.getPlacePredictions(
      {
        input: trimmed,
        types: ["address"],
        componentRestrictions: { country: "us" },
      },
      (preds: any[], status: any) => {
        if (
          !preds ||
          status !== window.google.maps.places.PlacesServiceStatus.OK
        ) {
          setSuggestions([]);
          return;
        }
        setSuggestions(preds.slice(0, 6).map((p) => p.description));
      }
    );
  }

  return (
    <div>
      <input
        className="field"
        value={value}
        onChange={(e) => {
          const v = e.target.value;
          onChange(v);
          fetchSuggestions(v);
        }}
        placeholder="Street address"
        autoComplete="street-address"
      />

      {GOOGLE_MAPS_API_KEY && placesReady && suggestions.length > 0 && (
        <div className="suggestions">
          {suggestions.map((s) => (
            <button
              key={s}
              className="suggestionBtn"
              onClick={() => {
                onChange(s);
                setSuggestions([]);
              }}
              type="button"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      {!GOOGLE_MAPS_API_KEY && (
        <div className="hint">
          Optional: add a Google Maps API key to enable street suggestions.
        </div>
      )}
    </div>
  );
}

/**
 * =========================
 * LOGIN SCREEN
 * =========================
 */
function Login({ onLogin }: { onLogin: (p: ConsultantProfile) => void }) {
  const [pin, setPin] = useState("");
  const match = useMemo(() => {
    const t = pin.trim();
    if (!t) return null;
    return ROSTER.find((r) => r.pin === t) || null;
  }, [pin]);

  return (
    <div className="container">
      <div className="shell">
        <div className="topbar">
          <div>
            <div className="title">Digital Guest Sheet</div>
            <div className="subtitle">
              Enter your PIN, start a clean customer check in.
            </div>
            <div className="badges">
              <span className="pill pillBlue">Blue, gold, modern</span>
              <span className="pill pillGold">One question at a time</span>
            </div>
          </div>
        </div>

        <div className="hr" />

        <div className="label prompt">PIN</div>
        <input
          className="field"
          inputMode="numeric"
          value={pin}
          onChange={(e) => setPin(onlyDigits(e.target.value).slice(0, 6))}
          placeholder="4 to 6 digits"
        />

        <div className="actions">
          <button
            className="btn btnPrimary"
            disabled={!match}
            onClick={() => match && onLogin(match)}
            type="button"
          >
            Log In
          </button>
        </div>

        {pin.trim().length > 0 && !match && (
          <div className="error">PIN not recognized.</div>
        )}
      </div>
    </div>
  );
}

/**
 * =========================
 * WIZARD STEPS
 * =========================
 */
type Step =
  | "CustomerName"
  | "CustomerPhone"
  | "CustomerEmail"
  | "CustomerAddress"
  | "HeardPrimary"
  | "HeardDetails"
  | "CurrentVehicle"
  | "VehicleHere"
  | "VehicleNotHereDetails"
  | "TradeIntent"
  | "NoTradePlan"
  | "OwnedHowLong"
  | "Likes"
  | "Dislikes"
  | "OweMoney"
  | "Lienholder"
  | "TenDayPayoff"
  | "PayoffAmount"
  | "CurrentPayment"
  | "OriginalLoanAmount"
  | "PaidOffTitle"
  | "ReplacementType"
  | "MonthlyBudget"
  | "MustHaves"
  | "NiceToHaves"
  | "FullCoverage"
  | "InsuranceCarrier"
  | "CashDown"
  | "CashDownOther"
  | "MaxCashIfRequired"
  | "ReadyToMove"
  | "Review";

function GuestSheetWizard({
  profile,
  onLogout,
}: {
  profile: ConsultantProfile;
  onLogout: () => void;
}) {
  const [data, setData] = useState<GuestSheet>(() => emptyGuestSheet(profile));
  const [step, setStep] = useState<Step>("CustomerName");
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  }, [step]);
  const printFrameRef = useRef<HTMLIFrameElement | null>(null);

  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [vinDecoding, setVinDecoding] = useState(false);
  const [vinDecodedMsg, setVinDecodedMsg] = useState<string>("");

  useEffect(() => {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (!raw) return;

    try {
      const parsed = JSON.parse(raw) as GuestSheet;

      if (parsed.salesConsultant === profile.name) {
        setData({
          ...parsed,
          mustHaveEquipment: normalizeEquipmentArray(
            (parsed as any).mustHaveEquipment
          ),
          wouldLikeEquipment: normalizeEquipmentArray(
            (parsed as any).wouldLikeEquipment
          ),
        });
      }
    } catch {
      // ignore
    }
  }, [profile.name]);

  useEffect(() => {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(data));
  }, [data]);

  function update<K extends keyof GuestSheet>(key: K, value: GuestSheet[K]) {
    setData((p) => ({ ...p, [key]: value }));
  }

  const currentModels = useMemo(() => {
    const make = data.currentMake;
    if (!make) return [];
    return MODELS_BY_MAKE[make] || ["Other"];
  }, [data.currentMake]);

  const desiredModels = useMemo(() => {
    const make = data.desiredMake;
    if (!make) return [];
    return MODELS_BY_MAKE[make] || ["Other"];
  }, [data.desiredMake]);

  const stepOrder: Step[] = useMemo(() => {
    const order: Step[] = [
      "CustomerName",
      "CustomerPhone",
      "CustomerEmail",
      "CustomerAddress",
      "HeardPrimary",
      "HeardDetails",

      // ✅ Ask trade intent BEFORE anything vehicle-related
      "TradeIntent",
    ];

    // ✅ If they are NOT trading, skip ALL current-vehicle questions and jump to shopping questions
    if (data.plansToTrade === "No") {
      order.push(
        // these are your “what are you looking for” steps
        "ReplacementType", // (this is where your new/pre-owned/open + specific vs type should live if you already added it)
        "MonthlyBudget",
        "MustHaves",
        "NiceToHaves",
        "FullCoverage"
      );

      if (data.hasFullCoverage === "Yes") order.push("InsuranceCarrier");

      order.push("CashDown");
      if (data.cashDownPreset === "Other") order.push("CashDownOther");

      order.push("MaxCashIfRequired", "ReadyToMove", "Review");
      return order;
    }

    // ✅ If they ARE trading (Yes or Maybe), run the current-vehicle path
    order.push("CurrentVehicle", "VehicleHere");
    if (data.currentVehicleHere === "No") order.push("VehicleNotHereDetails");

    order.push("OwnedHowLong", "Likes", "Dislikes");

    order.push("OweMoney");
    if (data.oweMoney === "Yes") {
      order.push("Lienholder", "TenDayPayoff");
      if (data.hasTenDayPayoff === "Yes") order.push("PayoffAmount");
      order.push("CurrentPayment", "OriginalLoanAmount");
    }

    if (data.oweMoney === "No") order.push("PaidOffTitle");

    order.push(
      "ReplacementType",
      "MonthlyBudget",
      "MustHaves",
      "NiceToHaves",
      "FullCoverage"
    );
    if (data.hasFullCoverage === "Yes") order.push("InsuranceCarrier");

    order.push("CashDown");
    if (data.cashDownPreset === "Other") order.push("CashDownOther");

    order.push("MaxCashIfRequired", "ReadyToMove", "Review");
    return order;
  }, [
    data.plansToTrade,
    data.currentVehicleHere,
    data.oweMoney,
    data.hasTenDayPayoff,
    data.hasFullCoverage,
    data.cashDownPreset,
  ]);

  const idx = stepOrder.indexOf(step);
  const total = stepOrder.length;

  function goNext() {
    setError("");
    const next = stepOrder[idx + 1];
    if (next) setStep(next);
  }
  function goBack() {
    setError("");
    const prev = stepOrder[idx - 1];
    if (prev) setStep(prev);
  }

  function resetAll() {
    localStorage.removeItem(DRAFT_KEY);
    setData(emptyGuestSheet(profile));
    setStep("CustomerName");
    setError("");
    setSubmitted(false);
    setVinDecodedMsg("");
  }

  function validateStep(): boolean {
    setError("");

    const req = (ok: boolean, msg: string) => {
      if (!ok) {
        setError(msg);
        return false;
      }
      return true;
    };

    if (step === "CustomerName") {
      return (
        req(
          isNonEmpty(data.customerFirstName),
          "Enter the customer first name."
        ) &&
        req(isNonEmpty(data.customerLastName), "Enter the customer last name.")
      );
    }

    if (step === "CustomerPhone") {
      return req(
        onlyDigits(data.customerPhone).length === 10,
        "Enter a valid 10 digit phone number."
      );
    }

    if (step === "CustomerEmail") {
      const email = data.customerEmail.trim();

      // ✅ Email is optional
      if (!email) return true;

      // ✅ If entered, it must be valid
      return req(isValidEmail(email), "Enter a valid email address.");
    }

    if (step === "CustomerAddress") {
      const street = data.customerStreet?.trim() || "";
      const city = data.customerCity?.trim() || "";
      const state = data.customerState?.trim() || "";
      const zip = onlyDigits(data.customerZip || "");

      // ✅ Address is optional
      const allBlank = !street && !city && !state && !zip;
      if (allBlank) return true;

      // ✅ If they start it, require it to be complete
      return (
        req(
          isNonEmpty(street),
          "Enter street address, or clear the address."
        ) &&
        req(isNonEmpty(city), "Enter city.") &&
        req(isNonEmpty(state), "Select state.") &&
        req(zip.length === 5, "Enter a valid 5 digit ZIP code.")
      );
    }

    if (step === "HeardPrimary")
      return req(!!data.heardPrimary, "Select how they heard about us.");

    if (step === "HeardDetails") {
      const p = data.heardPrimary;
      if (p === "Referral")
        return req(isNonEmpty(data.heardReferralName), "Enter referral name.");
      if (p === "Social Media") {
        return (
          req(!!data.heardSocialPlatform, "Select which social media.") &&
          req(
            data.heardSocialPlatform !== "Other" ||
              isNonEmpty(data.heardSocialOther),
            "Specify the social platform."
          )
        );
      }
      if (p === "Website") {
        return (
          req(!!data.heardWebsiteHow, "Select how they got to the website.") &&
          req(
            data.heardWebsiteHow !== "Other" ||
              isNonEmpty(data.heardWebsiteOther),
            "Specify how they got to the website."
          )
        );
      }
      if (p === "Internet Search") {
        return (
          req(!!data.heardSearchEngine, "Select the search source.") &&
          req(
            data.heardSearchEngine !== "Other" ||
              isNonEmpty(data.heardSearchOther),
            "Specify the search source."
          )
        );
      }
      if (p === "Mailer")
        return req(
          isNonEmpty(data.heardMailerName),
          "Enter the mailer name or description."
        );
      if (p === "Service Visit")
        return req(!!data.heardServiceToday, "Was it a service visit today?");
      if (p === "Walk In") {
        return (
          req(!!data.heardWalkInHow, "Select the walk in detail.") &&
          req(
            data.heardWalkInHow !== "Other" ||
              isNonEmpty(data.heardWalkInOther),
            "Specify the walk in detail."
          )
        );
      }
      if (p === "Other")
        return req(
          isNonEmpty(data.heardOtherText),
          "Enter how they heard about us."
        );
      return true;
    }

    if (step === "CurrentVehicle") {
      const vinOk = data.currentVIN.trim().length === 17;
      const makeOk = !!data.currentMake;
      const makeOtherOk =
        data.currentMake !== "Other" || isNonEmpty(data.currentMakeOther);
      const modelOk = !!data.currentModel;
      const modelOtherOk =
        data.currentModel !== "Other" || isNonEmpty(data.currentModelOther);
      const yOk = !!data.currentYear;

      const dropdownOk =
        yOk && makeOk && makeOtherOk && modelOk && modelOtherOk;

      return req(
        vinOk || dropdownOk,
        "Enter a 17 character VIN, or select Year, Make, Model."
      );
    }

    if (step === "VehicleHere")
      return req(!!data.currentVehicleHere, "Is the vehicle here today?");

    if (step === "VehicleNotHereDetails") {
      return (
        req(!!data.vehicleNotHereReason, "Select why it is not here.") &&
        req(
          data.vehicleNotHereReason !== "Other" ||
            isNonEmpty(data.vehicleNotHereOther),
          "Specify why it is not here."
        ) &&
        req(!!data.tradeAssessPlan, "Select when they can bring it in.") &&
        req(!!data.photoAvailability, "Do they have photos?") &&
        req(
          data.photoAvailability !== "No" || isNonEmpty(data.conditionNotes),
          "Add quick condition notes if no photos."
        )
      );
    }

    if (step === "TradeIntent")
      return req(
        !!data.plansToTrade,
        "Are they planning to trade the current vehicle?"
      );

    if (step === "NoTradePlan") {
      return (
        req(!!data.noTradePlan, "Select the plan for the current vehicle.") &&
        req(
          data.noTradePlan !== "Other" || isNonEmpty(data.noTradePlanOther),
          "Specify the plan."
        )
      );
    }

    if (step === "OwnedHowLong")
      return req(
        isNonEmpty(data.ownedHowLong),
        "Enter how long they have had it."
      );

    if (step === "Likes") {
      return req(
        data.likes.length > 0 || isNonEmpty(data.likesOther),
        "Select at least one like, or type a note."
      );
    }

    if (step === "Dislikes") {
      return req(
        data.dislikes.length > 0 || isNonEmpty(data.dislikesOther),
        "Select at least one dislike, or type a note."
      );
    }

    if (step === "OweMoney")
      return req(!!data.oweMoney, "Do they owe money on it?");
    if (step === "Lienholder")
      return req(isNonEmpty(data.lienholder), "Enter lienholder name.");
    if (step === "TenDayPayoff")
      return req(!!data.hasTenDayPayoff, "Do they have a 10 day payoff?");
    if (step === "PayoffAmount")
      return req(isNonEmpty(data.payoffAmount), "Enter the payoff amount.");
    if (step === "CurrentPayment")
      return req(
        isNonEmpty(data.currentPayment),
        "Enter current monthly payment."
      );
    if (step === "OriginalLoanAmount") {
      // Optional, but if entered must be numeric
      if (!data.originalLoanAmount.trim()) return true;

      return req(
        !!moneyClean(data.originalLoanAmount),
        "Enter the original financed amount, numbers only."
      );
    }
    if (step === "PaidOffTitle")
      return req(!!data.paidOffHasTitle, "Do they have the title?");

    // ✅ ReplacementType validation: if New, force Chevy make/model path
    if (step === "ReplacementType") {
      const isNew = data.desiredCondition === "New";

      const condOk = !!data.desiredCondition;

      // If New, we do not require the focus question at all
      const focusOk = isNew ? true : !!data.shoppingFocus;

      const typeOk =
        !isNew && data.shoppingFocus === "Type of vehicle"
          ? !!data.replacementType
          : true;

      const makeOk =
        isNew || data.shoppingFocus === "Specific make and model"
          ? !!data.desiredMake
          : true;

      const makeOtherOk =
        !isNew && data.shoppingFocus === "Specific make and model"
          ? data.desiredMake !== "Other" || isNonEmpty(data.desiredMakeOther)
          : true;

      const modelOk =
        isNew || data.shoppingFocus === "Specific make and model"
          ? !!data.desiredModel
          : true;

      const modelOtherOk =
        isNew || data.shoppingFocus === "Specific make and model"
          ? data.desiredModel !== "Other" || isNonEmpty(data.desiredModelOther)
          : true;

      // Extra enforcement: if New, make must be Chevrolet
      const newMakeOk = isNew ? data.desiredMake === "Chevrolet" : true;

      return (
        req(condOk, "Select new, pre owned, or open to both.") &&
        req(focusOk, "Select specific make and model, or type of vehicle.") &&
        req(typeOk, "Select the type of vehicle.") &&
        req(makeOk, "Select the make.") &&
        req(newMakeOk, "New vehicles must be Chevrolet.") &&
        req(makeOtherOk, "Enter the make.") &&
        req(modelOk, "Select the model.") &&
        req(modelOtherOk, "Enter the model.")
      );
    }

    if (step === "MonthlyBudget")
      return req(
        isNonEmpty(data.desiredMonthlyBudget),
        "Enter the monthly budget."
      );
    if (step === "MustHaves")
      return req(
        data.mustHaveEquipment.length > 0 || isNonEmpty(data.mustHaveOther),
        "Select at least one must have item, or type a note."
      );

    if (step === "NiceToHaves") return true;

    if (step === "FullCoverage")
      return req(!!data.hasFullCoverage, "Do they have full coverage?");
    if (step === "InsuranceCarrier") {
      return (
        req(!!data.insuranceCarrier, "Select an insurance carrier.") &&
        req(
          data.insuranceCarrier !== "Other" ||
            isNonEmpty(data.insuranceCarrierOther),
          "Type the insurance carrier."
        )
      );
    }

    if (step === "CashDown")
      return req(!!data.cashDownPreset, "Select a cash down amount.");
    if (step === "CashDownOther")
      return req(
        isNonEmpty(data.cashDownOtherAmount),
        "Enter the cash down amount."
      );

    if (step === "MaxCashIfRequired")
      return req(
        isNonEmpty(data.maxCashIfRequired),
        "Enter the maximum additional cash down."
      );

    if (step === "ReadyToMove")
      return req(!!data.readyToMoveForwardToday, "Select an answer.");

    return true;
  }

  async function decodeVin() {
    setError("");
    setVinDecodedMsg("");

    const vin = normalizeVin(data.currentVIN);
    update("currentVIN", vin);

    if (vin.length !== 17) {
      setError("VIN must be 17 characters.");
      return;
    }

    setVinDecoding(true);
    try {
      const url = `https://vpic.nhtsa.dot.gov/api/vehicles/DecodeVinValues/${vin}?format=json`;
      const res = await fetch(url);
      if (!res.ok) throw new Error("VIN decode failed.");

      const row = j?.Results?.[0] || {};

      const yr = String(row.ModelYear || "").trim();
      const mkRaw = String(row.Make || "").trim();
      const mk = normalizeMake(mkRaw);
      const mdl = String(row.Model || "").trim();

      if (!yr && !mk && !mdl) {
        setVinDecodedMsg(
          "VIN decoded, but no year, make, model returned. You can still enter manually."
        );
        return;
      }

      if (yr) update("currentYear", yr);

      if (mk) {
        if (MAKE_OPTIONS.includes(mk)) {
          update("currentMake", mk);
          update("currentMakeOther", "");
        } else {
          update("currentMake", "Other");
          update("currentMakeOther", mk);
        }
      }

      if (mdl) {
        const list =
          MODELS_BY_MAKE[
            mk && MAKE_OPTIONS.includes(mk) ? mk : data.currentMake
          ] || [];
        const match = list.find((x) => x.toLowerCase() === mdl.toLowerCase());
        if (match) {
          update("currentModel", match);
          update("currentModelOther", "");
        } else {
          update("currentModel", "Other");
          update("currentModelOther", mdl);
        }
      }

      setVinDecodedMsg(
        `Decoded ✅ ${[yr, mk, mdl].filter(Boolean).join(" ")}`.trim()
      );
    } catch (e: any) {
      setError(e?.message || "VIN decode failed.");
    } finally {
      setVinDecoding(false);
    }
  }

  function escapeHtml(s: string) {
    return s
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function resolveMake(make: string, other: string) {
    return make === "Other" ? other : make;
  }
  function resolveModel(model: string, other: string) {
    return model === "Other" ? other : model;
  }

  function buildPrintableHtml() {
    const nowStr = new Date().toLocaleString();

    const cashDownValue =
      data.cashDownPreset === "Other"
        ? data.cashDownOtherAmount.trim()
        : data.cashDownPreset;

    const finalCurrentMake = resolveMake(
      data.currentMake,
      data.currentMakeOther
    );
    const finalCurrentModel = resolveModel(
      data.currentModel,
      data.currentModelOther
    );

    const finalDesiredMake = resolveMake(
      data.desiredMake,
      data.desiredMakeOther
    );
    const finalDesiredModel = resolveModel(
      data.desiredModel,
      data.desiredModelOther
    );

    const lookingForValue =
      data.shoppingFocus === "Specific make and model"
        ? `${finalDesiredMake} ${finalDesiredModel}`.trim()
        : data.replacementType || "";

    const addr = fullAddress(data);

    const mustHaveList = [...data.mustHaveEquipment, data.mustHaveOther]
      .filter(Boolean)
      .join(", ");
    const wouldLikeList = [...data.wouldLikeEquipment, data.wouldLikeOther]
      .filter(Boolean)
      .join(", ");

    const lines: Array<{ label: string; value: string }> = [
      { label: "Department", value: data.department },
      { label: "Sales Consultant", value: data.salesConsultant },
      { label: "Printed At", value: nowStr },

      {
        label: "Customer Name",
        value: `${data.customerFirstName} ${data.customerLastName}`.trim(),
      },
      { label: "Phone", value: data.customerPhone },
      { label: "Email", value: data.customerEmail },
      { label: "Address", value: addr },

      { label: "Heard About Us", value: data.heardPrimary || "" },
      { label: "Referral Name", value: data.heardReferralName || "" },
      {
        label: "Social Platform",
        value: data.heardSocialPlatform
          ? `${data.heardSocialPlatform}${
              data.heardSocialPlatform === "Other"
                ? `, ${data.heardSocialOther}`
                : ""
            }`
          : "",
      },
      {
        label: "Website How",
        value: data.heardWebsiteHow
          ? `${data.heardWebsiteHow}${
              data.heardWebsiteHow === "Other"
                ? `, ${data.heardWebsiteOther}`
                : ""
            }`
          : "",
      },
      {
        label: "Search Source",
        value: data.heardSearchEngine
          ? `${data.heardSearchEngine}${
              data.heardSearchEngine === "Other"
                ? `, ${data.heardSearchOther}`
                : ""
            }`
          : "",
      },
      { label: "Mailer", value: data.heardMailerName || "" },
      { label: "Service Visit Today", value: data.heardServiceToday || "" },
      {
        label: "Walk In Detail",
        value: data.heardWalkInHow
          ? `${data.heardWalkInHow}${
              data.heardWalkInHow === "Other"
                ? `, ${data.heardWalkInOther}`
                : ""
            }`
          : "",
      },
      { label: "Heard Other", value: data.heardOtherText || "" },

      {
        label: "Current Vehicle",
        value:
          `${data.currentYear} ${finalCurrentMake} ${finalCurrentModel}`.trim(),
      },
      { label: "VIN", value: data.currentVIN || "" },

      { label: "Vehicle Here", value: data.currentVehicleHere || "" },
      {
        label: "Not Here Reason",
        value:
          data.currentVehicleHere === "No"
            ? data.vehicleNotHereReason === "Other"
              ? data.vehicleNotHereOther
              : data.vehicleNotHereReason
            : "",
      },
      {
        label: "Bring For Assessment",
        value: data.currentVehicleHere === "No" ? data.tradeAssessPlan : "",
      },
      {
        label: "Photos Available",
        value: data.currentVehicleHere === "No" ? data.photoAvailability : "",
      },
      { label: "Condition Notes", value: data.conditionNotes || "" },

      { label: "Owned How Long", value: data.ownedHowLong },

      {
        label: "Likes",
        value: [...(data.likes || []), data.likesOther]
          .filter(Boolean)
          .join(", "),
      },
      {
        label: "Dislikes",
        value: [...(data.dislikes || []), data.dislikesOther]
          .filter(Boolean)
          .join(", "),
      },

      { label: "Planning To Trade", value: data.plansToTrade || "" },
      {
        label: "Plan For Current Vehicle",
        value:
          data.plansToTrade === "No"
            ? `${
                data.noTradePlan === "Other"
                  ? data.noTradePlanOther
                  : data.noTradePlan
              }${
                data.noTradePlanNotes ? `, Notes: ${data.noTradePlanNotes}` : ""
              }`
            : "",
      },

      { label: "Owe Money", value: data.oweMoney || "" },
      {
        label: "Lienholder",
        value:
          data.lienholder === "Other"
            ? data.lienholderOther
            : data.lienholder || "",
      },
      { label: "Has 10 Day Payoff", value: data.hasTenDayPayoff || "" },
      {
        label: "Payoff Amount",
        value: data.payoffAmount
          ? fmtMoney(data.payoffAmount) || data.payoffAmount
          : "",
      },
      {
        label: "Current Payment",
        value: data.currentPayment
          ? fmtMoney(data.currentPayment) || data.currentPayment
          : "",
      },
      {
        label: "Original Loan Amount",
        value: data.originalLoanAmount
          ? fmtMoney(data.originalLoanAmount) || data.originalLoanAmount
          : "",
      },

      { label: "Paid Off, Has Title", value: data.paidOffHasTitle || "" },

      { label: "Shopping (New, Used)", value: data.desiredCondition || "" },
      { label: "Vehicle Preference", value: lookingForValue },
      { label: "Must Have Equipment", value: mustHaveList },
      { label: "Would Like Equipment", value: wouldLikeList },

      {
        label: "Monthly Budget Goal",
        value: data.payingCash
          ? "Paying cash"
          : data.desiredMonthlyBudget
          ? fmtMoney(data.desiredMonthlyBudget) || data.desiredMonthlyBudget
          : "",
      },

      { label: "Full Coverage", value: data.hasFullCoverage || "" },
      {
        label: "Insurance Carrier",
        value:
          data.insuranceCarrier === "Other"
            ? data.insuranceCarrierOther
            : data.insuranceCarrier || "",
      },

      {
        label: "Cash Down Today",
        value: cashDownValue ? fmtMoney(cashDownValue) || cashDownValue : "",
      },
      {
        label: "Max Additional Cash Down",
        value: data.maxCashIfRequired
          ? fmtMoney(data.maxCashIfRequired) || data.maxCashIfRequired
          : "",
      },

      {
        label: "Ready To Move Today",
        value: data.readyToMoveForwardToday || "",
      },
    ];

    const rows = lines
      .filter((x) => x.value && String(x.value).trim() !== "")
      .map(
        (x) =>
          `<tr>
            <td style="padding:8px 10px;border:1px solid #e5e7eb;font-weight:600;width:220px;">${escapeHtml(
              x.label
            )}</td>
            <td style="padding:8px 10px;border:1px solid #e5e7eb;">${escapeHtml(
              String(x.value)
            )}</td>
          </tr>`
      )
      .join("");

    return `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <title>Guest Sheet</title>
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <style>
    @page { margin: 0.5in; }
    body { font-family: Arial, Helvetica, sans-serif; color: #111827; }
    .header { display:flex; align-items:center; justify-content:space-between; margin-bottom: 12px; }
    .brand { display:flex; align-items:center; gap: 12px; }
    .logo { height: 52px; object-fit: contain; }
    h1 { font-size: 18px; margin: 0; }
    .sub { font-size: 12px; color: #374151; margin: 4px 0 0 0; }
    .meta { font-size: 12px; color: #374151; text-align:right; }
    table { width: 100%; border-collapse: collapse; font-size: 12px; }
    .foot { margin-top: 14px; font-size: 11px; color: #6b7280; }
  </style>
</head>
<body>
  <div class="header">
    <div class="brand">
      <img class="logo" src="${sandsLogo}" alt="Sands Chevrolet Glendale" />
      <div>
        <h1>Sands Chevrolet Glendale, Guest Sheet</h1>
        <div class="sub">Manager review copy. Keep this sheet on the deal.</div>
      </div>
    </div>
    <div class="meta">
      <div><b>Date, time</b></div>
      <div>${escapeHtml(nowStr)}</div>
    </div>
  </div>

  <table>${rows}</table>

  <div class="foot">Generated ${escapeHtml(nowStr)}</div>
</body>
</html>`;
  }

  function printSheet() {
    setError("");

    const html = buildPrintableHtml();

    if (!printFrameRef.current) {
      const iframe = document.createElement("iframe");
      iframe.style.position = "fixed";
      iframe.style.right = "0";
      iframe.style.bottom = "0";
      iframe.style.width = "0";
      iframe.style.height = "0";
      iframe.style.border = "0";
      iframe.style.opacity = "0";
      iframe.setAttribute("aria-hidden", "true");
      document.body.appendChild(iframe);
      printFrameRef.current = iframe;
    }

    const iframe = printFrameRef.current;
    const doc = iframe.contentWindow?.document;

    if (!doc) {
      setError("Print failed, iframe document not available.");
      return;
    }

    doc.open();
    doc.write(html);
    doc.close();

    setTimeout(() => {
      iframe.contentWindow?.focus();
      iframe.contentWindow?.print();
    }, 250);
  }

  async function submit() {
    setError("");
    setSubmitting(true);

    try {
      const cashDownValue =
        data.cashDownPreset === "Other"
          ? data.cashDownOtherAmount.trim()
          : data.cashDownPreset;

      const finalCurrentMake = resolveMake(
        data.currentMake,
        data.currentMakeOther
      );
      const finalCurrentModel = resolveModel(
        data.currentModel,
        data.currentModelOther
      );

      const finalDesiredMake = resolveMake(
        data.desiredMake,
        data.desiredMakeOther
      );
      const finalDesiredModel = resolveModel(
        data.desiredModel,
        data.desiredModelOther
      );

      const payload = {
        secret: SHARED_SECRET,
        submittedAt: new Date().toISOString(),

        department: data.department,
        salesConsultant: data.salesConsultant,

        customerFirstName: data.customerFirstName,
        customerLastName: data.customerLastName,
        customerPhone: data.customerPhone,
        customerEmail: data.customerEmail,

        customerStreet: data.customerStreet,
        customerCity: data.customerCity,
        customerState: data.customerState,
        customerZip: onlyDigits(data.customerZip),

        heardPrimary: data.heardPrimary,
        heardReferralName: data.heardReferralName,
        heardSocialPlatform: data.heardSocialPlatform,
        heardSocialOther: data.heardSocialOther,
        heardWebsiteHow: data.heardWebsiteHow,
        heardWebsiteOther: data.heardWebsiteOther,
        heardSearchEngine: data.heardSearchEngine,
        heardSearchOther: data.heardSearchOther,
        heardMailerName: data.heardMailerName,
        heardServiceToday: data.heardServiceToday,
        heardWalkInHow: data.heardWalkInHow,
        heardWalkInOther: data.heardWalkInOther,
        heardOtherText: data.heardOtherText,

        currentVIN: data.currentVIN,
        currentYear: data.currentYear,
        currentMake: finalCurrentMake,
        currentModel: finalCurrentModel,

        currentVehicleHere: data.currentVehicleHere,

        vehicleNotHereReason:
          data.vehicleNotHereReason === "Other"
            ? data.vehicleNotHereOther
            : data.vehicleNotHereReason,
        tradeAssessPlan: data.tradeAssessPlan,
        photoAvailability: data.photoAvailability,
        conditionNotes: data.conditionNotes,

        ownedHowLong: data.ownedHowLong,

        likes: data.likes,
        likesOther: data.likesOther,
        dislikes: data.dislikes,
        dislikesOther: data.dislikesOther,

        plansToTrade: data.plansToTrade,
        noTradePlan:
          data.plansToTrade === "No"
            ? data.noTradePlan === "Other"
              ? data.noTradePlanOther
              : data.noTradePlan
            : "",
        noTradePlanNotes:
          data.plansToTrade === "No" ? data.noTradePlanNotes : "",

        oweMoney: data.oweMoney,
        lienholder:
          data.lienholder === "Other" ? data.lienholderOther : data.lienholder,
        hasTenDayPayoff: data.hasTenDayPayoff,
        payoffAmount: data.payoffAmount,
        currentPayment: data.currentPayment,
        paidOffHasTitle: data.paidOffHasTitle,

        desiredCondition: data.desiredCondition,
        shoppingFocus: data.shoppingFocus,
        replacementType: data.replacementType,
        desiredMake: finalDesiredMake,
        desiredModel: finalDesiredModel,

        desiredMonthlyBudget: data.desiredMonthlyBudget,
        mustHaveEquipment: data.mustHaveEquipment,
        mustHaveOther: data.mustHaveOther,

        wouldLikeEquipment: data.wouldLikeEquipment,
        wouldLikeOther: data.wouldLikeOther,

        hasFullCoverage: data.hasFullCoverage,
        insuranceCarrier:
          data.insuranceCarrier === "Other"
            ? data.insuranceCarrierOther
            : data.insuranceCarrier,

        cashDown: cashDownValue,
        maxCashIfRequired: data.maxCashIfRequired,

        readyToMoveForwardToday: data.readyToMoveForwardToday,
      };
      await insertGuestSheet({
        consultant_name: data.salesConsultant,
        manager_name: "", // optional for now
        guest_name: `${data.customerFirstName} ${data.customerLastName}`.trim(),
        phone: data.customerPhone,
        email: data.customerEmail,
        vehicle_interest:
          data.shoppingFocus === "Specific make and model"
            ? `${resolveMake(
                data.desiredMake,
                data.desiredMakeOther
              )} ${resolveModel(
                data.desiredModel,
                data.desiredModelOther
              )}`.trim()
            : data.replacementType || "",
        trade_yes: data.plansToTrade === "Yes",
        finance_intent: data.payingCash ? "Cash" : "Finance",
        notes: JSON.stringify(payload), // keeps the full record
        is_complete: true,
      });

      setSubmitted(true);
      localStorage.removeItem(DRAFT_KEY);
    } catch (e: any) {
      setError(e?.message || "Submit failed.");
    } finally {
      setSubmitting(false);
    }
  }

  function nextClicked() {
    if (!validateStep()) return;
    goNext();
  }

  const header = (
    <div className="topbar">
      <div>
        <div className="title">Guest Sheet Check In</div>
        <div className="subtitle">
          Logged in as <b>{profile.name}</b>
        </div>
        <div className="badges">
          <span
            className={`pill ${
              profile.department === "New/Internet" ? "pillBlue" : "pillGold"
            }`}
          >
            {profile.department}
          </span>
          <span className="pill">
            Step {idx + 1} of {total}
          </span>
        </div>
        <div className="progress">
          The goal is accuracy, not speed. Ask it clean, then move on.
        </div>
      </div>

      <div style={{ display: "flex", gap: 10, minWidth: 260 }}>
        <button
          className="btn btnTertiary"
          onClick={resetAll}
          type="button"
          title="Clear this guest sheet"
        >
          Reset
        </button>
        <button className="btn btnSecondary" onClick={onLogout} type="button">
          Log Out
        </button>
      </div>
    </div>
  );

  function renderHeardDetails() {
    const p = data.heardPrimary;

    if (p === "Referral") {
      return (
        <>
          <div className="label prompt">Referral name</div>
          <input
            className="field"
            value={data.heardReferralName}
            onChange={(e) => update("heardReferralName", e.target.value)}
            placeholder="Who referred you?"
          />
        </>
      );
    }

    if (p === "Social Media") {
      return (
        <>
          <div className="label prompt">Which social media?</div>
          <select
            className="field"
            value={data.heardSocialPlatform}
            onChange={(e) =>
              update("heardSocialPlatform", e.target.value as any)
            }
          >
            <option value="">Select one</option>
            <option>Facebook</option>
            <option>Instagram</option>
            <option>TikTok</option>
            <option>YouTube</option>
            <option>Other</option>
          </select>

          {data.heardSocialPlatform === "Other" && (
            <>
              <div className="label prompt" style={{ marginTop: 12 }}>
                Specify
              </div>
              <input
                className="field"
                value={data.heardSocialOther}
                onChange={(e) => update("heardSocialOther", e.target.value)}
                placeholder="Platform name"
              />
            </>
          )}
        </>
      );
    }

    if (p === "Website") {
      return (
        <>
          <div className="label prompt">How did they get to the website?</div>
          <select
            className="field"
            value={data.heardWebsiteHow}
            onChange={(e) => update("heardWebsiteHow", e.target.value as any)}
          >
            <option value="">Select one</option>
            <option>Search engine</option>
            <option>Been on it before</option>
            <option>Referred by someone</option>
            <option>Clicked an ad</option>
            <option>Other</option>
          </select>

          {data.heardWebsiteHow === "Other" && (
            <>
              <div className="label prompt" style={{ marginTop: 12 }}>
                Specify
              </div>
              <input
                className="field"
                value={data.heardWebsiteOther}
                onChange={(e) => update("heardWebsiteOther", e.target.value)}
                placeholder="Short answer"
              />
            </>
          )}
        </>
      );
    }

    if (p === "Internet Search") {
      return (
        <>
          <div className="label prompt">Search source</div>
          <select
            className="field"
            value={data.heardSearchEngine}
            onChange={(e) => update("heardSearchEngine", e.target.value as any)}
          >
            <option value="">Select one</option>
            <option>Google</option>
            <option>Bing</option>
            <option>Apple Maps</option>
            <option>Other</option>
          </select>

          {data.heardSearchEngine === "Other" && (
            <>
              <div className="label prompt" style={{ marginTop: 12 }}>
                Specify
              </div>
              <input
                className="field"
                value={data.heardSearchOther}
                onChange={(e) => update("heardSearchOther", e.target.value)}
                placeholder="Short answer"
              />
            </>
          )}
        </>
      );
    }

    if (p === "Mailer") {
      return (
        <>
          <div className="label prompt">Mailer name or description</div>
          <input
            className="field"
            value={data.heardMailerName}
            onChange={(e) => update("heardMailerName", e.target.value)}
            placeholder="Example: service coupon, holiday flyer"
          />
        </>
      );
    }

    if (p === "Service Visit") {
      return (
        <>
          <div className="label prompt">Was it a service visit today?</div>
          <select
            className="field"
            value={data.heardServiceToday}
            onChange={(e) => update("heardServiceToday", e.target.value as any)}
          >
            <option value="">Select one</option>
            <option>Yes</option>
            <option>No</option>
          </select>
        </>
      );
    }

    if (p === "Walk In") {
      return (
        <>
          <div className="label prompt">Walk in detail</div>
          <select
            className="field"
            value={data.heardWalkInHow}
            onChange={(e) => update("heardWalkInHow", e.target.value as any)}
          >
            <option value="">Select one</option>
            <option>First time here</option>
            <option>Been here before</option>
            <option>Drove by</option>
            <option>Nearby business</option>
            <option>Other</option>
          </select>

          {data.heardWalkInHow === "Other" && (
            <>
              <div className="label prompt" style={{ marginTop: 12 }}>
                Specify
              </div>
              <input
                className="field"
                value={data.heardWalkInOther}
                onChange={(e) => update("heardWalkInOther", e.target.value)}
                placeholder="Short answer"
              />
            </>
          )}
        </>
      );
    }

    if (p === "Other") {
      return (
        <>
          <div className="label prompt">How did they hear about us?</div>
          <input
            className="field"
            value={data.heardOtherText}
            onChange={(e) => update("heardOtherText", e.target.value)}
            placeholder="Short answer"
          />
        </>
      );
    }

    return <div className="hint">Select a category first.</div>;
  }

  function renderVehicleNotHereDetails() {
    return (
      <>
        <div className="label prompt">Why is it not here today?</div>
        <select
          className="field"
          value={data.vehicleNotHereReason}
          onChange={(e) =>
            update("vehicleNotHereReason", e.target.value as any)
          }
        >
          <option value="">Select one</option>
          <option>Not with them today</option>
          <option>At home</option>
          <option>At work</option>
          <option>In another state</option>
          <option>Not drivable</option>
          <option>Already sold or traded</option>
          <option>Other</option>
        </select>

        {data.vehicleNotHereReason === "Other" && (
          <>
            <div className="label prompt" style={{ marginTop: 12 }}>
              Specify
            </div>
            <input
              className="field"
              value={data.vehicleNotHereOther}
              onChange={(e) => update("vehicleNotHereOther", e.target.value)}
              placeholder="Short answer"
            />
          </>
        )}

        <div className="label prompt" style={{ marginTop: 12 }}>
          Are you able to bring it in so we can assess trade value?
        </div>
        <select
          className="field"
          value={data.tradeAssessPlan}
          onChange={(e) => update("tradeAssessPlan", e.target.value as any)}
        >
          <option value="">Select one</option>
          <option>Can bring it today</option>
          <option>Can bring it this week</option>
          <option>Can bring it later</option>
          <option>Not sure</option>
          <option>No</option>
        </select>

        <div className="label prompt" style={{ marginTop: 12 }}>
          Do you have photos of it?
        </div>
        <select
          className="field"
          value={data.photoAvailability}
          onChange={(e) => update("photoAvailability", e.target.value as any)}
        >
          <option value="">Select one</option>
          <option>Yes</option>
          <option>No</option>
        </select>

        {data.photoAvailability === "No" && (
          <>
            <div className="label prompt" style={{ marginTop: 12 }}>
              Quick condition notes
            </div>
            <textarea
              className="field"
              value={data.conditionNotes}
              onChange={(e) => update("conditionNotes", e.target.value)}
              placeholder="Any dents, scratches, warning lights, tire condition, interior issues?"
              style={{ minHeight: 110 }}
            />
          </>
        )}

        {data.photoAvailability === "Yes" && (
          <div className="hint">
            Ask for photos of front, rear, both sides, dash lights, odometer,
            interior.
          </div>
        )}
      </>
    );
  }

  function renderContent() {
    if (step === "CustomerName") {
      return (
        <>
          <div className="label prompt">Customer name</div>
          <div className="grid2">
            <input
              className="field"
              value={data.customerFirstName}
              onChange={(e) => update("customerFirstName", e.target.value)}
              placeholder="First name"
              autoComplete="given-name"
            />
            <input
              className="field"
              value={data.customerLastName}
              onChange={(e) => update("customerLastName", e.target.value)}
              placeholder="Last name"
              autoComplete="family-name"
            />
          </div>
        </>
      );
    }

    if (step === "CustomerPhone") {
      return (
        <>
          <div className="label prompt">Best phone number</div>
          <input
            className="field"
            inputMode="numeric"
            value={data.customerPhone}
            onChange={(e) =>
              update("customerPhone", formatPhoneUS(e.target.value))
            }
            placeholder="(###) ###-####"
            autoComplete="tel"
          />
        </>
      );
    }

    if (step === "CustomerEmail") {
      return (
        <>
          <div className="label prompt">Email address (optional)</div>
          <input
            className="field"
            type="email"
            name="customerEmail"
            inputMode="email"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            value={data.customerEmail}
            onChange={(e) => update("customerEmail", e.target.value)}
            placeholder="name@email.com"
            autoComplete="email"
          />
        </>
      );
    }

    if (step === "CustomerAddress") {
      const addr = fullAddress(data);
      return (
        <>
          <div className="label prompt">Home address (optional)</div>

          <div className="label prompt" style={{ marginTop: 10 }}>
            Street
          </div>
          <StreetAutocomplete
            value={data.customerStreet}
            onChange={(v) => update("customerStreet", v)}
          />

          <div className="grid2" style={{ marginTop: 10 }}>
            <div>
              <div className="label prompt">City</div>
              <input
                className="field"
                value={data.customerCity}
                onChange={(e) => update("customerCity", e.target.value)}
                placeholder="City"
                autoComplete="address-level2"
              />
            </div>
            <div>
              <div className="label prompt">State</div>
              <select
                className="field"
                value={data.customerState}
                onChange={(e) => update("customerState", e.target.value)}
              >
                <option value="">Select</option>
                {STATE_OPTIONS.map((s) => (
                  <option key={s.abbr} value={s.abbr}>
                    {s.abbr} — {s.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div style={{ marginTop: 10 }}>
            <div className="label prompt">ZIP</div>
            <input
              className="field"
              inputMode="numeric"
              value={data.customerZip}
              onChange={(e) =>
                update("customerZip", onlyDigits(e.target.value).slice(0, 5))
              }
              placeholder="#####"
              autoComplete="postal-code"
            />
          </div>

          {addr && (
            <div className="hint">
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  addr
                )}`}
                target="_blank"
                rel="noreferrer"
              >
                Open in Google Maps
              </a>
            </div>
          )}
        </>
      );
    }

    if (step === "HeardPrimary") {
      return (
        <>
          <div className="label prompt">How did you hear about us?</div>
          <select
            className="field"
            value={data.heardPrimary}
            onChange={(e) => update("heardPrimary", e.target.value as any)}
          >
            <option value="">Select one</option>
            <option>Referral</option>
            <option>Social Media</option>
            <option>Website</option>
            <option>Internet Search</option>
            <option>Mailer</option>
            <option>Service Visit</option>
            <option>Walk In</option>
            <option>Other</option>
          </select>
        </>
      );
    }

    if (step === "HeardDetails") return renderHeardDetails();

    if (step === "CurrentVehicle") {
      return (
        <>
          <div className="label prompt">What are you currently driving?</div>
          <div className="hint">
            Enter the VIN if available, or select Year, Make, Model. Either
            option works.
          </div>

          <div className="grid2" style={{ marginTop: 10 }}>
            <div>
              <div className="label prompt">VIN (optional)</div>
              <input
                className="field"
                value={data.currentVIN}
                onChange={(e) => {
                  const v = normalizeVin(e.target.value);
                  update("currentVIN", v);
                  setVinDecodedMsg("");
                }}
                placeholder="17 characters"
                autoComplete="off"
              />

              <div className="actions" style={{ marginTop: 10 }}>
                <button
                  className="btn btnSecondary"
                  disabled={vinDecoding || data.currentVIN.length !== 17}
                  onClick={decodeVin}
                  type="button"
                >
                  {vinDecoding ? "Decoding" : "Decode VIN"}
                </button>

                <button
                  className="btn btnTertiary"
                  type="button"
                  onClick={() => {
                    update("currentVIN", "");
                    setVinDecodedMsg("");
                  }}
                >
                  Clear VIN
                </button>
              </div>

              {vinDecodedMsg && <div className="success">{vinDecodedMsg}</div>}
              <div className="hint">
                Decode will fill Year, Make, Model. You can still adjust on the
                right.
              </div>
            </div>

            <div>
              <div className="label prompt">Year</div>
              <select
                className="field"
                value={data.currentYear}
                onChange={(e) => update("currentYear", e.target.value)}
              >
                <option value="">Select year</option>
                {YEAR_OPTIONS.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>

              <div className="label prompt" style={{ marginTop: 10 }}>
                Make
              </div>
              <select
                className="field"
                value={data.currentMake}
                onChange={(e) => {
                  update("currentMake", e.target.value);
                  update("currentMakeOther", "");
                  update("currentModel", "");
                  update("currentModelOther", "");
                }}
              >
                <option value="">Select make</option>
                {MAKE_OPTIONS.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>

              {data.currentMake === "Other" && (
                <>
                  <div className="label prompt" style={{ marginTop: 10 }}>
                    Make, other
                  </div>
                  <input
                    className="field"
                    value={data.currentMakeOther}
                    onChange={(e) => update("currentMakeOther", e.target.value)}
                    placeholder="Type make"
                  />
                </>
              )}

              <div className="label prompt" style={{ marginTop: 10 }}>
                Model
              </div>
              <select
                className="field"
                value={data.currentModel}
                onChange={(e) => update("currentModel", e.target.value)}
              >
                <option value="">Select model</option>
                {(currentModels.length ? currentModels : ["Other"]).map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>

              {data.currentModel === "Other" && (
                <>
                  <div className="label prompt" style={{ marginTop: 10 }}>
                    Model, other
                  </div>
                  <input
                    className="field"
                    value={data.currentModelOther}
                    onChange={(e) =>
                      update("currentModelOther", e.target.value)
                    }
                    placeholder="Type model"
                  />
                </>
              )}
            </div>
          </div>
        </>
      );
    }

    if (step === "VehicleHere") {
      return (
        <>
          <div className="label prompt">Is the vehicle here today?</div>
          <select
            className="field"
            value={data.currentVehicleHere}
            onChange={(e) => {
              update("currentVehicleHere", e.target.value as any);
              if (e.target.value === "Yes") {
                update("vehicleNotHereReason", "");
                update("vehicleNotHereOther", "");
                update("tradeAssessPlan", "");
                update("photoAvailability", "");
                update("conditionNotes", "");
              }
            }}
          >
            <option value="">Select one</option>
            <option>Yes</option>
            <option>No</option>
          </select>
        </>
      );
    }

    if (step === "VehicleNotHereDetails") return renderVehicleNotHereDetails();

    if (step === "TradeIntent") {
      return (
        <>
          <div className="label prompt">
            Are you trading a vehicle in today?
          </div>

          <div className="hint">
            If not, we just want the plan for the current vehicle.
          </div>

          <select
            className="field"
            value={data.plansToTrade}
            onChange={(e) => {
              const v = e.target.value as any;
              update("plansToTrade", v);

              // If they say YES, clear "no trade" plan
              if (v === "Yes") {
                update("noTradePlan", "");
                update("noTradePlanOther", "");
                update("noTradePlanNotes", "");
              }

              // ✅ If they say NO, clear all trade/current-vehicle related fields so we can skip cleanly
              if (v === "No") {
                update("currentVIN", "");
                update("currentYear", "");
                update("currentMake", "");
                update("currentMakeOther", "");
                update("currentModel", "");
                update("currentModelOther", "");

                update("currentVehicleHere", "");
                update("vehicleNotHereReason", "");
                update("vehicleNotHereOther", "");
                update("tradeAssessPlan", "");
                update("photoAvailability", "");
                update("conditionNotes", "");

                update("ownedHowLong", "");
                update("likes", []);
                update("likesOther", "");
                update("dislikes", []);
                update("dislikesOther", "");

                update("oweMoney", "");
                update("lienholder", "");
                update("hasTenDayPayoff", "");
                update("payoffAmount", "");
                update("currentPayment", "");
                update("originalLoanAmount", "");
                update("paidOffHasTitle", "");
              }
            }}
          >
            <option value="">Select one</option>
            <option>Yes</option>
            <option>No</option>
            <option>Maybe</option>
          </select>
        </>
      );
    }

    if (step === "NoTradePlan") {
      return (
        <>
          <div className="label prompt">
            What is the plan with the current vehicle?
          </div>
          <select
            className="field"
            value={data.noTradePlan}
            onChange={(e) => {
              const v = e.target.value as any;
              update("noTradePlan", v);
              if (v !== "Other") update("noTradePlanOther", "");
            }}
          >
            <option value="">Select one</option>
            <option>Adding to household</option>
            <option>Belongs to someone else</option>
            <option>Keeping as backup</option>
            <option>Selling private party</option>
            <option>Giving to family or friend</option>
            <option>Already sold</option>
            <option>Other</option>
          </select>

          {data.noTradePlan === "Other" && (
            <>
              <div className="label prompt" style={{ marginTop: 12 }}>
                Specify
              </div>
              <input
                className="field"
                value={data.noTradePlanOther}
                onChange={(e) => update("noTradePlanOther", e.target.value)}
                placeholder="Short answer"
              />
            </>
          )}

          <div className="label prompt" style={{ marginTop: 12 }}>
            Notes
          </div>
          <textarea
            className="field"
            value={data.noTradePlanNotes}
            onChange={(e) => update("noTradePlanNotes", e.target.value)}
            placeholder="Example: adding a car for a new driver, second vehicle for work commute"
            style={{ minHeight: 110 }}
          />
        </>
      );
    }

    if (step === "OwnedHowLong") {
      return (
        <>
          <div className="label prompt">
            How long have you owned the current vehicle?
          </div>
          <select
            className="field"
            value={data.ownedHowLong}
            onChange={(e) => update("ownedHowLong", e.target.value)}
          >
            <option value="">Select one</option>
            <option>Less than 1 year</option>
            <option>1 to 2 years</option>
            <option>2 to 3 years</option>
            <option>3 to 4 years</option>
            <option>5 or more years</option>
          </select>
        </>
      );
    }

    if (step === "Likes") {
      return (
        <>
          <div className="label prompt">
            What was it about that vehicle that you liked the most when you
            bought it?
          </div>
          <div className="hint">Tap everything that applies.</div>

          <div className="checkGrid">
            {LIKE_OPTIONS.map((opt) => {
              const checked = data.likes.includes(opt);
              return (
                <label
                  key={opt}
                  className={`checkItem ${checked ? "checked" : ""}`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() =>
                      update("likes", toggleArray(data.likes, opt))
                    }
                  />
                  <span>{opt}</span>
                </label>
              );
            })}
          </div>

          <div className="label prompt" style={{ marginTop: 12 }}>
            Other likes (optional)
          </div>
          <input
            className="field"
            value={data.likesOther}
            onChange={(e) => update("likesOther", e.target.value)}
            placeholder="Type anything not listed"
          />
        </>
      );
    }

    if (step === "Dislikes") {
      return (
        <>
          <div className="label prompt">
            What is the primary reason you want to trade the vehicle in?
          </div>
          <div className="hint">Tap everything that applies.</div>

          <div className="checkGrid">
            {DISLIKE_OPTIONS.map((opt) => {
              const checked = data.dislikes.includes(opt);
              return (
                <label
                  key={opt}
                  className={`checkItem ${checked ? "checked" : ""}`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() =>
                      update("dislikes", toggleArray(data.dislikes, opt))
                    }
                  />
                  <span>{opt}</span>
                </label>
              );
            })}
          </div>

          <div className="label prompt" style={{ marginTop: 12 }}>
            Other dislikes (optional)
          </div>
          <input
            className="field"
            value={data.dislikesOther}
            onChange={(e) => update("dislikesOther", e.target.value)}
            placeholder="Type anything not listed"
          />
        </>
      );
    }

    if (step === "OweMoney") {
      return (
        <>
          <div className="label prompt">Do you owe money on it?</div>
          <select
            className="field"
            value={data.oweMoney}
            onChange={(e) => {
              update("oweMoney", e.target.value as any);
              update("lienholder", "");
              update("hasTenDayPayoff", "");
              update("payoffAmount", "");
              update("currentPayment", "");
              update("paidOffHasTitle", "");
            }}
          >
            <option value="">Select one</option>
            <option>Yes</option>
            <option>No</option>
          </select>
        </>
      );
    }

    if (step === "Lienholder") {
      return (
        <>
          <div className="label prompt">Who is the lienholder?</div>

          <select
            className="field"
            value={data.lienholder}
            onChange={(e) => {
              const v = e.target.value;
              update("lienholder", v);
              if (v !== "Other") update("lienholderOther", "");
            }}
          >
            <option value="">Select one</option>
            {LIENHOLDER_OPTIONS_SORTED.map((x) => (
              <option key={x} value={x}>
                {x}
              </option>
            ))}
          </select>

          {data.lienholder === "Other" && (
            <>
              <div className="label prompt" style={{ marginTop: 12 }}>
                Type lienholder
              </div>
              <input
                className="field"
                value={data.lienholderOther}
                onChange={(e) => update("lienholderOther", e.target.value)}
                placeholder="Bank, credit union, or lender name"
              />
            </>
          )}
        </>
      );
    }

    if (step === "TenDayPayoff") {
      return (
        <>
          <div className="label prompt">Do you have a 10 day payoff?</div>
          <select
            className="field"
            value={data.hasTenDayPayoff}
            onChange={(e) => {
              const v = e.target.value as any;
              update("hasTenDayPayoff", v);
              if (v !== "Yes") update("payoffAmount", "");
            }}
          >
            <option value="">Select one</option>
            <option>Yes</option>
            <option>No</option>
          </select>
        </>
      );
    }

    if (step === "PayoffAmount") {
      return (
        <>
          <div className="label prompt">Payoff amount (if available)</div>
          <input
            className="field"
            value={data.payoffAmount}
            onChange={(e) => update("payoffAmount", moneyClean(e.target.value))}
            placeholder="Example: 14500"
            inputMode="numeric"
          />
        </>
      );
    }

    if (step === "CurrentPayment") {
      return (
        <>
          <div className="label prompt">Current monthly payment</div>
          <input
            className="field"
            value={data.currentPayment}
            onChange={(e) =>
              update("currentPayment", moneyClean(e.target.value))
            }
            placeholder="Example: 450"
            inputMode="numeric"
          />
        </>
      );
    }
    if (step === "OriginalLoanAmount") {
      return (
        <>
          <div className="label prompt">
            Do you remember how much you originally financed on this vehicle?
          </div>

          <div className="hint">
            Approximate is fine. This helps us understand equity and payoff
            history.
          </div>

          <input
            className="field"
            value={data.originalLoanAmount}
            onChange={(e) =>
              update("originalLoanAmount", moneyClean(e.target.value))
            }
            placeholder="Example: 38,500"
            inputMode="numeric"
          />
        </>
      );
    }
    if (step === "PaidOffTitle") {
      return (
        <>
          <div className="label prompt">
            If it is paid off, do you have the title?
          </div>
          <select
            className="field"
            value={data.paidOffHasTitle}
            onChange={(e) => update("paidOffHasTitle", e.target.value as any)}
          >
            <option value="">Select one</option>
            <option>Yes</option>
            <option>No</option>
          </select>
        </>
      );
    }

    // ✅ UPDATED: If "New", force Chevrolet and skip focus question
    if (step === "ReplacementType") {
      const isNew = data.desiredCondition === "New";
      const isSpecific = data.shoppingFocus === "Specific make and model";
      const isType = data.shoppingFocus === "Type of vehicle";

      return (
        <>
          <div className="label prompt">
            Are you shopping new, pre owned, or open to both?
          </div>

          <select
            className="field"
            value={data.desiredCondition}
            onChange={(e) => {
              const v = e.target.value as any;
              update("desiredCondition", v);

              // ✅ If NEW, we only sell new Chevy, force path
              if (v === "New") {
                update("shoppingFocus", "Specific make and model");
                update("replacementType", "");
                update("desiredMake", "Chevrolet");
                update("desiredMakeOther", "");
                update("desiredModel", "");
                update("desiredModelOther", "");
                return;
              }

              // ✅ If NOT new, allow normal choice flow
              // Clear make/model/type selections when switching condition
              update("replacementType", "");
              update("desiredMake", "");
              update("desiredMakeOther", "");
              update("desiredModel", "");
              update("desiredModelOther", "");
              update("shoppingFocus", "");
            }}
          >
            <option value="">Select one</option>
            <option>New</option>
            <option>Pre-owned</option>
            <option>Open to both</option>
          </select>

          {/* ✅ Only show focus question when NOT "New" */}
          {!isNew && (
            <>
              <div className="label prompt" style={{ marginTop: 12 }}>
                Are you looking for a specific make and model, or just a type of
                vehicle?
              </div>

              <select
                className="field"
                value={data.shoppingFocus}
                onChange={(e) => {
                  const v = e.target.value as ShoppingFocus;
                  update("shoppingFocus", v);

                  if (v === "Specific make and model") {
                    update("replacementType", "");
                  }

                  if (v === "Type of vehicle") {
                    update("desiredMake", "");
                    update("desiredMakeOther", "");
                    update("desiredModel", "");
                    update("desiredModelOther", "");
                  }
                }}
              >
                <option value="">Select one</option>
                <option>Specific make and model</option>
                <option>Type of vehicle</option>
              </select>
            </>
          )}

          {/* ✅ Type of vehicle path (only when NOT new) */}
          {!isNew && isType && (
            <>
              <div className="label prompt" style={{ marginTop: 12 }}>
                What type of vehicle are you looking for?
              </div>

              <select
                className="field"
                value={data.replacementType}
                onChange={(e) =>
                  update("replacementType", e.target.value as any)
                }
              >
                <option value="">Select one</option>
                <option>Sedan</option>
                <option>Small SUV</option>
                <option>Midsize SUV</option>
                <option>Large SUV</option>
                <option>3 Row SUV</option>
                <option>Truck</option>
                <option>Not Sure</option>
              </select>
            </>
          )}

          {/* ✅ Specific make/model path (always for New, optional for others) */}
          {(isNew || isSpecific) && (
            <>
              <div className="label prompt" style={{ marginTop: 12 }}>
                Make
              </div>

              <select
                className="field"
                value={data.desiredMake}
                onChange={(e) => {
                  const nextMake = e.target.value;

                  // ✅ If new, lock make to Chevrolet
                  if (isNew) return;

                  update("desiredMake", nextMake);
                  update("desiredMakeOther", "");
                  update("desiredModel", "");
                  update("desiredModelOther", "");
                }}
                disabled={isNew}
              >
                <option value="">{isNew ? "Chevrolet" : "Select make"}</option>

                {/* ✅ If new, ONLY show Chevrolet */}
                {isNew ? (
                  <option value="Chevrolet">Chevrolet</option>
                ) : (
                  MAKE_OPTIONS.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))
                )}
              </select>

              {/* ✅ Only allow make other when NOT new */}
              {!isNew && data.desiredMake === "Other" && (
                <>
                  <div className="label prompt" style={{ marginTop: 10 }}>
                    Make, other
                  </div>
                  <input
                    className="field"
                    value={data.desiredMakeOther}
                    onChange={(e) => update("desiredMakeOther", e.target.value)}
                    placeholder="Type make"
                  />
                </>
              )}

              <div className="label prompt" style={{ marginTop: 10 }}>
                Model
              </div>

              <select
                className="field"
                value={data.desiredModel}
                onChange={(e) => update("desiredModel", e.target.value)}
              >
                <option value="">Select model</option>
                {(desiredModels.length ? desiredModels : ["Other"]).map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>

              {data.desiredModel === "Other" && (
                <>
                  <div className="label prompt" style={{ marginTop: 10 }}>
                    Model, other
                  </div>
                  <input
                    className="field"
                    value={data.desiredModelOther}
                    onChange={(e) =>
                      update("desiredModelOther", e.target.value)
                    }
                    placeholder="Type model"
                  />
                </>
              )}
            </>
          )}
        </>
      );
    }

    if (step === "MonthlyBudget") {
      return (
        <>
          <div className="label prompt">
            Monthly budget goal for the next vehicle
          </div>

          <input
            className="field"
            value={data.payingCash ? "Paying cash" : data.desiredMonthlyBudget}
            onChange={(e) =>
              update("desiredMonthlyBudget", moneyClean(e.target.value))
            }
            placeholder="Example: 650"
            inputMode="numeric"
            disabled={data.payingCash}
          />

          <div style={{ marginTop: 12 }}>
            <label
              style={{
                display: "flex",
                gap: 10,
                alignItems: "center",
                fontWeight: 800,
              }}
            >
              <input
                type="checkbox"
                checked={data.payingCash}
                onChange={(e) => {
                  const checked = e.target.checked;
                  update("payingCash", checked);

                  if (checked) {
                    update("desiredMonthlyBudget", "0");
                  }
                }}
              />
              Paying cash / bringing my own funds
            </label>
          </div>
        </>
      );
    }

    if (step === "MustHaves") {
      return (
        <>
          <div className="label equipMainTitle">Must have equipment</div>

          <div className="hint">
            Tap everything they must have. Use “Other” for anything not listed.
          </div>

          {EQUIPMENT_GROUPS.map((group) => {
            const isKey = group.tone === "key";

            return (
              <div
                key={group.title}
                className={isKey ? "equipVIP" : ""}
                style={{ marginTop: 16 }}
              >
                <div className={`equipGroupTitle equipTone-${group.tone}`}>
                  {group.title}
                </div>

                <div className="checkGrid">
                  {group.options.map((opt) => {
                    const checked = data.mustHaveEquipment.includes(opt);
                    return (
                      <label
                        key={opt}
                        className={`checkItem ${checked ? "checked" : ""}`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() =>
                            update(
                              "mustHaveEquipment",
                              toggleArray(data.mustHaveEquipment, opt)
                            )
                          }
                        />
                        <span>{opt}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            );
          })}

          <div className="label prompt" style={{ marginTop: 12 }}>
            Other must have notes
          </div>
          <input
            className="field"
            value={data.mustHaveOther}
            onChange={(e) => update("mustHaveOther", e.target.value)}
            placeholder="Example: specific package, color, trim, wheels"
          />
        </>
      );
    }

    if (step === "NiceToHaves") {
      return (
        <>
          <div className="label equipMainTitle">Would like equipment</div>
          <div className="hint">
            Tap anything that would be a bonus. These are preferences, not deal
            breakers.
          </div>

          {EQUIPMENT_GROUPS.map((group) => (
            <div key={group.title} style={{ marginTop: 14 }}>
              <div className={`equipGroupTitle equipTone-${group.tone}`}>
                {group.title}
              </div>

              <div className="checkGrid">
                {group.options.map((opt) => {
                  const checked = data.wouldLikeEquipment.includes(opt);
                  return (
                    <label
                      key={opt}
                      className={`checkItem ${checked ? "checked" : ""}`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() =>
                          update(
                            "wouldLikeEquipment",
                            toggleArray(data.wouldLikeEquipment, opt)
                          )
                        }
                      />
                      <span>{opt}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          ))}

          <div className="label" style={{ marginTop: 12 }}>
            Other would like notes
          </div>
          <input
            className="field"
            value={data.wouldLikeOther}
            onChange={(e) => update("wouldLikeOther", e.target.value)}
            placeholder="Example: upgraded audio, sunroof, specific interior"
          />
        </>
      );
    }

    if (step === "FullCoverage") {
      return (
        <>
          <div className="label prompt">
            Do you have full coverage insurance?
          </div>
          <select
            className="field"
            value={data.hasFullCoverage}
            onChange={(e) => {
              update("hasFullCoverage", e.target.value as any);
              if (e.target.value !== "Yes") {
                update("insuranceCarrier", "");
                update("insuranceCarrierOther", "");
              }
            }}
          >
            <option value="">Select one</option>
            <option>Yes</option>
            <option>No</option>
          </select>
        </>
      );
    }

    if (step === "InsuranceCarrier") {
      return (
        <>
          <div className="label prompt">Insurance carrier</div>

          <select
            className="field"
            value={data.insuranceCarrier}
            onChange={(e) => {
              const v = e.target.value;
              update("insuranceCarrier", v);
              if (v !== "Other") update("insuranceCarrierOther", "");
            }}
          >
            <option value="">Select one</option>
            {INSURANCE_CARRIERS_SORTED.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          {data.insuranceCarrier === "Other" && (
            <>
              <div className="label prompt" style={{ marginTop: 12 }}>
                Type insurance carrier
              </div>
              <input
                className="field"
                value={data.insuranceCarrierOther}
                onChange={(e) =>
                  update("insuranceCarrierOther", e.target.value)
                }
                placeholder="Type carrier name"
                autoComplete="off"
                inputMode="text"
              />
            </>
          )}
        </>
      );
    }

    // ✅ UPDATED wording
    if (step === "CashDown") {
      return (
        <>
          <div className="label prompt">
            How much money would you like to put down today?
          </div>
          <select
            className="field"
            value={data.cashDownPreset}
            onChange={(e) => {
              update("cashDownPreset", e.target.value as any);
              update("cashDownOtherAmount", "");
            }}
          >
            <option value="">Select one</option>
            <option value="500">500</option>
            <option value="1000">1000</option>
            <option value="1500">1500</option>
            <option value="2000">2000</option>
            <option value="2500">2500</option>
            <option value="3000">3000</option>
            <option value="3500">3500</option>
            <option value="4000">4000</option>
            <option value="4500">4500</option>
            <option value="5000">5000</option>
            <option value="0">0</option>
            <option value="Other">Other</option>
          </select>
        </>
      );
    }

    if (step === "CashDownOther") {
      return (
        <>
          <div className="label prompt">Cash down amount</div>
          <input
            className="field"
            value={data.cashDownOtherAmount}
            onChange={(e) =>
              update("cashDownOtherAmount", onlyDigits(e.target.value))
            }
            placeholder="Type amount, numbers only"
            inputMode="numeric"
          />
        </>
      );
    }

    // ✅ UPDATED wording + bold statement
    if (step === "MaxCashIfRequired") {
      return (
        <>
          <div className="label prompt">
            If the bank requires more cash down for an approval or better
            interest rate how much more could you put down?
          </div>
          <div className="label prompt" style={{ marginTop: 8 }}>
            Not a commitment. This just helps our finance team understand what
            the maximum you could come up with if we can get you a better deal.
          </div>
          <input
            className="field"
            value={data.maxCashIfRequired}
            onChange={(e) =>
              update("maxCashIfRequired", moneyClean(e.target.value))
            }
            placeholder="Example: 1500"
            inputMode="numeric"
          />
        </>
      );
    }

    if (step === "ReadyToMove") {
      return (
        <>
          <div className="label prompt">
            If we find the right vehicle and the numbers fit your budget, are
            you prepared to move forward today?
          </div>
          <select
            className="field"
            value={data.readyToMoveForwardToday}
            onChange={(e) =>
              update("readyToMoveForwardToday", e.target.value as any)
            }
          >
            <option value="">Select one</option>
            <option>Yes</option>
            <option>No</option>
            <option>Maybe</option>
          </select>
        </>
      );
    }

    if (step === "Review") {
      return (
        <>
          <div className="label prompt">Review, print, submit</div>
          <div className="hint">
            Print is the manager copy. Submit sends to leadership, saves to the
            master sheet.
          </div>

          <div className="actions" style={{ marginTop: 10 }}>
            <button
              className="btn btnSecondary"
              onClick={printSheet}
              type="button"
            >
              Print Guest Sheet
            </button>
            <button
              className="btn btnPrimary"
              disabled={submitting}
              onClick={submit}
              type="button"
            >
              {submitting ? "Submitting" : "Submit Guest Sheet"}
            </button>
          </div>

          <div className="reviewBox" style={{ marginTop: 12 }}>
            <pre style={{ margin: 0 }}>{JSON.stringify(data, null, 2)}</pre>
          </div>

          {submitted && <div className="success">Submitted ✅</div>}
        </>
      );
    }

    return null;
  }

  return (
    <div className="container">
      <div className="shell">
        {header}
        <div className="hr" />
        {renderContent()}
        {error && <div className="error">{error}</div>}

        {!submitted && step !== "Review" && (
          <div className="actions">
            <button
              className="btn btnSecondary"
              onClick={goBack}
              disabled={idx <= 0}
              type="button"
            >
              Back
            </button>
            <button
              className="btn btnPrimary"
              onClick={nextClicked}
              type="button"
            >
              Next
            </button>
          </div>
        )}
      </div>

      <div className="hint" style={{ marginTop: 12 }}>
        Draft saves on this device. Reset clears the customer.
      </div>
    </div>
  );
}

/**
 * =========================
 * APP ROOT
 * =========================
 */
export default function App() {
  const [profile, setProfile] = useState<ConsultantProfile | null>(null);

  useEffect(() => {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return;
    try {
      setProfile(JSON.parse(raw));
    } catch {
      // ignore
    }
  }, []);

  async function handleLogin(p: ConsultantProfile) {
    setProfile(p);
    localStorage.setItem(SESSION_KEY, JSON.stringify(p));
  }

  function logout() {
    setProfile(null);
    localStorage.removeItem(SESSION_KEY);
  }
  async function testSupabaseWrite() {
    try {
      await insertGuestSheet({
        consultant_name: "Sands Test",
        manager_name: "Manager Test",
        guest_name: "Test Guest",
        phone: "555-555-5555",
        email: "test@example.com",
        vehicle_interest: "Test Vehicle",
        trade_yes: false,
        finance_intent: "Finance",
        notes: "Test submission",
        is_complete: true,
      });

      alert("✅ Test sent to Supabase");
    } catch (e: any) {
      console.error(e);
      alert(`❌ Supabase failed: ${e?.message ?? "Unknown error"}`);
    }
  }

  return profile ? (
    <GuestSheetWizard profile={profile} onLogout={logout} />
  ) : (
    <Login onLogin={handleLogin} />
  );
}
