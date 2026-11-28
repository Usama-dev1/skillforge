"use client";

import { useState } from "react";
import { faqItems } from "../data/landingData";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section className="fcc-section bg-surface-secondary">
      <div className="fcc-container-narrow">
        <header className="text-center mb-10">
          <h2 className="text-2xl font-black text-ink">
            Frequently asked questions
          </h2>
        </header>

        <dl className="flex flex-col gap-4">
          {faqItems.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="fcc-card overflow-hidden">
                <dt>
                  <button
                    onClick={() => toggle(item.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 p-4 text-left font-bold text-ink hover:bg-surface-tertiary transition-colors"
                  >
                    <span>{item.question}</span>
                    <span
                      aria-hidden="true"
                      className={`flex-shrink-0 text-ink-muted transition-transform ${isOpen ? "rotate-180" : ""}`}
                    >
                      ▾
                    </span>
                  </button>
                </dt>
                {isOpen && (
                  <dd className="border-t border-line px-4 pb-4 pt-3 text-sm text-ink-muted">
                    {item.answer}
                  </dd>
                )}
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}