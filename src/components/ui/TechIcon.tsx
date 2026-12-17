"use client";

import type { ReactNode } from "react";

interface BrandSpec {
  bg: string;
  render: () => ReactNode;
}

/** Compact monogram badge for technologies without a bespoke vector mark. */
function mono(bg: string, label: string, fg = "#FFFFFF"): BrandSpec {
  return {
    bg,
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
        <text
          x="12"
          y="16"
          textAnchor="middle"
          fontSize={label.length > 2 ? 9 : 11}
          fontWeight="800"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
          fill={fg}
        >
          {label}
        </text>
      </svg>
    ),
  };
}

const BRANDS: Record<string, BrandSpec> = {
  vitest: mono("#1F2A1B", "Vt", "#A3E635"),
  junit: mono("#25A162", "JU"),
  playwright: mono("#2D4F3C", "Pw", "#7EE787"),
  selenium: mono("#43B02A", "Se"),
  cypress: mono("#1B1E2E", "Cy", "#69D3A7"),
  postman: mono("#FF6C37", "Pm"),
  postgis: mono("#336791", "GIS"),
  mapbox: mono("#1E293B", "Mb", "#4C9EEB"),
  deckgl: mono("#0F172A", "deck", "#7DD3FC"),
  flutter: mono("#02569B", "Fl", "#54C5F8"),
  firebase: mono("#FFA000", "Fb", "#1F2937"),
  kubernetes: mono("#326CE5", "K8s"),
  mqtt: mono("#660066", "MQ"),
  esp32: mono("#E7352C", "ESP"),
  redux: mono("#764ABC", "Rx"),
  tanstack: mono("#0F172A", "TS", "#FBBF24"),
  recharts: mono("#22B5BF", "Rc"),
  flyway: mono("#CC0200", "Fw"),
  qa: mono("#0F766E", "QA"),
  agile: mono("#1D4ED8", "Ag"),
  huawei: mono("#CF0A2C", "Hw"),
  bonn: mono("#0F172A", "UB", "#FBBF24"),
  typescript: {
    bg: "#3178C6",
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-white">
        <path d="M3 3h18v18H3V3zm10.7 13.8c.5.3 1.2.5 2 .5 1.3 0 2.1-.6 2.1-1.6 0-.8-.5-1.3-1.6-1.7l-.6-.2c-.6-.2-.8-.4-.8-.7s.3-.5.8-.5c.5 0 1 .2 1.4.4l.6-1.2c-.5-.3-1.2-.5-2-.5-1.3 0-2.1.7-2.1 1.6 0 .9.5 1.3 1.6 1.7l.6.2c.6.2.8.4.8.7 0 .4-.3.6-.9.6-.6 0-1.2-.2-1.7-.6l-.8 1.3zM7.6 11.7H10V17h1.6v-5.3H14V10.4H7.6v1.3z" />
      </svg>
    ),
  },
  javascript: {
    bg: "#F7DF1E",
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-[#111827]">
        <path d="M9.5 16.5c0 1.4-.8 2.2-2.2 2.2-.9 0-1.6-.4-2-1.1l1.2-.7c.2.4.5.6.8.6.4 0 .7-.2.7-.8v-5.2h1.5v5zm3.3.2c.4.6.9.9 1.6.9.6 0 1-.3 1-.7 0-.5-.4-.7-1.1-1l-.4-.2c-1.1-.4-1.8-1-1.8-2.2 0-1.1.9-2 2.2-2 1 0 1.7.3 2.2 1.2l-1.2.7c-.3-.5-.6-.6-1-.6-.5 0-.8.3-.8.6 0 .4.3.6 1 .9l.4.2c1.3.5 2 1.1 2 2.3 0 1.3-1 2.1-2.5 2.1-1.4 0-2.3-.7-2.8-1.6l1.2-.6z" />
      </svg>
    ),
  },
  nextjs: {
    bg: "#090D16",
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-white" strokeWidth="1.9">
        <circle cx="12" cy="12" r="9" />
        <path d="M9 15.5V8.5l7.5 9.5M15 8.5v4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  react: {
    bg: "#0B192C",
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-[#61DAFB]" strokeWidth="1.5">
        <circle cx="12" cy="12" r="1.8" className="fill-[#61DAFB] stroke-none" />
        <ellipse cx="12" cy="12" rx="9" ry="3.5" />
        <ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  python: {
    bg: "#1E3A5F",
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4">
        <path
          fill="#3776AB"
          d="M11.9 3C8.8 3 9 4.3 9 4.3v1.9h3v.7H7.2S5 6.6 5 9.7s1.9 3 1.9 3h1.1v-1.6s-.1-1.9 1.9-1.9h3.4s1.8 0 1.8-1.7V4.8S15.4 3 11.9 3zm-1.4 1.1a.6.6 0 110 1.2.6.6 0 010-1.2z"
        />
        <path
          fill="#FFD43B"
          d="M12.1 21c3.1 0 2.9-1.3 2.9-1.3v-1.9h-3v-.7h4.8s2.2.3 2.2-2.8-1.9-3-1.9-3H16v1.6s.1 1.9-1.9 1.9h-3.4s-1.8 0-1.8 1.7v2.7S8.6 21 12.1 21zm1.4-1.1a.6.6 0 110-1.2.6.6 0 010 1.2z"
        />
      </svg>
    ),
  },
  java: {
    bg: "#1E1F22",
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4">
        <path
          fill="#E76F00"
          d="M9 19.5c3.2.4 7-.3 7-2.3 0-1.8-3.4-2.2-6.5-2.2-2.5 0-5.5.4-5.5 2.2 0 1.9 3.2 2.3 5 2.3z"
        />
        <path
          fill="#5382A1"
          d="M7.5 14.5c2.5.3 5.5-.2 5.5-1.7 0-1.4-2.8-1.7-5-1.7-2 0-4.5.3-4.5 1.7 0 1.5 2.5 1.7 4 1.7z"
        />
        <path
          fill="#E76F00"
          d="M10.5 7c-1.5 2.5-1 4.5 1.5 6 1.8-1.5 2.5-3.5 1-6-1-1.8-2-2.5-2.5-4 .8 1.2 1.5 2.5 0 4z"
        />
      </svg>
    ),
  },
  spring: {
    bg: "#1B3B1A",
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-[#6DB33F]">
        <path d="M19.5 4.5c-5.5 0-11.5 3-13.5 8.5-.8 2.2-.3 4.5 1 6 .5-.8 1.2-1.8 2.2-2.8 2.2-2.2 5.3-3.7 8.3-4.2-2.7 1.2-5.4 3-7.3 5.2 1.8.8 4.2.7 6.2-.7 3.2-2.2 4.3-7.5 3.1-12z" />
      </svg>
    ),
  },
  fastapi: {
    bg: "#009688",
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-white">
        <path d="M13 3L6 13.5h5l-1 7.5 8-11h-5l0-7z" />
      </svg>
    ),
  },
  tailwind: {
    bg: "#0F2942",
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-[#38BDF8]">
        <path d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.2 4.6 2.2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3-1-1-2.1-2.2-4.6-2.2zM7 12c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.2 4.6 2.2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3-1-1-2.1-2.2-4.6-2.2z" />
      </svg>
    ),
  },
  bootstrap: {
    bg: "#7952B3",
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-white">
        <path d="M7.5 5.5h5.2c2.1 0 3.5 1.1 3.5 2.9 0 1.2-.7 2.2-1.8 2.6v.1c1.5.3 2.4 1.4 2.4 3 0 2.1-1.6 3.4-4 3.4H7.5v-12zm2.2 4.8h2.6c1.1 0 1.8-.6 1.8-1.5s-.7-1.5-1.8-1.5H9.7v3zm0 5.3h2.9c1.2 0 2-.6 2-1.7 0-1-.8-1.7-2-1.7H9.7v3.4z" />
      </svg>
    ),
  },
  thymeleaf: {
    bg: "#005F0F",
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-[#6EE7B7]">
        <path d="M19 5c-6 0-11 3.5-12.5 9-.5 1.8-.2 3.6.8 5 .5-1 1.4-2.1 2.6-3.1 2.1-1.8 4.8-3 7.5-3.4-2.5 1.1-4.8 2.7-6.5 4.6 1.5.6 3.4.4 5.1-.8 2.8-2 3.8-6.8 3-11.3z" />
      </svg>
    ),
  },
  postgresql: {
    bg: "#1A2B3C",
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4">
        {/* Authentic PostgreSQL Elephant Outline Silhouette */}
        <path
          fill="#336791"
          d="M12 2C6.5 2 2 6.5 2 12c0 2.2.7 4.2 2 5.8V21l3.5-1.5c1.4.9 3 1.5 4.5 1.5 5.5 0 10-4.5 10-10S17.5 2 12 2zm1 4.5c1.4 0 2.5 1.1 2.5 2.5s-1.1 2.5-2.5 2.5-2.5-1.1-2.5-2.5 1.1-2.5 2.5-2.5zm-4 9.5c-.8 0-1.5-.7-1.5-1.5s.7-1.5 1.5-1.5 1.5.7 1.5 1.5-.7 1.5-1.5 1.5zm6 0c-.8 0-1.5-.7-1.5-1.5s.7-1.5 1.5-1.5 1.5.7 1.5 1.5-.7 1.5-1.5 1.5z"
        />
        <circle cx="12" cy="12" r="1.5" fill="#FFFFFF" />
      </svg>
    ),
  },
  neon: {
    bg: "#0B2B26",
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-[#00E599]" strokeWidth="2">
        <path d="M5 18V6l9 8V6h5v12l-9-8v8H5z" strokeLinejoin="round" />
      </svg>
    ),
  },
  supabase: {
    bg: "#112920",
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-[#3ECF8E]">
        <path d="M13.5 3L5 14h6.5L10.5 21 19 10h-6.5L13.5 3z" />
      </svg>
    ),
  },
  mongodb: {
    bg: "#001E2B",
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4">
        <path
          fill="#00ED64"
          d="M12 2.8c-.4.5-4.4 4.2-4.4 9.3 0 3.5 2 5.9 3.9 7.1V21h1v-1.8c1.9-1.2 3.9-3.6 3.9-7.1 0-5.1-4-8.8-4.4-9.3z"
        />
        <path
          fill="#13AA52"
          d="M12 2.8v16.4c1.9-1.2 3.9-3.6 3.9-7.1 0-5.1-4-8.8-4.4-9.3z"
        />
      </svg>
    ),
  },
  drizzle: {
    bg: "#1A2E05",
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-[#C5F74F]" strokeWidth="2.2">
        <path d="M7 15l3-6M12 15l3-6M17 15l2-4" strokeLinecap="round" />
      </svg>
    ),
  },
  pytorch: {
    bg: "#EE4C2C",
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-white" strokeWidth="2">
        <path d="M12 4v3.5M17.2 7.5a6.5 6.5 0 11-10.4 0" strokeLinecap="round" />
        <circle cx="15.5" cy="6.2" r="1" className="fill-white stroke-none" />
      </svg>
    ),
  },
  docker: {
    bg: "#2496ED",
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-white">
        <path d="M13 6h2.2v2.2H13V6zm-3 0h2.2v2.2H10V6zm0 3h2.2v2.2H10V9zm-3 0h2.2v2.2H7V9zm6 0h2.2v2.2H13V9zm7.6 2.6c-.4-.3-1.4-.4-2.1-.2-.2-.9-.8-1.6-1.5-2l-.4-.3-.3.4c-.4.6-.5 1.6-.2 2.3-.5.3-1.2.4-1.8.4H4.2l-.1.6c-.2 1.8.3 3.7 1.6 5 1.2 1.3 3 1.9 5.3 1.9 4.5 0 7.9-2.1 9.5-5.9.7 0 2-.1 2.7-1.4l.1-.3-.7-.5z" />
      </svg>
    ),
  },
  openai: {
    bg: "#10A37F",
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-white" strokeWidth="1.7">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 4v5M12 15v5M5 8l4.3 2.5M14.7 13.5L19 16M19 8l-4.3 2.5M9.3 13.5L5 16" strokeLinecap="round" />
      </svg>
    ),
  },
  mcp: {
    bg: "#6D28D9",
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-white" strokeWidth="1.8">
        <circle cx="6" cy="12" r="2.2" />
        <circle cx="18" cy="7" r="2.2" />
        <circle cx="18" cy="17" r="2.2" />
        <path d="M8 11l8-3M8 13l8 3" strokeLinecap="round" />
      </svg>
    ),
  },
  chromadb: {
    bg: "#9D174D",
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-[#F9A8D4]" strokeWidth="1.8">
        <path d="M12 4l7 4v8l-7 4-7-4V8l7-4z" />
        <path d="M12 12l7-4M12 12v8M12 12L5 8" />
      </svg>
    ),
  },
  spark: {
    bg: "#E25A1C",
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-white">
        <path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4L12 2z" />
      </svg>
    ),
  },
  powerbi: {
    bg: "#F2C811",
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-[#111827]">
        <rect x="4" y="13" width="3.5" height="7" rx="1" />
        <rect x="10" y="9" width="3.5" height="11" rx="1" />
        <rect x="16" y="4" width="3.5" height="16" rx="1" />
      </svg>
    ),
  },
  pandas: {
    bg: "#150458",
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-white">
        <rect x="7" y="4" width="2.2" height="7" rx="0.6" />
        <rect x="7" y="13" width="2.2" height="7" rx="0.6" fill="#FFCA00" />
        <rect x="11" y="7" width="2.2" height="10" rx="0.6" fill="#E70488" />
        <rect x="15" y="4" width="2.2" height="16" rx="0.6" />
      </svg>
    ),
  },
  scikit: {
    bg: "#2B3D54",
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-[#F89939]" strokeWidth="1.9">
        <circle cx="9" cy="14" r="4" />
        <circle cx="15" cy="9" r="3" stroke="#3499CD" />
      </svg>
    ),
  },
  rabbitmq: {
    bg: "#FF6600",
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-white">
        <path d="M6 4h2.5v6h2V4H13v6h5.5c.8 0 1.5.7 1.5 1.5V18c0 1.1-.9 2-2 2H6c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zm8 10v3h3v-3h-3z" />
      </svg>
    ),
  },
  keycloak: {
    bg: "#008AAA",
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-white" strokeWidth="1.8">
        <rect x="5" y="10" width="14" height="10" rx="2" />
        <path d="M8 10V7a4 4 0 018 0v3" />
      </svg>
    ),
  },
  trpc: {
    bg: "#2596BE",
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-white" strokeWidth="2">
        <path d="M5 7h14M12 7v11M7 13l5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  html: {
    bg: "#E34F26",
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-white">
        <path d="M4 3l1.5 16L12 21l6.5-2L20 3H4zm12.5 5H9l.3 3h6.9l-.7 6.5L12 18.7l-3.5-1.2-.2-2.5h2.2l.1 1.1 1.4.5 1.4-.5.2-2.6H7.4L6.7 6h10.1l-.3 2z" />
      </svg>
    ),
  },
  css: {
    bg: "#1572B6",
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-white">
        <path d="M4 3l1.5 16L12 21l6.5-2L20 3H4zm12.3 5.2l-.6 7.5L12 17.2l-3.7-1.5-.2-2.2h2.1l.1 1 1.7.6 1.7-.6.2-2.3H8l-.2-2h6.3l.2-2H7.6L7.4 6h9.1l-.2 2.2z" />
      </svg>
    ),
  },
  framer: {
    bg: "#0055FF",
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-white">
        <path d="M5 4h14v5h-7L5 4zm0 5h7l7 5H5V9zm0 5h7v6l-7-6z" />
      </svg>
    ),
  },
  azure: {
    bg: "#FFFFFF",
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4">
        <path fill="#0078D4" d="M13 4L5.5 18.5h4.3l1.3-3.1h5.3l1.5 3.1H21L13 4z" />
        <path fill="#50E6FF" d="M10.4 13.4l2.3-5.3 2.1 5.3h-4.4z" />
      </svg>
    ),
  },
  github: {
    bg: "#24292F",
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-white">
        <path d="M12 2a10 10 0 00-3.2 19.5c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.2-3.4-1.2-.5-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 3 .8.1-.6.3-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.2-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 015 0c2-1.3 2.8-1 2.8-1 .5 1.4.2 2.5.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A10 10 0 0012 2z" />
      </svg>
    ),
  },
  n8n: {
    bg: "#EA4B71",
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-white" strokeWidth="1.9">
        <circle cx="6" cy="12" r="2.2" />
        <circle cx="12" cy="7" r="2.2" />
        <circle cx="18" cy="12" r="2.2" />
        <path d="M8 11l2.5-2.5M13.5 8.5L16 11" />
      </svg>
    ),
  },
  linux: {
    bg: "#1F2937",
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-[#FCC624]" strokeWidth="1.9">
        <path d="M6 17l4-5-4-5M12 17h6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  workflow: {
    bg: "#0284C7",
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-white" strokeWidth="1.8">
        <rect x="3.5" y="4.5" width="6" height="5" rx="1.2" />
        <rect x="14.5" y="4.5" width="6" height="5" rx="1.2" />
        <rect x="9" y="14.5" width="6" height="5" rx="1.2" />
        <path d="M9.5 7h5M6.5 9.5v2.5c0 1.1.9 2 2 2h3.5M17.5 9.5v2.5c0 1.1-.9 2-2 2H12" strokeLinecap="round" />
      </svg>
    ),
  },
  agents: {
    bg: "#4F46E5",
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-white" strokeWidth="1.8">
        <circle cx="12" cy="6.5" r="2.3" />
        <circle cx="6" cy="17" r="2.3" />
        <circle cx="18" cy="17" r="2.3" />
        <path d="M10.8 8.5L7.2 15M13.2 8.5L16.8 15M8.3 17h7.4" strokeLinecap="round" />
      </svg>
    ),
  },
  prompt: {
    bg: "#0D9488",
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-white" strokeWidth="1.9">
        <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" />
        <path d="M7.5 10l2.8 2-2.8 2M12 14h4.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  search: {
    bg: "#2563EB",
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-white" strokeWidth="1.9">
        <circle cx="11" cy="11" r="5.5" />
        <path d="M15.2 15.2L19.5 19.5M8.5 11h5M11 8.5v5" strokeLinecap="round" />
      </svg>
    ),
  },
  nlp: {
    bg: "#7C3AED",
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-white" strokeWidth="1.9">
        <path d="M4.5 7h15M4.5 12h10M4.5 17h13" strokeLinecap="round" />
        <circle cx="18" cy="12" r="1.5" className="fill-white stroke-none" />
      </svg>
    ),
  },
  embeddings: {
    bg: "#D97706",
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-white" strokeWidth="1.8">
        <circle cx="7" cy="8" r="1.7" className="fill-white stroke-none" />
        <circle cx="16.5" cy="7" r="1.7" className="fill-white stroke-none" />
        <circle cx="12" cy="12.5" r="2" className="fill-white stroke-none" />
        <circle cx="7.5" cy="17" r="1.7" className="fill-white stroke-none" />
        <circle cx="17" cy="16.5" r="1.7" className="fill-white stroke-none" />
        <path d="M8.5 9l2.2 2.2M15 8.2l-1.8 2.6M8.8 15.8l2-2M15.6 15.2l-2.2-1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  delta: {
    bg: "#0891B2",
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-white" strokeWidth="1.9">
        <path d="M12 4.5L19.5 18.5H4.5L12 4.5z" strokeLinejoin="round" />
      </svg>
    ),
  },
  sql: {
    bg: "#4338CA",
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-white" strokeWidth="1.8">
        <rect x="4" y="5" width="16" height="14" rx="2" />
        <path d="M4 10h16M10 10v9" />
      </svg>
    ),
  },
  google: {
    bg: "#FFFFFF",
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4">
        <path
          fill="#4285F4"
          d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.4c-.2 1.2-.9 2.3-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3z"
        />
        <path
          fill="#34A853"
          d="M12 22c2.7 0 5-.9 6.6-2.5l-3.2-2.5c-.9.6-2 .9-3.4.9-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6C4.8 19.8 8.1 22 12 22z"
        />
        <path
          fill="#FBBC05"
          d="M6.4 13.8c-.2-.6-.3-1.2-.3-1.8s.1-1.2.3-1.8V7.6H3.1C2.4 9 2 10.5 2 12s.4 3 1.1 4.4l3.3-2.6z"
        />
        <path
          fill="#EA4335"
          d="M12 6.1c1.5 0 2.8.5 3.8 1.5l2.9-2.9C16.9 3.1 14.7 2 12 2 8.1 2 4.8 4.2 3.1 7.6l3.3 2.6C7.2 7.9 9.4 6.1 12 6.1z"
        />
      </svg>
    ),
  },
  git: {
    bg: "#F05032",
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-white" strokeWidth="1.9">
        <circle cx="7" cy="6.5" r="2" />
        <circle cx="7" cy="17.5" r="2" />
        <circle cx="17" cy="12" r="2" />
        <path d="M7 8.5v7M9 12h6" strokeLinecap="round" />
      </svg>
    ),
  },
  vercel: {
    bg: "#000000",
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-white">
        <path d="M12 4L21 20H3L12 4z" />
      </svg>
    ),
  },
  jira: {
    bg: "#0052CC",
    render: () => (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-white">
        <path d="M11.5 3L5 9.5l3.5 3.5L15 6.5 11.5 3zm1 8L6 17.5l3.5 3.5L16 14.5 12.5 11z" />
      </svg>
    ),
  },
};

/** Full-color vector brand icon badge for technologies. */
export function TechIcon({ iconKey, size = "md" }: { iconKey: string; size?: "sm" | "md" }) {
  const brand = BRANDS[iconKey];
  const dims = size === "sm" ? "h-6 w-6" : "h-8 w-8";

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-lg shadow-sm ring-1 ring-white/15 ${dims}`}
      style={{ backgroundColor: brand?.bg ?? "#1E293B" }}
    >
      {brand ? (
        brand.render()
      ) : (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-[#38BDF8]" strokeWidth="2">
          <circle cx="12" cy="12" r="7" />
          <circle cx="12" cy="12" r="2" className="fill-[#F9A8D4] stroke-none" />
        </svg>
      )}
    </span>
  );
}
