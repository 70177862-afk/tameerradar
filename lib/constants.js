// Shared lists used by the search bar, category tiles, filters and listing forms.
// The visible names (English / Urdu) live in lib/i18n; here we keep only the keys.

// type: which kind of listing the category belongs to
export const CATEGORIES = [
  { key: "excavator", type: "equipment" },
  { key: "bulldozer", type: "equipment" },
  { key: "loader", type: "equipment" },
  { key: "crane", type: "equipment" },
  { key: "roller", type: "equipment" },
  { key: "mixerDumper", type: "equipment" },
  { key: "cement", type: "material" },
  { key: "steel", type: "material" },
  { key: "bricks", type: "material" },
  { key: "sandCrush", type: "material" },
  { key: "tilesPaint", type: "material" },
  { key: "contractors", type: "contractor" },
];

// The ten cities that have demo data (more can be added later)
export const CITIES = [
  { name: "Lahore", province: "Punjab" },
  { name: "Karachi", province: "Sindh" },
  { name: "Islamabad", province: "Islamabad Capital Territory" },
  { name: "Rawalpindi", province: "Punjab" },
  { name: "Faisalabad", province: "Punjab" },
  { name: "Multan", province: "Punjab" },
  { name: "Peshawar", province: "Khyber Pakhtunkhwa" },
  { name: "Quetta", province: "Balochistan" },
  { name: "Hyderabad", province: "Sindh" },
  { name: "Sialkot", province: "Punjab" },
];
