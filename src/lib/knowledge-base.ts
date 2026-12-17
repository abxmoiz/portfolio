import { ALL_PROJECTS } from "@/data/projects";
import {
  CERTIFICATIONS,
  CV_DOCUMENTS,
  EDUCATION_ITEMS,
  EXPERIENCE_ITEMS,
  PROFILE,
  TECH_CATEGORIES,
} from "@/data/profile";
import githubReadmes from "@/data/github-readmes.json";

export interface KnowledgeChunk {
  id: string;
  title: string;
  href: string;
  content: string;
}

const README_MAP = githubReadmes as Record<string, string>;

const STOP_WORDS = new Set([
  "a", "an", "and", "are", "as", "at", "be", "by", "can", "could", "did", "do",
  "does", "for", "from", "had", "has", "have", "her", "his", "how", "if", "in",
  "into", "is", "it", "its", "me", "not", "of", "on", "or", "our", "please",
  "should", "tell", "that", "the", "they", "this", "to", "was", "were", "what",
  "when", "where", "which", "who", "why", "with", "would", "you", "your",
]);

const SYNONYM_GROUPS: string[][] = [
  ["education", "degree", "bachelor", "university", "college", "diploma", "distinction"],
  ["language", "languages", "spoken", "langue", "langues", "english", "french", "spanish"],
  ["location", "city", "country"],
  ["certificat", "certificats", "certification", "certifications", "certificate", "certificates", "credential", "credentials"],
  ["stage", "stages", "internship", "internships", "experience", "experiences"],
  ["competence", "competences", "skill", "skills", "stack", "technologies"],
  ["projet", "projets", "project", "projects"],
  ["ia", "ai", "artificial", "intelligence", "llm", "llms"],
  ["contact", "touch", "reach", "email", "phone", "linkedin", "message", "hire", "talk"],
  ["hobbies", "interests", "beyond", "open source", "cooking", "travel", "documentaries", "emerging", "tech"],
  ["cv", "resume", "cvs", "resumes", "pdf", "documents"],
];

const SYNONYM_MAP = new Map<string, string[]>();
for (const group of SYNONYM_GROUPS) {
  for (const term of group) {
    SYNONYM_MAP.set(
      term,
      group.filter((t) => t !== term)
    );
  }
}

const README_SECTION_MAX_CHARS = 1_200;
const BM25_K1 = 1.2;
const BM25_B = 0.75;
const TITLE_BOOST = 3.0;

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .split(/[^\p{L}\p{N}]+/u)
    .filter((t) => t.length >= 2);
}

