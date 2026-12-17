import { NextResponse } from "next/server";
import { CERTIFICATIONS, CV_DOCUMENTS, PROFILE } from "@/data/profile";
import { ALL_PROJECTS, getProjectBySlug } from "@/data/projects";
import { retrieveRelevantChunks } from "@/lib/knowledge-base";

const MCP_TOOLS = [
  {
    name: "search_portfolio_kb",
    description:
      "Search the verified portfolio knowledge base (indexed READMEs, experience, CVs, and certifications).",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Search query about the portfolio owner's work" },
        projectSlug: { type: "string", description: "Optional project slug filter" },
      },
      required: ["query"],
    },
  },
  {
    name: "get_project_details",
    description: "Get full verified architecture, metrics, and overview for a project slug.",
    inputSchema: {
      type: "object",
      properties: {
        slug: { type: "string", description: "Project slug (e.g. agentic-support-router)" },
      },
      required: ["slug"],
    },
  },
  {
    name: "list_certifications_and_cvs",
    description: "List verified certifications, CVs, and spoken languages.",
    inputSchema: { type: "object", properties: {} },
  },
];

/** Read-only MCP (Model Context Protocol) JSON-RPC 2.0 endpoint backed strictly by the portfolio KB. */
export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      jsonrpc?: string;
      id?: string | number | null;
      method?: string;
      params?: Record<string, unknown>;
    };

    const id = body.id ?? null;

    if (body.method === "initialize") {
      return NextResponse.json({
        jsonrpc: "2.0",
        id,
        result: {
          protocolVersion: "2024-11-05",
          serverInfo: { name: "portfolio-mcp", version: "1.0.0" },
          capabilities: { tools: {} },
        },
      });
    }

    if (body.method === "tools/list") {
      return NextResponse.json({
        jsonrpc: "2.0",
        id,
        result: { tools: MCP_TOOLS },
      });
    }

    if (body.method === "tools/call") {
      const name = String(body.params?.name ?? "");
      const args = (body.params?.arguments ?? {}) as Record<string, unknown>;

      if (name === "search_portfolio_kb") {
        const query = String(args.query ?? "").trim().slice(0, 300);
        const projectSlug =
          typeof args.projectSlug === "string" ? args.projectSlug : undefined;
        const chunks = retrieveRelevantChunks(query, 5, projectSlug);
        return NextResponse.json({
          jsonrpc: "2.0",
          id,
          result: {
            content: [{ type: "text", text: JSON.stringify(chunks, null, 2) }],
          },
        });
      }

      if (name === "get_project_details") {
        const slug = String(args.slug ?? "").trim();
        const project = getProjectBySlug(slug);
        return NextResponse.json({
          jsonrpc: "2.0",
          id,
          result: {
            content: [
              {
                type: "text",
                text: project
                  ? JSON.stringify(
                      {
                        title: project.title,
                        subtitle: project.subtitle,
                        category: project.category,
                        repoUrl: project.repoUrl,
                        overview: project.overview,
                        metrics: project.metrics,
                        architectureSummary: project.architectureSummary,
                        tags: project.tags,
                      },
                      null,
                      2,
                    )
                  : `Project '${slug}' not found. Available slugs: ${ALL_PROJECTS.map((p) => p.slug).join(", ")}`,
              },
            ],
          },
        });
      }

      if (name === "list_certifications_and_cvs") {
        return NextResponse.json({
          jsonrpc: "2.0",
          id,
          result: {
            content: [
              {
                type: "text",
                text: JSON.stringify(
                  {
                    certifications: CERTIFICATIONS,
                    cvs: CV_DOCUMENTS,
                    languages: PROFILE.languages,
                  },
                  null,
                  2,
                ),
              },
            ],
          },
        });
      }

      return NextResponse.json(
        {
          jsonrpc: "2.0",
          id,
          error: { code: -32601, message: `Unknown tool: ${name}` },
        },
        { status: 400 },
      );
    }

    return NextResponse.json(
      {
        jsonrpc: "2.0",
        id,
        error: { code: -32601, message: `Unsupported method: ${body.method}` },
      },
      { status: 400 },
    );
  } catch {
    return NextResponse.json(
      { jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } },
      { status: 400 },
    );
  }
}
