import type { SiteConfig } from "#shared/seo";

// Project #25 · Everyday, Student & Urdu · local: http://localhost:4194
// Set ready: true on a tool once it is built; only ready tools go in the menu and sitemap.
export const site: SiteConfig = {
  name: "Travel and Umrah",
  tagline: "Free Travel and Umrah tools that run in your browser",
  description: "Travel and Umrah for travellers from Pakistan, Hajj and Umrah pilgrims: Hajj/Umrah cost estimator, Umrah packing checklist, Visa requirement checker (Pakistani passport), Travel document checklist, Airline baggage allowance lookup, Flight time and timezone calculator, Trip budget planner, Packing list generator, Umrah itinerary planner, Pakistan Railways fare estimator, Motorway toll and distance calculator, UAE overstay fine calculator, Hotel night split calculator, SIM/data plan comparison, Northern areas trip planner, Schengen 90/180 calculator, Travel insurance days calculator, Currency cash per day planner. Free tools that run in your browser — your files never leave your device.",
  url: "https://toolvanta-tripkit.netlify.app",
  theme: { accent: "#7beae5" },
  tools: [
    { slug: "", name: "Hajj/Umrah cost estimator", description: "Hajj/Umrah cost estimator — Package and personal costs. Free, private and works in your browser; nothing is uploaded." },
    { slug: "umrah-packing-checklist", name: "Umrah packing checklist", description: "Umrah packing checklist — Printable. Free, private and works in your browser; nothing is uploaded." },
    { slug: "visa-requirement-checker-pakistani-passport", name: "Visa requirement checker (Pakistani passport)", description: "Visa requirement checker (Pakistani passport) — By destination. Free, private and works in your browser; nothing is uploaded." },
    { slug: "travel-document-checklist", name: "Travel document checklist", description: "Travel document checklist — Per country. Free, private and works in your browser; nothing is uploaded." },
    { slug: "airline-baggage-allowance-lookup", name: "Airline baggage allowance lookup", description: "Airline baggage allowance lookup — By airline and route. Free, private and works in your browser; nothing is uploaded." },
    { slug: "flight-time-and-timezone-calculator", name: "Flight time and timezone calculator", description: "Flight time and timezone calculator — Arrival local time. Free, private and works in your browser; nothing is uploaded." },
    { slug: "trip-budget-planner", name: "Trip budget planner", description: "Trip budget planner — Daily budget. Free, private and works in your browser; nothing is uploaded." },
    { slug: "packing-list-generator", name: "Packing list generator", description: "Packing list generator — By trip type. Free, private and works in your browser; nothing is uploaded." },
    { slug: "umrah-itinerary-planner", name: "Umrah itinerary planner", description: "Umrah itinerary planner — Day-by-day. Free, private and works in your browser; nothing is uploaded." },
    { slug: "pakistan-railways-fare-estimator", name: "Pakistan Railways fare estimator", description: "Pakistan Railways fare estimator — Class and route. Free, private and works in your browser; nothing is uploaded." },
    { slug: "motorway-toll-and-distance-calculator", name: "Motorway toll and distance calculator", description: "Motorway toll and distance calculator — Pakistan motorways. Free, private and works in your browser; nothing is uploaded." },
    { slug: "uae-overstay-fine-calculator", name: "UAE overstay fine calculator", description: "UAE overstay fine calculator — Fines by days. Free, private and works in your browser; nothing is uploaded." },
    { slug: "hotel-night-split-calculator", name: "Hotel night split calculator", description: "Hotel night split calculator — Share costs. Free, private and works in your browser; nothing is uploaded." },
    { slug: "sim-data-plan-comparison", name: "SIM/data plan comparison", description: "SIM/data plan comparison — Local operators. Free, private and works in your browser; nothing is uploaded." },
    { slug: "northern-areas-trip-planner", name: "Northern areas trip planner", description: "Northern areas trip planner — Routes and stops. Free, private and works in your browser; nothing is uploaded." },
    { slug: "schengen-90-180-calculator", name: "Schengen 90/180 calculator", description: "Schengen 90/180 calculator — Days remaining. Free, private and works in your browser; nothing is uploaded." },
    { slug: "travel-insurance-days-calculator", name: "Travel insurance days calculator", description: "Travel insurance days calculator — Coverage dates. Free, private and works in your browser; nothing is uploaded." },
    { slug: "currency-cash-per-day-planner", name: "Currency cash per day planner", description: "Currency cash per day planner — Daily spending money. Free, private and works in your browser; nothing is uploaded." },
  ],
};
