import type { HeroSlideData } from "./HeroV2";

const L = (label: string) => ({ label, href: "#" });

export const SAMPLES: Record<string, { label: string; brand: string; word: string; slides: HeroSlideData[] }> = {
  construction: {
    label: "Construction",
    brand: "Northgate Restoration",
    word: "RESTORE · REBUILD · PROTECT",
    slides: [
      { eyebrow: "Building restoration · Greater Toronto", title: "We restore the buildings *people live in.*", body: "Garages, balconies, facades and roofs on occupied buildings, delivered on budget and on schedule.", primary: L("Request a site visit"), secondary: L("See projects") },
      { eyebrow: "Building envelope", title: "High-rise work, *done floor by floor.*", body: "Exterior walls, sealants and windows restored while residents stay home.", primary: L("Envelope services"), secondary: L("Get a quote"), src: "/images/kgr-hero-tower.webp", alt: "Swing stages on a residential tower" },
      { eyebrow: "Balconies & concrete", title: "Concrete that *holds up.*", body: "Balcony rehabilitation and railing replacement planned around residents.", primary: L("Concrete services"), src: "/images/kgr-hero-balconies.webp", alt: "Apartment balconies under restoration" },
      { eyebrow: "Property managers & boards", title: "One team, *start to finish.*", body: "Clear updates for boards and engineers, from tender to close-out.", primary: L("Talk to our team"), src: "/images/kgr-hero-finished.webp", alt: "Finished residential tower" },
    ],
  },
  salon: {
    label: "Salon",
    brand: "Maison Hair",
    word: "CUT · COLOUR · CARE",
    slides: [
      { eyebrow: "Hair studio · Richmond", title: "Hair that feels *like you.*", body: "Precision cuts and soft colour from stylists who listen first.", primary: L("Book online"), secondary: L("See services") },
      { eyebrow: "The studio", title: "A calm room, *a slower pace.*", body: "Private stations, good coffee and nobody rushing you out.", primary: L("Visit us"), src: "/images/lume-front-desk.webp", alt: "Salon front desk" },
      { eyebrow: "Consultation", title: "We plan it *with you.*", body: "Every visit starts at the mirror with what you want to change.", primary: L("Book a consult"), src: "/images/lume-mirror.webp", alt: "Stylist consultation at the mirror" },
      { eyebrow: "Our team", title: "Stylists you'll *come back to.*", body: "Senior stylists trained in Tokyo and Vancouver.", primary: L("Meet the team"), src: "/images/lume-team.webp", alt: "Salon team" },
    ],
  },
  trades: {
    label: "Trades",
    brand: "Clearline Services",
    word: "TESTED · TAGGED · DONE",
    slides: [
      { eyebrow: "Annual testing · Metro Vancouver", title: "Your yearly test, *handled.*", body: "Certified techs come to you, test every device and file the report.", primary: L("Book online"), secondary: L("Check due date") },
      { eyebrow: "On site", title: "Tested, tagged *and photographed.*", body: "Most visits take under an hour.", primary: L("Book a test"), src: "/images/yourcompany-home-01.webp", alt: "Technician testing an assembly" },
      { eyebrow: "Property managers", title: "Every building, *one screen.*", body: "Due dates, results and reports for all your properties.", primary: L("See the portal"), src: "/images/yourcompany-home-02.webp", alt: "Technician in a parkade" },
      { eyebrow: "Restaurants", title: "Done before *you open.*", body: "Early and after-hours visits so service never stops.", primary: L("Get a quote"), src: "/images/yourcompany-home-03.webp", alt: "Technician outside a restaurant" },
    ],
  },
};
