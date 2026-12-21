import {
  BriefcaseBusiness,
  Building2,
  FileCheck2,
  Handshake,
  Landmark,
  Network,
  Waypoints,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  detail: string;
  icon: LucideIcon;
  deliverables: string[];
  clients: string;
};

export const services: Service[] = [
  {
    slug: "wholesale-trade",
    title: "Wholesale on a Fee or Contract Basis",
    category: "Commercial & trading",
    summary:
      "Practical support for trade mandates, commercial introductions and contract-based wholesale opportunities.",
    detail:
      "We help businesses shape a clear trading mandate, identify suitable counterparties and coordinate the commercial steps that move a wholesale opportunity forward.",
    icon: Waypoints,
    deliverables: [
      "Trade mandate and opportunity scoping",
      "Counterparty introductions and coordination",
      "Commercial terms and transaction support",
      "Cross-border trade facilitation",
    ],
    clients: "Importers, exporters, manufacturers and distributors exploring new markets.",
  },
  {
    slug: "investment-management",
    title: "Investment in Commercial Enterprises & Management",
    category: "Investment advisory",
    summary:
      "Guidance for investors and businesses assessing commercial opportunities and management priorities.",
    detail:
      "From early opportunity assessment to management planning, GATAG helps clients make informed decisions around commercial enterprise investment and sustainable growth.",
    icon: Building2,
    deliverables: [
      "Opportunity and market assessment",
      "Investment structuring considerations",
      "Commercial due-diligence coordination",
      "Management and growth planning",
    ],
    clients: "Investors, family offices, growth businesses and project sponsors.",
  },
  {
    slug: "project-management",
    title: "Project Management Services",
    category: "Project delivery",
    summary:
      "Clear coordination, accountable workstreams and considered oversight for complex initiatives.",
    detail:
      "We bring structure to multi-stakeholder projects, helping clients coordinate people, timelines and decisions from initial brief through delivery.",
    icon: BriefcaseBusiness,
    deliverables: [
      "Project scoping and work-plan development",
      "Stakeholder and workstream coordination",
      "Milestone tracking and progress reporting",
      "Risk, issue and decision management",
    ],
    clients: "Public and private organisations delivering cross-border or multi-party projects.",
  },
  {
    slug: "project-management-consultancy",
    title: "Project Management Consultancy",
    category: "Strategic consultancy",
    summary:
      "Independent advice to improve project governance, delivery confidence and investment readiness.",
    detail:
      "Our consultancy work helps organisations define the right delivery model, strengthen governance and make complex programmes easier to oversee.",
    icon: FileCheck2,
    deliverables: [
      "Delivery model and governance reviews",
      "Project readiness and planning support",
      "Programme controls and reporting frameworks",
      "Independent strategic recommendations",
    ],
    clients: "Leadership teams, institutions and sponsors planning significant programmes.",
  },
  {
    slug: "business-administration",
    title: "Businessmen Administrative Services",
    category: "Business administration",
    summary:
      "Professional administrative coordination that helps business leaders stay focused on decisions.",
    detail:
      "GATAG provides business administration support for executives and visiting business leaders managing the practical details of commercial activity.",
    icon: Landmark,
    deliverables: [
      "Business correspondence and documentation",
      "Meeting and itinerary coordination",
      "Administrative liaison and follow-through",
      "Business visit and engagement support",
    ],
    clients: "Executives, entrepreneurs and delegations conducting business in the region.",
  },
  {
    slug: "business-support",
    title: "Other Business Support Service Activities",
    category: "Business support",
    summary:
      "Flexible, well-judged support for the essential work surrounding international business.",
    detail:
      "Every market entry is different. We provide tailored business support that complements trade, investment and project advisory engagements.",
    icon: Network,
    deliverables: [
      "Business landscape and partner mapping",
      "Market-entry coordination",
      "Stakeholder engagement planning",
      "Tailored operational and advisory support",
    ],
    clients: "Organisations seeking a trusted local partner for new commercial relationships.",
  },
  {
    slug: "diplomatic-trade-facilitation",
    title: "Diplomatic Relations & Cross-Border Trade Facilitation",
    category: "Diplomacy & trade",
    summary:
      "Thoughtful engagement across borders, institutions and business communities.",
    detail:
      "We help businesses and institutions navigate stakeholder relationships and build constructive connections across African and Middle Eastern markets.",
    icon: Handshake,
    deliverables: [
      "Institutional and stakeholder engagement",
      "Trade delegation and meeting coordination",
      "Cross-border relationship development",
      "Market and partnership facilitation",
    ],
    clients: "Trade bodies, public institutions, investors and businesses building regional ties.",
  },
];
