import type { Metadata } from "next";
import { JsPlaygroundShell } from "@/features/playground/components/JsPlaygroundShell";

export const metadata: Metadata = {
  title: "JS Playground — SkillForge",
  description: "Write, run, and practice JavaScript directly in a fast, sandboxed browser console.",
};

export default function PlaygroundPage() {
  return <JsPlaygroundShell />;
}
