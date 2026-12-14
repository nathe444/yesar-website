export const psNav = [
  { href: "#about", label: "About" },
  { href: "#pretension", label: "Pretension" },
  { href: "#posttension", label: "Posttension" },
  { href: "#use-cases", label: "Use cases" },
  { href: "#case-study", label: "Case Study" },
] as const;

export const psStats = [
  { value: "35+", label: "YEARS IN PRESTRESSING" },
  { value: "100+", label: "STRUCTURES COMPLETED" },
  { value: "5+", label: "TONS OF STRAND INSTALLED" },
  { value: "6+", label: "CERTIFIED TECHNICIANS" },
] as const;

export const psMethodBullets = [
  "Best suited for precast beams, planks, and railway sleepers",
  "Produced in controlled factory conditions for consistent quality",
  "Faster turnaround for high-volume, repeatable elements",
] as const;

export const psUseCases = [
  { label: "Bridges & Overpasses", image: "/pre-stressing/eab6cd9a664d1e6c.png", variant: "uc1" as const },
  { label: "High-Rise Floor Slabs", image: "/pre-stressing/cc3a43f31c22fc26.png", variant: "uc2" as const },
  { label: "Bridges & Overpasses", image: "/pre-stressing/03d2f8c9647fecc7.png", variant: "uc3" as const },
  { label: "Precast Beams & Girders", image: "/pre-stressing/fc56e8f18cb03f18.png", variant: "uc4" as const },
  { label: "Stadiums & Arenas", image: "/pre-stressing/ba5e0125d256375a.png", variant: "uc5" as const },
  { label: "Industrial Floor Slabs", image: "/pre-stressing/29ff94120efc5508.png", variant: "uc6" as const },
  { label: "Railway Sleepers", image: "/pre-stressing/666fcc573edc16b9.png", variant: "uc7" as const },
  { label: "Bridges & Overpasses", image: "/pre-stressing/ace083c0666e4c43.png", variant: "uc8" as const },
] as const;

export const psCaseMetrics = [
  { label: "SPAN ACHIEVED", value: "93 m" },
  { label: "MATERIAL SAVED", value: "85%" },
  { label: "COMPLETION TIME", value: "11 Months" },
] as const;

export const psFooter = {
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

export const psSocial = [
  { src: "/pre-stressing/fe6b0ee9e87b1f84.svg", label: "Facebook", boxed: false },
  { src: "/pre-stressing/96aafcf545b5a577.svg", label: "LinkedIn", boxed: true },
  { src: "/pre-stressing/980aeef0435341d8.svg", label: "Instagram", boxed: false },
  { src: "/pre-stressing/76f2390ab462b265.svg", label: "YouTube", boxed: true },
] as const;
