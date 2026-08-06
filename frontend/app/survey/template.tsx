"use client";

import { ReactNode, useEffect, useState } from "react";

const STORAGE_KEY = "customer-discovery-survey-answers";

function collectVisibleAnswers(): Record<string, unknown> {
  const visiblePanel = document.querySelector<HTMLElement>("form [data-required-field], form [data-required-group], form [data-percentage-group]")?.closest("section");
  const root = visiblePanel ?? document.querySelector("form");
  if (!root) return {};

  const answers: Record<string, unknown> = {};
  const fields = Array.from(
    root.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>(
      "input, textarea, select",
    ),
  );

  for (const field of fields) {
    if (field instanceof HTMLInputElement && field.type === "checkbox") {
      if (!field.checked || !field.name) continue;
      const existing = answers[field.name];
      answers[field.name] = Array.isArray(existing)
        ? [...existing, field.value]
        : [field.value];
      continue;
    }

    if (
      field instanceof HTMLInputElement &&
      field.type === "number" &&
      field.getAttribute("aria-label")?.endsWith(" percentage")
    ) {
      const label = field.getAttribute("aria-label")!.replace(/ percentage$/, "");
      const percentageKey = root.querySelector("input[name='sectors']")
        ? "sectorPercentages"
        : "stagePercentages";
      const percentages = (answers[percentageKey] as Record<string, number> | undefined) ?? {};
      percentages[label] = Number(field.value);
      answers[percentageKey] = percentages;
      continue;
    }

    if (field.name) answers[field.name] = field.value;
  }

  return answers;
}

function readSavedAnswers(): Record<string, unknown> {
  try {
    return JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "{}") as Record<string, unknown>;
  } catch {
    return {};
  }
}

function saveAnswers(next: Record<string, unknown>) {
  sessionStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({ ...readSavedAnswers(), ...next }),
  );
}

export default function SurveyTemplate({ children }: { children: ReactNode }) {
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    function handleClick(event: MouseEvent) {
      const button = (event.target as HTMLElement | null)?.closest("button");
      if (!button) return;
      if (button.textContent?.trim() === "Next") {
        saveAnswers(collectVisibleAnswers());
      }
    }

    async function handleSubmit(event: Event) {
      const form = event.target as HTMLFormElement | null;
      if (!form?.matches("form")) return;

      event.preventDefault();
      event.stopPropagation();
      if (saving) return;

      const payload = {
        ...readSavedAnswers(),
        ...collectVisibleAnswers(),
      };

      setSaving(true);
      setError("");

      try {
        const response = await fetch("/api/survey", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        if (!response.ok) {
          const result = await response.json().catch(() => null);
          throw new Error(result?.error || "Could not save the survey response.");
        }

        sessionStorage.removeItem(STORAGE_KEY);
        setSubmitted(true);
      } catch (submissionError) {
        setError(
          submissionError instanceof Error
            ? submissionError.message
            : "Could not save the survey response. Please try again.",
        );
      } finally {
        setSaving(false);
      }
    }

    document.addEventListener("click", handleClick, true);
    document.addEventListener("submit", handleSubmit, true);
    return () => {
      document.removeEventListener("click", handleClick, true);
      document.removeEventListener("submit", handleSubmit, true);
    };
  }, [saving]);

  if (submitted) {
    return (
      <main className="min-h-screen bg-slate-50 px-4 py-16 text-slate-900">
        <div className="mx-auto max-w-2xl rounded-3xl bg-white p-10 text-center shadow-sm">
          <h1 className="text-3xl font-bold">Thank you</h1>
          <p className="mt-4 text-slate-600">Your response was saved successfully.</p>
        </div>
      </main>
    );
  }

  return (
    <>
      {children}
      {(saving || error) && (
        <div className="fixed inset-x-4 bottom-28 z-50 mx-auto max-w-2xl rounded-xl bg-white p-4 text-center shadow-lg">
          {saving ? (
            <p className="font-semibold text-slate-700">Saving your response…</p>
          ) : (
            <p className="font-semibold text-red-700">{error}</p>
          )}
        </div>
      )}
    </>
  );
}
