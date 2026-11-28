"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Columns2, Eye, FileCode, Save, Wrench } from "lucide-react";
import { useEffect, useState } from "react";
import { ErrorMessage } from "@/components/feedback/ErrorMessage";
import { Loader } from "@/components/feedback/Loader";
import { LearningMarkdown } from "@/features/curriculum/components/LearningMarkdown";
import { extractCharts, extractDiagrams, extractWorkedExamples, stripVisualFences } from "@/features/curriculum/services/parseLearningBlocks";
import { useAdminItem, useAdminMutations } from "../hooks/useAdmin";
import { ChallengeBuilder } from "./ChallengeBuilder";
import { MarkdownSnippetBar } from "./MarkdownSnippetBar";
import { PracticeBuilder } from "./PracticeBuilder";
import { QuizBuilder } from "./QuizBuilder";

type ItemStudioProps = {
  itemId?: string;
  blockId?: string;
  defaultType?: "workshop" | "lab" | "quiz" | "practice";
};

export function ItemStudio({ itemId, blockId, defaultType = "workshop" }: ItemStudioProps) {
  const router = useRouter();
  const itemQuery = useAdminItem(itemId ?? "");
  const mut = useAdminMutations();
  const [mode, setMode] = useState<"builder" | "split" | "markdown" | "preview">(itemId ? "split" : "builder");
  const [slug, setSlug] = useState("step-01");
  const [title, setTitle] = useState("New Curriculum Item");
  const [type, setType] = useState<"workshop" | "lab" | "quiz" | "practice">(defaultType);
  const [order, setOrder] = useState(1);
  const [difficulty, setDifficulty] = useState<"beginner" | "intermediate" | "advanced">("beginner");
  const [estimatedMinutes, setEstimatedMinutes] = useState(10);
  const [status, setStatus] = useState<"draft" | "published">("published");
  const [markdown, setMarkdown] = useState("");
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!itemQuery.data) return;
    setSlug(itemQuery.data.slug);
    setTitle(itemQuery.data.title);
    setType(itemQuery.data.type);
    setOrder(itemQuery.data.order);
    setDifficulty(itemQuery.data.difficulty as "beginner" | "intermediate" | "advanced");
    setEstimatedMinutes(itemQuery.data.estimatedMinutes);
    setStatus(itemQuery.data.status);
    setMarkdown(itemQuery.data.markdown);
  }, [itemQuery.data]);

  if (itemId && itemQuery.isLoading) return <Loader label="Loading item studio..." />;
  if (itemId && itemQuery.error) return <ErrorMessage message={itemQuery.error.message} />;

  async function handleSave() {
    setNotice(null);
    if (itemId) {
      await mut.updateItem.mutateAsync({ id: itemId, data: { slug, title, type, order, difficulty, estimatedMinutes, status, markdown } });
      setNotice("Saved changes cleanly.");
      return;
    }
    if (!blockId) return;
    const created = await mut.createItem.mutateAsync({ blockId, slug, title, type, order, difficulty, estimatedMinutes, status, markdown });
    router.push(`/admin/items/${created.id}`);
  }

  const tabs = [
    { id: "builder", label: "Builder", icon: Wrench },
    { id: "split", label: "Split", icon: Columns2 },
    { id: "markdown", label: "Markdown", icon: FileCode },
    { id: "preview", label: "Preview", icon: Eye },
  ] as const;

  const previewNode = (
    <div className="h-full overflow-y-auto rounded-xl border border-line bg-surface p-5">
      <LearningMarkdown markdown={stripVisualFences(markdown)} diagrams={extractDiagrams(markdown)} charts={extractCharts(markdown)} examples={extractWorkedExamples(markdown)} />
    </div>
  );

  return (
    <div className="space-y-5">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link href="/admin/items" className="text-xs font-bold text-link hover:underline">← All Content Items</Link>
          <h1 className="mt-0.5 text-2xl font-black text-ink">{itemId ? title : `Create ${type}`}</h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex rounded-lg border border-line bg-surface-secondary p-0.5">
            {tabs.map((t) => {
              const Icon = t.icon;
              return (
                <button key={t.id} type="button" onClick={() => setMode(t.id)} className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-bold ${mode === t.id ? "bg-gold text-white" : "text-ink-muted hover:text-ink"}`}>
                  <Icon className="h-3.5 w-3.5" /> {t.label}
                </button>
              );
            })}
          </div>
          <button type="button" onClick={handleSave} disabled={mut.createItem.isPending || mut.updateItem.isPending} className="fcc-btn-primary inline-flex items-center gap-1.5 rounded-lg px-4 py-1.5 text-xs font-bold">
            <Save className="h-3.5 w-3.5" /> Save Item
          </button>
        </div>
      </header>

      <div className="grid gap-2.5 rounded-xl border border-line bg-surface-secondary p-3 sm:grid-cols-6">
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" className="sm:col-span-2 rounded-lg border border-line bg-surface px-3 py-1.5 text-xs font-semibold text-ink" />
        <input value={slug} onChange={(e) => setSlug(e.target.value)} placeholder="slug" className="rounded-lg border border-line bg-surface px-3 py-1.5 font-mono text-xs text-ink" />
        <select value={difficulty} onChange={(e) => setDifficulty(e.target.value as "beginner" | "intermediate" | "advanced")} className="rounded-lg border border-line bg-surface px-2 py-1.5 text-xs text-ink">
          <option value="beginner">Beginner</option><option value="intermediate">Intermediate</option><option value="advanced">Advanced</option>
        </select>
        <input type="number" min={1} value={order} onChange={(e) => setOrder(Number(e.target.value))} aria-label="Order" className="rounded-lg border border-line bg-surface px-3 py-1.5 text-xs text-ink" />
        <select value={status} onChange={(e) => setStatus(e.target.value as "draft" | "published")} className="rounded-lg border border-line bg-surface px-2 py-1.5 text-xs font-bold text-ink">
          <option value="published">Published</option><option value="draft">Draft</option>
        </select>
      </div>

      {notice && <p className="rounded-lg border border-success bg-success-bg px-3 py-2 text-xs font-semibold text-success">{notice}</p>}
      {(mut.createItem.error || mut.updateItem.error) && (
        <p className="rounded-lg border border-danger bg-danger-bg px-3 py-2 text-xs text-danger">{(mut.createItem.error ?? mut.updateItem.error)?.message}</p>
      )}

      {mode === "builder" && (
        <div className="rounded-xl border border-line bg-surface-secondary p-5 shadow-sm">
          {(type === "workshop" || type === "lab") && <ChallengeBuilder initialType={type} onGenerated={(m) => { setSlug(m.slug); setTitle(m.title); setMarkdown(m.markdown); setMode("split"); }} />}
          {type === "quiz" && <QuizBuilder onGenerated={(m) => { setSlug(m.slug); setTitle(m.title); setMarkdown(m.markdown); setMode("split"); }} />}
          {type === "practice" && <PracticeBuilder onGenerated={(m) => { setSlug(m.slug); setTitle(m.title); setMarkdown(m.markdown); setMode("split"); }} />}
        </div>
      )}

      {(mode === "markdown" || mode === "split") && (
        <div className="space-y-3">
          <MarkdownSnippetBar onInsert={(snippet) => setMarkdown((prev) => `${prev}${snippet}`)} />
          <div className={`grid gap-4 ${mode === "split" ? "lg:grid-cols-2" : "grid-cols-1"}`}>
            <textarea rows={20} value={markdown} onChange={(e) => setMarkdown(e.target.value)} className="w-full rounded-xl border border-line bg-surface-secondary p-4 font-mono text-xs leading-relaxed text-ink" />
            {mode === "split" && previewNode}
          </div>
        </div>
      )}

      {mode === "preview" && previewNode}
    </div>
  );
}
