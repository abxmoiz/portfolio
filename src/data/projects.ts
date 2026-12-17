export type ProjectCategory = "Full-Stack & GIS" | "IoT & Embedded" | "Testing & QA";

export interface ArchitectureNode {
  id: string;
  label: string;
  role: string;
  layer: "client" | "orchestration" | "model" | "data";
}

export interface JourneyStep {
  phase: string;
  title: string;
  summary: string;
  tradeoff: string;
}

export interface CodeSnippet {
  filename: string;
  language: string;
  description: string;
  code: string;
}

export interface ProjectCaseStudy {
  slug: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  featured?: boolean;
  tagline: string;
  status: "Live" | "Active" | "Completed";
  year: string;
  repoUrl?: string;
  liveUrl?: string;
  tags: string[];
  accent: "blue" | "pink";
  metrics: { label: string; value: string }[];
  overview: string;
  features: string[];
  architectureSummary: string;
  architectureNodes: ArchitectureNode[];
  journey: JourneyStep[];
  snippets: CodeSnippet[];
}

export const FEATURED_PROJECTS: ProjectCaseStudy[] = [
  {
    slug: "geospatial-analytics-platform",
    title: "Geospatial Analytics Platform",
    subtitle: "Premergency · Maps, GIS & Reachability",
    category: "Full-Stack & GIS",
    featured: true,
    tagline:
      "Interactive map tooling for a multi-tenant SaaS used by public emergency services: locations, reachability areas and population coverage on PostGIS.",
    status: "Live",
    year: "2025-26",
    tags: ["React", "Mapbox GL", "deck.gl", "PostGIS"],
    accent: "blue",
    metrics: [
      { label: "Coordinates", value: "10k+ Processed" },
      { label: "Spatial Layer", value: "PostGIS + MVT" },
      { label: "Rendering", value: "Mapbox GL + deck.gl" },
    ],
    overview:
      "Production geospatial features for Premergency, a multi-tenant SaaS platform where emergency services analyse operational data on dashboards and maps. I built the React map experience and the PostGIS-backed APIs behind it. The source is proprietary, so this page describes the engineering rather than linking code.",
    features: [
      "Add, edit and delete locations on the map with address search and validity dates; real and simulated locations.",
      "Reachability areas (isochrones) with per-location colours, show/hide and a merged view.",
      "Population layer and population-coverage calculation, accelerated with a materialized view.",
      "Building and asset layers linked to tables (fly-to, tooltips) plus coverage circles.",
      "New vector-tile endpoints served directly from PostGIS.",
    ],
    architectureSummary:
      "A React client renders Mapbox GL and deck.gl layers; Spring Boot REST and vector-tile endpoints query PostGIS, with one database schema per customer.",
    architectureNodes: [
      { id: "ui", label: "React + TypeScript", role: "Map UI, layers, tables and filters", layer: "client" },
      { id: "map", label: "Mapbox GL + deck.gl", role: "Vector tiles and high-volume point rendering", layer: "client" },
      { id: "api", label: "Spring Boot REST", role: "Location, coverage and tile endpoints", layer: "orchestration" },
      { id: "db", label: "PostgreSQL + PostGIS", role: "Spatial queries, materialized views, per-tenant schemas", layer: "data" },
    ],
    journey: [
      {
        phase: "01 / Rendering",
        title: "Handling 10k+ coordinates on the map",
        summary:
          "Combined deck.gl for high-volume point layers with PostGIS-backed vector-tile endpoints and optimised spatial queries.",
        tradeoff: "A richer rendering stack than a single map library, chosen to keep large datasets interactive.",
      },
      {
        phase: "02 / Performance",
        title: "Population coverage with a materialized view",
        summary:
          "Pre-computed the expensive population overlay so the coverage calculation stays fast for interactive use.",
        tradeoff: "Trades always-live results for speed: the view has to be refreshed when the source data changes.",
      },
    ],
    snippets: [],
  },
  {
    slug: "data-tables-and-kpi-dashboards",
    title: "Data Tables & KPI Dashboards",
    subtitle: "Premergency · Full-Stack Analytics UI",
    category: "Full-Stack & GIS",
    featured: true,
    tagline:
      "Large filterable tables, KPI charts and SQL analytics (median, percentiles, histograms) shipped from React down to Flyway migrations.",
    status: "Live",
    year: "2025-26",
    tags: ["React", "TanStack Table", "Spring Boot", "SQL"],
    accent: "pink",
    metrics: [
      { label: "Features Shipped", value: "15+ End-to-End" },
      { label: "Analytics", value: "Percentiles & Histograms" },
      { label: "Exports", value: "Backend CSV" },
    ],
    overview:
      "End-to-end work on the analytical heart of the platform: data-heavy tables, KPI dashboards and detail views. Every feature crosses the stack: React UI, Spring Boot REST endpoint, SQL and a Flyway migration where the schema changes.",
    features: [
      "Multi-column sorting, column show/hide, per-user saved column settings and total counts.",
      "CSV export generated on the backend; two-way table–map sync (row click moves the map, map click scrolls the table).",
      "Inline editing with a change history (import, system or user).",
      "KPI chart components with filters, empty states and locale-aware number and date formatting.",
      "Backend SQL for median, percentiles, standard deviation, configurable thresholds, histogram buckets and day/night splits.",
      "Custom timeline chart with exact minute positions and hover tooltips.",
    ],
    architectureSummary:
      "React and TanStack Table call Spring Boot REST endpoints that run analytical SQL on PostgreSQL; schema changes ship as Flyway migrations.",
    architectureNodes: [
      { id: "ui", label: "React + TanStack Table", role: "Tables, filters, saved preferences", layer: "client" },
      { id: "charts", label: "Recharts", role: "KPI dashboards and timelines", layer: "client" },
      { id: "api", label: "Spring Boot", role: "REST endpoints and CSV export", layer: "orchestration" },
      { id: "db", label: "PostgreSQL + Flyway", role: "Analytics SQL and versioned migrations", layer: "data" },
    ],
    journey: [
      {
        phase: "01 / Analytics",
        title: "Statistics in SQL, not in the browser",
        summary:
          "Median, percentile and histogram calculations run in PostgreSQL so large datasets are never shipped to the client just to be aggregated.",
        tradeoff: "More SQL to maintain, far less data over the wire.",
      },
    ],
    snippets: [],
  },
  {
    slug: "e2e-test-automation-suite",
    title: "End-to-End Test Automation",
    subtitle: "Premergency · Playwright & Selenium",
    category: "Testing & QA",
    featured: true,
    tagline:
      "40+ automated end-to-end tests built on the Page Object Model to keep a fast-moving SaaS UI stable.",
    status: "Active",
    year: "2025-26",
    tags: ["Playwright", "Selenium", "Page Object Model", "JIRA"],
    accent: "blue",
    metrics: [
      { label: "Test Cases", value: "40+ Automated" },
      { label: "Frameworks", value: "Playwright + Selenium" },
      { label: "Pattern", value: "Page Object Model" },
    ],
    overview:
      "Alongside feature work, I build and maintain the end-to-end suite that protects core user journeys. It grows from three years of QA practice: functional, regression and API testing at Huawei, Mountain Tech and on freelance projects.",
    features: [
      "Page Object Model structure so UI changes are fixed in one place.",
      "Playwright and Selenium coverage of core user flows.",
      "Unit tests plus an automated check for missing and unused German/English translation keys.",
      "Bug reports with reproduction steps and severity, tracked in JIRA.",
    ],
    architectureSummary:
      "Page objects wrap UI screens; test specs compose them into user journeys that Playwright and Selenium execute.",
    architectureNodes: [
      { id: "spec", label: "Test Specs", role: "User journeys and assertions", layer: "client" },
      { id: "pom", label: "Page Objects", role: "Reusable screen abstractions", layer: "orchestration" },
      { id: "runner", label: "Playwright / Selenium", role: "Browser automation", layer: "model" },
      { id: "jira", label: "JIRA", role: "Defects with reproduction steps and severity", layer: "data" },
    ],
    journey: [
      {
        phase: "01 / Maintainability",
        title: "Page Object Model structure",
        summary: "Selectors and screen behaviour live in page objects, not in individual tests.",
        tradeoff: "Slightly more upfront structure, much cheaper maintenance as the UI evolves.",
      },
    ],
    snippets: [],
  },
  {
    slug: "smart-bin",
    title: "Smart Bin",
    subtitle: "Final-Year Project · IoT Waste Management",
    category: "IoT & Embedded",
    featured: true,
    tagline:
      "App-controlled three-compartment bin that sorts waste automatically using an ESP32, a sensor suite and a Flutter app on Firebase.",
    status: "Completed",
    year: "2024",
    tags: ["ESP32", "Flutter", "Firebase", "MQTT"],
    accent: "pink",
    metrics: [
      { label: "Sorting Accuracy", value: "95%" },
      { label: "Compartments", value: "Metal / Non-metal / Organic" },
      { label: "Testing", value: "Unit, Integration, System" },
    ],
    overview:
      "Iqra University final-year project built with a teammate. The ESP32 reads metal, water, rain and sonar sensors and drives servo and stepper motors to segregate waste, while a Flutter app with Firebase and MQTT shows fill levels, waste type and maintenance alerts.",
    features: [
      "Automatic segregation into metal, non-metal and organic compartments.",
      "Weather-adaptive umbrella that deploys automatically when the rain sensor fires.",
      "Mobile app: real-time bin status, bin tracking on a map, add/remove bins and login.",
      "Solar panel for eco-friendly power.",
    ],
    architectureSummary:
      "The ESP32 reads sensors and drives motors, publishes status over MQTT, and syncs with Firebase, which the Flutter app reads in real time.",
    architectureNodes: [
      { id: "app", label: "Flutter App", role: "Monitoring, bin tracking, alerts", layer: "client" },
      { id: "mqtt", label: "MQTT", role: "Device-to-cloud messaging", layer: "orchestration" },
      { id: "esp", label: "ESP32 + Sensors", role: "Metal, water, rain, sonar; servo and stepper control", layer: "model" },
      { id: "fb", label: "Firebase", role: "Real-time database and auth", layer: "data" },
    ],
    journey: [
      {
        phase: "01 / Hardware",
        title: "Calibrating sensors and actuators",
        summary: "Reliable sorting required careful calibration and repeated debugging of the sensor-to-motor chain.",
        tradeoff: "Time-intensive bench testing, but it is what delivered 95% segregation accuracy.",
      },
      {
        phase: "02 / Connectivity",
        title: "Stabilising wireless communication",
        summary: "Optimised the protocol and error handling to keep device and cloud data consistent after frequent disruptions.",
        tradeoff: "Extra retry and error-handling logic in exchange for dependable data.",
      },
    ],
    snippets: [],
  },
];

export const ALL_PROJECTS: ProjectCaseStudy[] = FEATURED_PROJECTS;

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return ALL_PROJECTS.find((p) => p.slug === slug);
}
