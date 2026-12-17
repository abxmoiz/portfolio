export type ProjectCategory = "Maps & GIS" | "Data & Backend" | "Testing & QA" | "IoT & Embedded";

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
    slug: "geospatial-planning-tools",
    title: "Geospatial Planning Tools",
    subtitle: "Premergency · Maps, Isochrones & Coverage",
    category: "Maps & GIS",
    featured: true,
    tagline:
      "Place real or simulated locations on a map, see what is reachable within N minutes, and measure population coverage, powered by PostGIS vector tiles.",
    status: "Live",
    year: "2025-26",
    tags: ["React", "deck.gl", "Mapbox GL", "PostGIS"],
    accent: "blue",
    metrics: [
      { label: "Tile Format", value: "PostGIS → MVT" },
      { label: "Reachability", value: "Isochrones" },
      { label: "Heavy Queries", value: "Materialized View" },
    ],
    overview:
      "Planners needed to compare location scenarios visually instead of in spreadsheets. I built the React map experience and the backend behind it: vector tiles generated in PostGIS and served by Spring Boot (including a new population layer), rendered with Mapbox GL and deck.gl. The source is proprietary, so this page describes the engineering rather than linking code.",
    features: [
      "Add, edit and delete real or simulated locations with address search and validity dates.",
      "Reachability areas (isochrones) with per-location colours, show/hide and a merged view.",
      "Population layer and population-coverage calculation; isochrone geometry pre-projected into a materialized view.",
      "Background calculation jobs polled with exponential back-off until the map shows the result.",
      "Building and asset layers linked to tables (fly-to, tooltips) and coverage circles.",
    ],
    architectureSummary:
      "React renders Mapbox GL and deck.gl layers; Spring Boot serves vector tiles and REST endpoints straight from PostGIS, with one schema per customer.",
    architectureNodes: [
      { id: "ui", label: "React + TypeScript", role: "Map UI, location editing, layers", layer: "client" },
      { id: "map", label: "Mapbox GL + deck.gl", role: "Vector-tile and overlay rendering", layer: "client" },
      { id: "api", label: "Spring Boot", role: "REST and vector-tile endpoints, job status", layer: "orchestration" },
      { id: "db", label: "PostgreSQL + PostGIS", role: "Spatial data, materialized views, tenant schemas", layer: "data" },
    ],
    journey: [
      {
        phase: "01 / Async jobs",
        title: "Keeping the map in sync with background jobs",
        summary:
          "Told apart three states: not loaded yet, loaded but empty, and finished but geometry missing, with polling retries covered by unit tests.",
        tradeoff: "More state handling in the UI, in exchange for a map that never shows a misleading empty result.",
      },
      {
        phase: "02 / Performance",
        title: "Pre-projecting isochrone geometry",
        summary: "A materialized view holds the projected geometry so population coverage does not recompute it on every request.",
        tradeoff: "Trades always-live results for speed: the view must be refreshed when source data changes.",
      },
    ],
    snippets: [],
  },
  {
    slug: "server-sorted-data-tables",
    title: "Server-Sorted Data Tables",
    subtitle: "Premergency · Saved Views & Export",
    category: "Data & Backend",
    featured: true,
    tagline:
      "A filterable table for thousands of records with multi-column SQL sorting, per-user saved settings, CSV export and two-way map sync.",
    status: "Live",
    year: "2025-26",
    tags: ["React", "TanStack Table", "Spring Boot", "PostgreSQL"],
    accent: "pink",
    metrics: [
      { label: "Sorting", value: "Server-side SQL" },
      { label: "User Settings", value: "JSONB per user" },
      { label: "Export", value: "Backend CSV" },
    ],
    overview:
      "Users analyse thousands of records and kept losing their column setup between sessions. The table sorts in SQL, remembers each user's view, exports to CSV and stays in sync with the map.",
    features: [
      "Multi-column sorting: the UI sends field:direction pairs; the backend builds ORDER BY through an allow-list of columns plus a unique tie-breaker.",
      "Per-user column settings stored as JSONB and deep-merged on save.",
      "CSV export generated on the backend.",
      "Row click flies the map to the record; map click scrolls the table to the row.",
    ],
    architectureSummary:
      "TanStack Table sends sort and filter state to a Spring Boot endpoint that runs allow-listed SQL on PostgreSQL; user settings persist as JSONB.",
    architectureNodes: [
      { id: "ui", label: "React + TanStack Table", role: "Columns, sorting, saved views", layer: "client" },
      { id: "sync", label: "Map Sync", role: "Row ↔ map fly-to and scroll-to", layer: "client" },
      { id: "api", label: "Spring Boot", role: "Allow-listed ORDER BY, CSV export", layer: "orchestration" },
      { id: "db", label: "PostgreSQL (JSONB)", role: "Records and per-user settings", layer: "data" },
    ],
    journey: [
      {
        phase: "01 / Safety",
        title: "Dynamic sorting without SQL injection",
        summary:
          "Only allow-listed columns can reach ORDER BY, and a unique tie-breaker keeps pagination stable on non-unique columns.",
        tradeoff: "Each sortable column must be registered, in exchange for injection-proof, deterministic paging.",
      },
      {
        phase: "02 / Data hygiene",
        title: "Cleaning duplicate settings before a constraint",
        summary: "A Flyway migration removed duplicate per-user settings before a unique constraint was added.",
        tradeoff: "A one-off cleanup step, in exchange for a database that enforces the rule from then on.",
      },
    ],
    snippets: [],
  },
  {
    slug: "audited-value-history",
    title: "Audited Value History",
    subtitle: "Premergency · Import / System / User Sources",
    category: "Data & Backend",
    featured: true,
    tagline:
      "Editable per-record values with a complete change history that shows whether a value came from the import, a default or a person.",
    status: "Live",
    year: "2025-26",
    tags: ["PostgreSQL", "PL/pgSQL", "Flyway", "Spring Boot"],
    accent: "blue",
    metrics: [
      { label: "Sources", value: "Import · System · User" },
      { label: "Integrity", value: "Partial Unique Index" },
      { label: "Concurrency", value: "Advisory Locks" },
    ],
    overview:
      "Imported data is often incomplete, and users need to correct it without losing what the import delivered or who changed what. A history table with a source column records every change, and one idempotent SQL function applies the rules.",
    features: [
      "History table with a source column and a partial unique index that allows only one current value per record.",
      "One idempotent SQL function applies the rules; every writer takes the same advisory lock.",
      "A migration backfilled the history for existing records.",
      "User edits stay in place when later imports or default changes arrive.",
    ],
    architectureSummary:
      "Import workers and the API both call the same SQL function under one advisory lock, so concurrent writers stay consistent.",
    architectureNodes: [
      { id: "ui", label: "React", role: "Edit values, view history", layer: "client" },
      { id: "api", label: "Spring Boot", role: "Edit endpoint", layer: "orchestration" },
      { id: "fn", label: "PL/pgSQL Function", role: "Idempotent rules under advisory lock", layer: "model" },
      { id: "db", label: "PostgreSQL", role: "History table, partial unique index", layer: "data" },
    ],
    journey: [
      {
        phase: "01 / Consistency",
        title: "Import worker and API writing at the same time",
        summary: "Both take the same advisory lock around one SQL function, so the rules live in exactly one place.",
        tradeoff: "Writers serialise per record, in exchange for never having two conflicting current values.",
      },
    ],
    snippets: [],
  },
  {
    slug: "compliance-overview-report",
    title: "Compliance Overview Report",
    subtitle: "Premergency · One-Query Analytics",
    category: "Data & Backend",
    tagline:
      "A per-target summary of records that met, missed or could not be evaluated, with a CSV download.",
    status: "Live",
    year: "2025-26",
    tags: ["PostgreSQL", "SQL (CTEs)", "Spring Boot", "CSV"],
    accent: "pink",
    metrics: [
      { label: "Query", value: "CTEs + FILTER" },
      { label: "Output", value: "UI + CSV" },
      { label: "Edge Cases", value: "Not-evaluable Flag" },
    ],
    overview:
      "Managers needed one compliance summary instead of checking records one by one. A single SQL query aggregates per target with COUNT(*) FILTER, and a second endpoint streams the same data as CSV.",
    features: [
      "One SQL query with CTEs and conditional aggregates per target.",
      "CSV endpoint streaming the same data; a filtered tab next to the date range in the UI.",
      "Per-metric denominators: each metric counts only records it applies to.",
      "Records flagged not-evaluable (enforced in the database) are excluded per metric.",
    ],
    architectureSummary: "A Spring Boot endpoint runs one aggregate query; a sibling endpoint streams CSV.",
    architectureNodes: [
      { id: "ui", label: "React Tab", role: "Filters and summary table", layer: "client" },
      { id: "api", label: "Spring Boot", role: "Report and CSV endpoints", layer: "orchestration" },
      { id: "db", label: "PostgreSQL", role: "CTE aggregates with FILTER", layer: "data" },
    ],
    journey: [
      {
        phase: "01 / Correctness",
        title: "Getting the denominators right",
        summary: "Each metric counts only the records it applies to; not-evaluable records are excluded per metric.",
        tradeoff: "A more careful query than a plain count, so every percentage means what it says.",
      },
    ],
    snippets: [],
  },
  {
    slug: "kpi-dashboard-analytics",
    title: "KPI Dashboard Analytics",
    subtitle: "Premergency · Statistics in SQL",
    category: "Data & Backend",
    featured: true,
    tagline:
      "Dashboard charts with median, percentiles, standard deviation, histograms and configurable thresholds, computed in PostgreSQL.",
    status: "Live",
    year: "2025-26",
    tags: ["SQL", "Spring Boot", "Recharts", "JUnit"],
    accent: "blue",
    metrics: [
      { label: "Statistics", value: "Median · P · σ" },
      { label: "Charts", value: "Histogram + Thresholds" },
      { label: "Formatting", value: "Locale-aware" },
    ],
    overview:
      "Teams needed reliable statistics per module and per chart, not simple averages. Statistics are computed in PostgreSQL by the dashboard API, histogram buckets and thresholds are resolved from configuration, and the charts render with Recharts.",
    features: [
      "Median, percentiles, standard deviation and histogram buckets computed in SQL.",
      "Thresholds and buckets resolved per chart and module from configuration.",
      "Time-based splits such as day/night, based on the real arrival time.",
      "A config consistency test keeps the chart configuration correct.",
    ],
    architectureSummary: "The dashboard API computes statistics in PostgreSQL and returns chart-ready data for Recharts.",
    architectureNodes: [
      { id: "ui", label: "React + Recharts", role: "Charts, filters, empty states", layer: "client" },
      { id: "api", label: "Dashboard API", role: "Spring Boot statistics service", layer: "orchestration" },
      { id: "cfg", label: "Chart Config", role: "Buckets and thresholds per module", layer: "model" },
      { id: "db", label: "PostgreSQL", role: "Percentile and histogram SQL", layer: "data" },
    ],
    journey: [
      {
        phase: "01 / Statistics",
        title: "Real distributions instead of averages",
        summary: "Percentiles and histograms are computed where the data lives, so the browser only receives chart-ready numbers.",
        tradeoff: "More SQL to maintain, far less data over the wire.",
      },
    ],
    snippets: [],
  },
  {
    slug: "test-engineering",
    title: "Test Engineering",
    subtitle: "447 Automated Test Cases",
    category: "Testing & QA",
    featured: true,
    tagline:
      "Unit, controller and database tests across React, Spring Boot and Python, plus an automated translation check.",
    status: "Active",
    year: "2025-26",
    tags: ["Vitest", "JUnit 5", "MockMvc", "pytest"],
    accent: "pink",
    metrics: [
      { label: "Test Cases", value: "447" },
      { label: "Test Files", value: "46" },
      { label: "Frameworks", value: "Vitest · JUnit · pytest" },
    ],
    overview:
      "I write tests with the code I ship. Frontend logic is covered by Vitest, backend by JUnit 5 with Mockito and MockMvc, SQL functions and migrations by database tests against PostgreSQL, and the importer by pytest. Earlier QA roles at Huawei, Mountain Tech and on freelance projects shaped this habit.",
    features: [
      "Vitest: state logic, date formatting, map sync and retry logic, table definitions, notifications (284 cases).",
      "JUnit 5 + Mockito + MockMvc: unit, controller and database tests that run SQL functions and migrations (98 cases).",
      "pytest: CSV importer time-zone conversion and completing time-only values (65 cases).",
      "Automated German/English translation check that flags missing and unused texts.",
    ],
    architectureSummary: "Each layer has its own fast test suite, run locally with yarn test and the Java and Python test runners.",
    architectureNodes: [
      { id: "fe", label: "Vitest", role: "Frontend logic and components", layer: "client" },
      { id: "be", label: "JUnit 5 + MockMvc", role: "Backend and controllers", layer: "orchestration" },
      { id: "dbt", label: "DB Tests", role: "SQL functions and migrations on PostgreSQL", layer: "data" },
      { id: "py", label: "pytest", role: "CSV importer", layer: "model" },
    ],
    journey: [
      {
        phase: "01 / Coverage",
        title: "Testing the database, not just the code",
        summary: "SQL functions and migrations run against a real PostgreSQL in tests, because that is where the riskiest rules live.",
        tradeoff: "Slower than pure unit tests, in exchange for catching real data-layer bugs.",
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