/** Strip noisy Mermaid styling directives and raw HTML tags from README content. */
function cleanReadmeText(raw: string): string {
  return raw
    .replace(/\[!\[[^\]]*\]\(https?:\/\/img\.shields\.io\/[^)]*\)\]\([^)]*\)/gi, "")
    .replace(/!\[[^\]]*\]\(https?:\/\/img\.shields\.io\/[^)]*\)/gi, "")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/%%\{[\s\S]*?\}%%/g, " ")
    .replace(/<\/?[a-zA-Z][^>]*>/g, " ")
    .replace(/^\s*(?:classDef|style|linkStyle)\s+.*$/gm, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/** Split a cleaned README by `## ` headings into compact chunks (~1,200 chars max). */
function splitReadmeIntoSections(
  projectTitle: string,
  projectSlug: string,
  readmeText: string
): KnowledgeChunk[] {
  const rawSections = readmeText.split(/^## /m);
  const chunks: KnowledgeChunk[] = [];
  let idx = 0;

  for (const rawSection of rawSections) {
    const trimmed = rawSection.trim();
    if (!trimmed) continue;

    const newlineIdx = trimmed.indexOf("\n");
    const heading = (newlineIdx === -1 ? trimmed : trimmed.slice(0, newlineIdx)).replace(/^#+\s*/, "").trim();
    const body = (newlineIdx === -1 ? "" : trimmed.slice(newlineIdx + 1)).trim();
    if (!body) continue;

    const prefix = `Project: ${projectTitle}\nSection: ${heading}\n`;
    const maxBodyLen = Math.max(200, README_SECTION_MAX_CHARS - prefix.length);

    if (body.length <= maxBodyLen) {
      chunks.push({
        id: `project-${projectSlug}:readme-${idx++}`,
        title: `${projectTitle}: ${heading}`,
        href: `/projects/${projectSlug}`,
        content: `${prefix}${body}`,
      });
      continue;
    }

    // Split oversized sections on paragraph boundaries so each chunk stays <= ~1,200 chars
    const paragraphs = body.split(/\n{2,}/);
    let buffer = "";
    for (const para of paragraphs) {
      const candidate = buffer ? `${buffer}\n\n${para}` : para;
      if (candidate.length <= maxBodyLen) {
        buffer = candidate;
      } else {
        if (buffer) {
          chunks.push({
            id: `project-${projectSlug}:readme-${idx++}`,
            title: `${projectTitle}: ${heading}`,
            href: `/projects/${projectSlug}`,
            content: `${prefix}${buffer}`,
          });
        }
        buffer = para.length <= maxBodyLen ? para : para.slice(0, maxBodyLen);
      }
    }
    if (buffer) {
      chunks.push({
        id: `project-${projectSlug}:readme-${idx++}`,
        title: `${projectTitle}: ${heading}`,
        href: `/projects/${projectSlug}`,
        content: `${prefix}${buffer}`,
      });
    }
  }

  return chunks;
}

/** Builds structured portfolio knowledge chunks from CVs, configured projects + GitHub READMEs, certifications, and experience/education. */
export function getKnowledgeChunks(): KnowledgeChunk[] {
  const projectChunks: KnowledgeChunk[] = [];

  for (const p of ALL_PROJECTS) {
    projectChunks.push({
      id: `project-${p.slug}:overview`,
      title: p.title,
      href: `/projects/${p.slug}`,
      content: [
        `Project: ${p.title} (${p.subtitle} · ${p.year})`,
        `Category: ${p.category} | Status: ${p.status}${p.repoUrl ? ` | Repo: ${p.repoUrl}` : " | Source: proprietary / private"}${p.liveUrl ? ` | Live: ${p.liveUrl}` : ""}`,
        `Tagline: ${p.tagline}`,
        `Metrics: ${p.metrics.map((m) => `${m.label}: ${m.value}`).join(", ")}`,
        `Tags: ${p.tags.join(", ")}`,
        `Overview: ${p.overview}`,
        `Features: ${p.features.join(" | ")}`,
        `Architecture: ${p.architectureSummary}`,
        `Components: ${p.architectureNodes.map((n) => `${n.label} (${n.layer}: ${n.role})`).join(" | ")}`,
        `Journey: ${p.journey.map((j) => `${j.phase} ${j.title}: ${j.summary} (Trade-off: ${j.tradeoff})`).join(" | ")}`,
      ]
        .filter(Boolean)
        .join("\n"),
    });

    const repoSlug = p.repoUrl?.split("/").pop() ?? "";
    const rawReadme = README_MAP[repoSlug] ?? "";
    if (rawReadme) {
      const readmeText = cleanReadmeText(rawReadme);
      if (readmeText) {
        projectChunks.push(...splitReadmeIntoSections(p.title, p.slug, readmeText));
      }
    }
  }

  const profileChunk: KnowledgeChunk = {
    id: "profile-overview",
    title: `${PROFILE.name} | Profile, Summary & Skills`,
    href: "/#about",
    content: [
      `Name: ${PROFILE.name} (@${PROFILE.handle})`,
      `Headline: ${PROFILE.headline}`,
      `Location: ${PROFILE.location} · ${PROFILE.status}`,
      `Languages: ${PROFILE.languages.join(", ")}`,
      `Bio: ${PROFILE.bio}`,
      `Contact: GitHub ${PROFILE.githubUrl} | LinkedIn ${PROFILE.linkedinUrl} | Email ${PROFILE.email} ${PROFILE.phone ? `| Phone ${PROFILE.phone}` : ""}`,
      `Skills: ${TECH_CATEGORIES.map((c) => `${c.label}: ${c.items.map((i) => `${i.name} (${i.tag})`).join(", ")}`).join(" | ")}`,
    ].join("\n"),
  };

  const experienceChunks: KnowledgeChunk[] = EXPERIENCE_ITEMS.map((e, i) => ({
    id: `exp-${e.id || i}`,
    title: `${e.company} (${e.role})`,
    href: e.caseStudyHref ?? "/#experience",
    content: [
      `${e.role} at ${e.company} (${e.period}, ${e.location}, ${e.industry})`,
      `Summary: ${e.summary}`,
      e.caseStudyHref ? `Case Study: ${e.caseStudyHref}` : "",
      e.repoUrl ? `Repo: ${e.repoUrl}` : "",
      e.metrics.length > 0
        ? `Metrics: ${e.metrics.map((m) => `${m.label}: ${m.value}`).join(", ")}`
        : "",
      `Tech: ${e.tech.map((t) => t.name).join(", ")}`,
      `Highlights: ${e.highlights.join(" | ")}`,
    ]
      .filter(Boolean)
      .join("\n"),
  }));

  const educationChunks: KnowledgeChunk[] = EDUCATION_ITEMS.map((edu, i) => ({
    id: `edu-${edu.id || i}`,
    title: `${edu.institution} | ${edu.degree}`,
    href: "/#education",
    content: [
      `${edu.degree} at ${edu.institution} (${edu.period}, ${edu.location}, ${edu.distinction})`,
      `Summary: ${edu.summary}`,
      `Tech: ${edu.tech.map((t) => t.name).join(", ")}`,
      `Highlights: ${edu.highlights.join(" | ")}`,
    ]
      .filter(Boolean)
      .join("\n"),
  }));

  const cvChunk: KnowledgeChunk = {
    id: "cv-hub",
    title: "Curriculum Vitae (Data & AI / Full-Stack Software)",
    href: "/#contact",
    content: CV_DOCUMENTS.map(
      (c) =>
        `${c.title} [${c.language}] (${c.focus}, ${c.updated}, PDF: ${c.pdfPath}): ${c.summary} Highlights: ${c.highlights.join(", ")}`
    ).join("\n"),
  };

  const certChunks: KnowledgeChunk[] = CERTIFICATIONS.map((c) => ({
    id: `cert-${c.id}`,
    title: `${c.title} | Certification (${c.issuer})`,
    href: "/#credentials",
    content: [
      `Certification: ${c.title}`,
      `Issuer: ${c.issuer}`,
      `Issued: ${c.issued}`,
      c.credentialId ? `Credential ID: ${c.credentialId}` : "",
      c.credentialUrl ? `Credential URL: ${c.credentialUrl}` : "",
      `Focus: ${c.focus}`,
    ]
      .filter(Boolean)
      .join("\n"),
  }));

  const contactChunk: KnowledgeChunk = {
    id: "contact-information",
    title: "Contact Details & Get in Touch | Email, LinkedIn, Phone, CVs",
    href: "/#contact",
    content: [
      `Contact Details for ${PROFILE.name}:`,
      `Email: ${PROFILE.email}`,
      `LinkedIn: ${PROFILE.linkedinUrl}`,
      `GitHub: ${PROFILE.githubUrl} (@${PROFILE.handle})`,
      PROFILE.phone ? `Phone: ${PROFILE.phone}` : "",
      `Location: ${PROFILE.location}`,
      `Languages: ${PROFILE.languages.join(", ")}`,
      `How to Get in Touch: Use the "Contact Me" button on the portfolio to open the instant messaging modal, send an email directly to ${PROFILE.email}, or connect via LinkedIn.`,
      `CV Access: A downloadable PDF CV is available directly in the Curriculum Vitae section (/#contact).`,
    ].join("\n"),
  };

  return [profileChunk, contactChunk, ...experienceChunks, ...educationChunks, ...projectChunks, cvChunk, ...certChunks];
}

interface IndexedDoc {
  chunk: KnowledgeChunk;
  weightedTf: Map<string, number>;
  weightedLength: number;
}

interface Bm25Index {
  docs: IndexedDoc[];
  docFreq: Map<string, number>;
  avgDocLength: number;
}

let cachedBm25Index: Bm25Index | null = null;

function getBm25Index(): Bm25Index {
  if (cachedBm25Index) {
    return cachedBm25Index;
  }

  const chunks = getKnowledgeChunks();
  const docFreq = new Map<string, number>();
  let totalLength = 0;

  const docs: IndexedDoc[] = chunks.map((chunk) => {
    const titleTokens = tokenize(chunk.title);
    const contentTokens = tokenize(chunk.content);
    const weightedTf = new Map<string, number>();

    for (const token of titleTokens) {
      weightedTf.set(token, (weightedTf.get(token) ?? 0) + TITLE_BOOST);
    }
    for (const token of contentTokens) {
      weightedTf.set(token, (weightedTf.get(token) ?? 0) + 1);
    }

    for (const term of weightedTf.keys()) {
      docFreq.set(term, (docFreq.get(term) ?? 0) + 1);
    }

    const weightedLength = titleTokens.length * TITLE_BOOST + contentTokens.length;
    totalLength += weightedLength;

    return { chunk, weightedTf, weightedLength };
  });

  cachedBm25Index = {
    docs,
    docFreq,
    avgDocLength: docs.length > 0 ? totalLength / docs.length : 1,
  };

  return cachedBm25Index;
}

function bm25TermScore(
  term: string,
  doc: IndexedDoc,
  docCount: number,
  docFreq: Map<string, number>,
  avgDocLength: number
): number {
  const tf = doc.weightedTf.get(term) ?? 0;
  if (tf === 0) return 0;

  const df = docFreq.get(term) ?? 0;
  const idf = Math.log(1 + (docCount - df + 0.5) / (df + 0.5));
  const norm = 1 - BM25_B + BM25_B * (doc.weightedLength / avgDocLength);
  return idf * ((tf * (BM25_K1 + 1)) / (tf + BM25_K1 * norm));
}

/** Cached Okapi BM25 retriever (k1=1.2, b=0.75) with 3.0x title boost for portfolio RAG. */
export function retrieveRelevantChunks(
  query: string,
  limit = 5,
  projectSlug?: string
): KnowledgeChunk[] {
  const { docs, docFreq, avgDocLength } = getBm25Index();
  const pinnedChunk = projectSlug
    ? docs.find((d) => d.chunk.id === `project-${projectSlug}:overview`)?.chunk
    : undefined;

  const baseTerms = Array.from(
    new Set(tokenize(query).filter((t) => !STOP_WORDS.has(t)))
  );

  if (baseTerms.length === 0) {
    if (pinnedChunk) return [pinnedChunk];
    return docs.slice(0, limit).map((d) => d.chunk);
  }

  const expandedSynonyms = new Set<string>();
  for (const term of baseTerms) {
    for (const syn of SYNONYM_MAP.get(term) ?? []) {
      if (!baseTerms.includes(syn)) {
        expandedSynonyms.add(syn);
      }
    }
  }

  const docCount = docs.length;
  const scored = docs
    .filter((doc) => doc.chunk.id !== pinnedChunk?.id)
    .map((doc) => {
      let score = 0;
      for (const term of baseTerms) {
        score += bm25TermScore(term, doc, docCount, docFreq, avgDocLength);
      }
      for (const syn of expandedSynonyms) {
        score += 0.5 * bm25TermScore(syn, doc, docCount, docFreq, avgDocLength);
      }
      return { chunk: doc.chunk, score };
    })
    .filter((entry) => entry.score >= 0.4);

  scored.sort((a, b) => b.score - a.score);

  const remainingSlots = pinnedChunk ? Math.max(0, limit - 1) : limit;
  const topMatches = scored.slice(0, remainingSlots).map((s) => s.chunk);

  return pinnedChunk ? [pinnedChunk, ...topMatches] : topMatches;
}
