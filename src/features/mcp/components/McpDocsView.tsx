"use client";

import { Bot, Check, CheckCircle2, Copy, FileCode2, Plug, ShieldAlert, Wrench } from "lucide-react";
import { useState } from "react";
import type { McpToolDefinition } from "../types";

type McpResourceSummary = { uri: string; name: string; description: string; mimeType: string };
type TabKey = "setup" | "tools" | "guide";

type Props = {
  configured: boolean;
  endpointUrl: string;
  tools: McpToolDefinition[];
  resources: McpResourceSummary[];
  specText: string;
  templatesText: string;
};

export function McpDocsView({ configured, endpointUrl, tools, resources, specText, templatesText }: Props) {
  const [tab, setTab] = useState<TabKey>("setup");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const clientConfig = JSON.stringify(
    { mcpServers: { "learning-project": { url: endpointUrl, headers: { Authorization: "Bearer YOUR_MCP_API_KEY" } } } },
    null,
    2,
  );
  const starterPrompt =
    'Use the "learning-project" MCP server: read resource "learning://docs/authoring-guide" and "learning://docs/markdown-templates", call "list_courses", then design and publish a complete Beginner course on TypeScript Fundamentals with 1 Workshop (3 steps), 1 Lab, 1 Quiz (5 questions), and 1 Practice Drill (code + predict) using "create_full_course".';

  async function copyText(key: string, text: string) {
    await navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 1800);
  }

  const tabs = [
    { key: "setup" as const, label: "Quick Setup & Config", icon: Plug },
    { key: "tools" as const, label: `Tools (${tools.length}) & Resources (${resources.length})`, icon: Wrench },
    { key: "guide" as const, label: "Embedded Spec & Templates", icon: FileCode2 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-black text-ink">
            <Bot className="h-6 w-6 text-gold" aria-hidden="true" /> MCP Agent Connector & Guide
          </h1>
          <p className="mt-1 text-sm text-ink-muted">
            Connect Antigravity, Cursor, Claude, or Windsurf to design and publish full courses straight to Neon DB.
          </p>
        </div>
        <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${configured ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning"}`}>
          {configured ? <CheckCircle2 className="h-3.5 w-3.5" /> : <ShieldAlert className="h-3.5 w-3.5" />}
          {configured ? "MCP_API_KEY Configured" : "Set MCP_API_KEY in .env"}
        </span>
      </div>

      <div className="flex flex-wrap gap-2 border-b border-line pb-3">
        {tabs.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-bold transition ${tab === key ? "bg-gold text-white shadow-sm" : "border border-line bg-surface-secondary text-ink-muted hover:text-ink"}`}
          >
            <Icon className="h-3.5 w-3.5" aria-hidden="true" /> {label}
          </button>
        ))}
      </div>

      {tab === "setup" && (
        <div className="grid gap-5 lg:grid-cols-2">
          <section className="space-y-3 rounded-xl border border-line bg-surface-secondary p-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-black text-ink">1. Paste into Agent MCP Config</h2>
              <button type="button" onClick={() => copyText("config", clientConfig)} className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-2.5 py-1 text-xs font-bold text-ink hover:border-link">
                {copiedKey === "config" ? <Check className="h-3.5 w-3.5 text-success" /> : <Copy className="h-3.5 w-3.5" />}
                {copiedKey === "config" ? "Copied" : "Copy JSON"}
              </button>
            </div>
            <p className="text-xs text-ink-muted">
              Set <code className="rounded bg-surface px-1.5 py-0.5 font-mono">MCP_API_KEY</code> (16+ chars) in <code className="rounded bg-surface px-1.5 py-0.5 font-mono">.env</code> and restart the server.
            </p>
            <pre className="overflow-x-auto rounded-lg border border-line bg-surface p-3 font-mono text-xs text-ink">{clientConfig}</pre>
          </section>

          <section className="space-y-3 rounded-xl border border-line bg-surface-secondary p-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-black text-ink">2. Ready-to-Use Agent Prompt</h2>
              <button type="button" onClick={() => copyText("prompt", starterPrompt)} className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-2.5 py-1 text-xs font-bold text-ink hover:border-link">
                {copiedKey === "prompt" ? <Check className="h-3.5 w-3.5 text-success" /> : <Copy className="h-3.5 w-3.5" />}
                {copiedKey === "prompt" ? "Copied" : "Copy Prompt"}
              </button>
            </div>
            <p className="text-xs text-ink-muted">
              Connected agents also receive automatic workflow instructions on <code className="font-mono">initialize</code>.
            </p>
            <pre className="whitespace-pre-wrap rounded-lg border border-line bg-surface p-3 font-mono text-xs text-ink">{starterPrompt}</pre>
          </section>
        </div>
      )}

      {tab === "tools" && (
        <div className="grid gap-5 lg:grid-cols-2">
          <section className="space-y-3 rounded-xl border border-line bg-surface-secondary p-5">
            <h2 className="text-sm font-black text-ink">MCP Tools ({tools.length})</h2>
            <ul className="space-y-2.5">
              {tools.map((tool) => (
                <li key={tool.name} className="rounded-lg border border-line bg-surface p-3">
                  <p className="font-mono text-xs font-bold text-link">{tool.name}</p>
                  <p className="mt-1 text-xs text-ink-muted">{tool.description}</p>
                </li>
              ))}
            </ul>
          </section>
          <section className="space-y-3 rounded-xl border border-line bg-surface-secondary p-5">
            <h2 className="text-sm font-black text-ink">Embedded MCP Resources ({resources.length})</h2>
            <ul className="space-y-2.5">
              {resources.map((res) => (
                <li key={res.uri} className="rounded-lg border border-line bg-surface p-3">
                  <p className="font-mono text-xs font-bold text-ink">{res.uri}</p>
                  <p className="mt-0.5 text-xs font-semibold text-link">{res.name}</p>
                  <p className="mt-1 text-xs text-ink-muted">{res.description}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      )}

      {tab === "guide" && (
        <div className="space-y-5">
          <section className="space-y-2 rounded-xl border border-line bg-surface-secondary p-5">
            <h2 className="text-sm font-black text-ink">Agent Authoring Spec (get_authoring_spec)</h2>
            <pre className="max-h-80 overflow-auto whitespace-pre-wrap rounded-lg border border-line bg-surface p-3 font-mono text-xs text-ink">{specText}</pre>
          </section>
          <section className="space-y-2 rounded-xl border border-line bg-surface-secondary p-5">
            <h2 className="text-sm font-black text-ink">Verified Templates (learning://docs/markdown-templates)</h2>
            <pre className="max-h-96 overflow-auto whitespace-pre-wrap rounded-lg border border-line bg-surface p-3 font-mono text-xs text-ink">{templatesText}</pre>
          </section>
        </div>
      )}
    </div>
  );
}
