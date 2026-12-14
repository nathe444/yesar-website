export const mepNav = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Import" },
  { href: "#projects", label: "Export" },
  { href: "#projects", label: "Markets" },
  { href: "#about", label: "Partners" },
  { href: "#contact", label: "Contact" },
] as const;

export const mepStats = [
  { value: "35+", label: "YEARS IN MEP" },
  { value: "100+", label: "SYSTEMS INSTALLED" },
  { value: "5+", label: "CERTIFIED ENGINEERS" },
  { value: "6+", label: "ACTIVE JOB SITES" },
] as const;

export const mepServices = [
  {
    index: "01",
    title: "Mechanical / HVAC",
    body: "Heating, ventilation, and air conditioning systems designed for comfort and efficiency.",
  },
  {
    index: "02",
    title: "Electrical Systems",
    body: "Power distribution, lighting, and low-voltage systems installed to code.",
  },
  {
    index: "03",
    title: "Plumbing & Drainage",
    body: "Heating, ventilation, and air conditioning systems designed for comfort and efficiency.",
  },
  {
    index: "04",
    title: "Fire Protection",
    body: "Water supply, drainage, and fire-suppression plumbing for any building type.",
  },
  {
    index: "05",
    title: "Building Automation",
    body: "Heating, ventilation, and air conditioning systems designed for comfort and efficiency.",
  },
  {
    index: "06",
    title: "Maintenance & Support",
    body: "Power distribution, lighting, and low-voltage systems installed to code.",
  },
] as const;

export const mepProjectFilters = [
  "ALL PROJECTS",
  "MECHANICAL",
  "ELECTRICAL",
  "PLUMBING",
] as const;

export type MepProjectFilter = (typeof mepProjectFilters)[number];

export const mepProjects = [
  {
    category: "MECHANICAL" as const,
    title: "Highland Residences — HVAC Fit-Out",
    image: "/mep/a18278ec99e9fc01.png",
    variant: "mech" as const,
  },
  {
    category: "ELECTRICAL" as const,
    title: "Yesar Business Tower — Full Electrical",
    image: "/mep/6504b15132f30991.png",
    variant: "elec" as const,
  },
  {
    category: "PLUMBING" as const,
    title: "Northside Complex — Plumbing & Fire",
    image: "/mep/9337544bae41dde8.png",
    variant: "plumb" as const,
  },
] as const;

export const mepContactDetails = [
  "[Office Address, City, Country]",
  "[Phone Number]",
  "[mep@yesargroup.com]",
] as const;

export const mepFooter = {
  businesses: ["Construction", "Energy", "Manufacturing", "Agriculture", "Logistics"],
  company: ["About Us", "Leadership", "Careers", "News", "Sustainability"],
  touch: [
    "Contact Us",
    "Regions / Offices",
    "Customer Support",
    "09342342342 / Ethiopia, Addis Ababa",
  ],
  legal: ["Terms", "Privacy Policy", "Cookies"],
} as const;

export const mepSocial = [
  { src: "/mep/fe6b0ee9e87b1f84.svg", label: "Facebook", boxed: false },
  { src: "/mep/96aafcf545b5a577.svg", label: "LinkedIn", boxed: true },
  { src: "/mep/980aeef0435341d8.svg", label: "Instagram", boxed: false },
  { src: "/mep/76f2390ab462b265.svg", label: "YouTube", boxed: true },
] as const;
