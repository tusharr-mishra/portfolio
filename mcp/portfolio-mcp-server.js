#!/usr/bin/env node
/**
 * Model Context Protocol (MCP) stdio server for Tushar Mishra's Portfolio.
 * Implements JSON-RPC 2.0 initialization, tools/list, and tools/call so any
 * MCP-compatible AI client can query verified projects, research, and profile data.
 */
import readline from "node:readline";
import { PROFILE, EXPERIENCE } from "../src/data/profile.js";
import { PROJECTS } from "../src/data/projects.js";
import { RESEARCH } from "../src/data/research.js";
import { SKILLS, LEADERSHIP, CERTIFICATIONS } from "../src/data/skills.js";

const TOOLS = [
  {
    name: "get_profile",
    description: "Returns Tushar Mishra's verified academic profile, bio, metrics, and public social links (no phone number).",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "list_projects",
    description: "Lists engineering projects with live URLs, GitHub repositories, metrics, and XYZ-formatted impact highlights.",
    inputSchema: {
      type: "object",
      properties: {
        category: {
          type: "string",
          description: "Optional filter: AI Security, Full-Stack, or ML / Research",
        },
      },
    },
  },
  {
    name: "get_project_details",
    description: "Returns complete architectural and engineering details for a single project by id.",
    inputSchema: {
      type: "object",
      properties: { id: { type: "string", description: "Project id (e.g. malintent, athithibandhu, parksphere)" } },
      required: ["id"],
    },
  },
  {
    name: "list_research",
    description: "Returns Tushar Mishra's research papers, manuscripts, and technical studies.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "list_skills",
    description: "Returns categorized technical skills, experience, leadership roles, and certifications.",
    inputSchema: { type: "object", properties: {} },
  },
];

function respond(id, result) {
  process.stdout.write(JSON.stringify({ jsonrpc: "2.0", id, result }) + "\n");
}

function respondError(id, code, message) {
  process.stdout.write(
    JSON.stringify({ jsonrpc: "2.0", id, error: { code, message } }) + "\n"
  );
}

function callTool(name, args = {}) {
  switch (name) {
    case "get_profile":
      return { profile: PROFILE, experience: EXPERIENCE };
    case "list_projects": {
      const list = args.category
        ? PROJECTS.filter((p) => p.category.toLowerCase() === args.category.toLowerCase())
        : PROJECTS;
      return { count: list.length, projects: list };
    }
    case "get_project_details": {
      const found = PROJECTS.find((p) => p.id === args.id);
      if (!found) throw new Error(`Project not found: ${args.id}`);
      return found;
    }
    case "list_research":
      return { papers: RESEARCH };
    case "list_skills":
      return { skills: SKILLS, leadership: LEADERSHIP, certifications: CERTIFICATIONS };
    default:
      throw new Error(`Unknown tool: ${name}`);
  }
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });

rl.on("line", (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;

  let msg;
  try {
    msg = JSON.parse(trimmed);
  } catch {
    return;
  }

  const { id, method, params } = msg;

  if (method === "initialize") {
    respond(id, {
      protocolVersion: "2024-11-05",
      capabilities: { tools: {} },
      serverInfo: { name: "tusharr-mishra-portfolio-mcp", version: "1.0.0" },
    });
  } else if (method === "notifications/initialized") {
    // No response required for notifications
  } else if (method === "tools/list") {
    respond(id, { tools: TOOLS });
  } else if (method === "tools/call") {
    try {
      const data = callTool(params?.name, params?.arguments);
      respond(id, {
        content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
      });
    } catch (err) {
      respondError(id, -32602, err.message);
    }
  } else if (id !== undefined) {
    respondError(id, -32601, `Method not found: ${method}`);
  }
});
