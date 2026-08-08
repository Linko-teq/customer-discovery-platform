"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const STORAGE_KEY = "linkoteq-discovery-survey";

type StoredAnswers = Record<string, unknown>;

function readStored(): StoredAnswers {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function addValue(target: StoredAnswers, name: string, value: string) {
  const current = target[name];
  if (current === undefined) target[name] = value;
  else if (Array.isArray(current)) target[name] = [...current, value];
  else target[name] = [current, value];
}

function captureCurrentStep() {
  const form = document.querySelector<HTMLFormElement>("form");
  if (!form) return readStored();

  const next: StoredAnswers = { ...readStored() };
  const elements = form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>("input, textarea, select");

  elements.forEach((field) => {
    if (field instanceof HTMLInputElement && (field.type === "checkbox" || field.type === "radio")) {
      if (!field.checked || !field.name) return;
      if (field.type === "checkbox") {
        const existing = next[field.name];
        const values = Array.isArray(existing) ? existing.filter((item) => typeof item === "string") : [];
        if (!values.includes(field.value)) values.push(field.value);
        next[field.name] = values;
      } else {
        next[field.name] = field.value;
      }
      return;
    }

    if (!field.name) {
      if (field instanceof HTMLInputElement && field.type === "number" && field.getAttribute("aria-label")?.endsWith(" percentage")) {
        const wrapper = field.closest(".rounded-xl");
        const checkbox = wrapper?.querySelector<HTMLInputElement>('input[type="checkbox"][name]');
        if (checkbox?.name && checkbox.value) {
          const key = `${checkbox.name}Percentages`;
          const current = typeof next[key] === "object" && next[key] && !Array.isArray(next[key]) ? { ...(next[key] as Record<string, number>) } : {};
          current[checkbox.value] = Number(field.value || 0);
          next[key] = current;
        }
      }
      return;
    }

    next[field.name] = field.value;
  });

  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return next;
}

export default function SurveyPersistenceBridge() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname !== "/survey") return;

    const clickHandler = (event: MouseEvent) => {
      const button = (event.target as HTMLElement | null)?.closest("button");
      if (!button) return;
      const text = button.textContent?.trim().toLowerCase() || "";
      if (text === "next" || text === "back") captureCurrentStep();
    };

    const submitHandler = async (event: SubmitEvent) => {
      const form = event.target as HTMLFormElement | null;
      if (!form) return;

      event.preventDefault();
      event.stopImmediatePropagation();

      const submitButton = form.querySelector<HTMLButtonElement>('button[type="submit"]');
      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = "Submitting…";
      }

      const response = captureCurrentStep();

      try {
        const result = await fetch("/api/responses", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ response }),
        });
        const payload = await result.json().catch(() => ({}));
        if (!result.ok) throw new Error(payload.error || "Unable to save your response.");
        sessionStorage.removeItem(STORAGE_KEY);
        window.location.assign("/thank-you");
      } catch (error) {
        const message = error instanceof Error ? error.message : "Unable to save your response.";
        const existing = form.querySelector<HTMLElement>("[data-storage-error]");
        const alert = existing || document.createElement("p");
        alert.setAttribute("data-storage-error", "true");
        alert.setAttribute("role", "alert");
        alert.className = "mt-4 rounded-xl bg-red-50 p-4 text-sm font-medium text-red-700";
        alert.textContent = message;
        if (!existing) form.appendChild(alert);
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.textContent = "Submit survey";
        }
      }
    };

    document.addEventListener("click", clickHandler, true);
    document.addEventListener("submit", submitHandler, true);
    return () => {
      document.removeEventListener("click", clickHandler, true);
      document.removeEventListener("submit", submitHandler, true);
    };
  }, [pathname]);

  return null;
}
