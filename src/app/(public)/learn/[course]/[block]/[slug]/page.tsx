import { notFound } from "next/navigation";
import {
  getPublishedCurriculumItem,
  getPublishedCurriculumTree,
} from "@/features/curriculum/services/curriculumRepo";
import { PracticeRunner } from "@/features/practice/components/PracticeRunner";
import { QuizRunner } from "@/features/quiz/components/QuizRunner";
import { WorkspaceShell } from "@/features/workspace/components/WorkspaceShell";
import type { NextItemLink, StepNavItem } from "@/features/workspace/types";

export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{ course: string; block: string; slug: string }>;
};

async function getBlockNavContext(
  courseSlug: string,
  blockSlug: string,
  itemSlug: string,
): Promise<{ nextItem: NextItemLink; blockSteps: StepNavItem[] }> {
  const tree = await getPublishedCurriculumTree();
  const course = tree.find((c) => c.slug === courseSlug);
  const block = course?.blocks.find((b) => b.slug === blockSlug);
  if (!block) return { nextItem: null, blockSteps: [] };

  const blockSteps: StepNavItem[] = block.items.map((i) => ({
    id: i.id,
    slug: i.slug,
    title: i.title,
    order: i.order,
  }));

  const idx = block.items.findIndex((i) => i.slug === itemSlug);
  const nextInBlock = idx >= 0 ? block.items[idx + 1] : undefined;
  if (nextInBlock) {
    return {
      nextItem: { href: `/learn/${courseSlug}/${blockSlug}/${nextInBlock.slug}`, title: nextInBlock.title },
      blockSteps,
    };
  }

  const bIdx = course?.blocks.findIndex((b) => b.slug === blockSlug) ?? -1;
  const nextBlock = bIdx >= 0 ? course?.blocks[bIdx + 1] : undefined;
  const firstNext = nextBlock?.items[0];
  return {
    nextItem: nextBlock && firstNext ? { href: `/learn/${courseSlug}/${nextBlock.slug}/${firstNext.slug}`, title: firstNext.title } : null,
    blockSteps,
  };
}

export default async function CurriculumItemPage({ params }: PageProps) {
  const { course, block, slug } = await params;
  const item = await getPublishedCurriculumItem(course, block, slug);
  if (!item) notFound();

  const { nextItem, blockSteps } = await getBlockNavContext(course, block, slug);

  if (item.type === "quiz") {
    return <QuizRunner courseSlug={course} blockSlug={block} quiz={item} nextItem={nextItem} />;
  }

  if (item.type === "practice") {
    return <PracticeRunner courseSlug={course} blockSlug={block} practice={item} nextItem={nextItem} />;
  }

  return (
    <WorkspaceShell
      courseSlug={course}
      blockSlug={block}
      challenge={item}
      nextItem={nextItem}
      blockSteps={blockSteps}
    />
  );
}
