"use client";

import { FormEvent, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

type SurveyData = {
  role: string;
  companySize: string;
  country: string;
  drawingFrequency: string;
  drawingFormats: string[];
  monthlyHours: string;
  challenges: string[];
  software: string[];
  valueScore: string;
  earlyAccess: string;
  email: string;
  comments: string;
  consentToContact: boolean;
};

const initialData: SurveyData = {
  role: "",
  companySize: "",
  country: "",
  drawingFrequency: "",
  drawingFormats: [],
  monthlyHours: "",
  challenges: [],
  software: [],
  valueScore: "",
  earlyAccess: "",
  email: "",
  comments: "",
  consentToContact: false,
};

const steps = ["About you", "Current process", "Challenges", "Interest"];

export default function SurveyForm() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [data, setData] = useState<SurveyData>(initialData);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const progress = useMemo(() => ((step + 1) / steps.length) * 100, [step]);

  function toggleList(field: "drawingFormats" | "challenges" | "software", value: string) {
    setData((current) => ({
      ...current,
      [field]: current[field].includes(value)
        ? current[field].filter((item) => item !== value)
        : [...current[field], value],
    }));
  }

  function validateCurrentStep() {
    if (step === 0 && (!data.role || !data.companySize || !data.country.trim())) {
      return "Please answer all required questions on this page.";
    }
    if (step === 1 && (!data.drawingFrequency || data.drawingFormats.length === 0 || !data.monthlyHours)) {
      return "Please answer all required questions on this page.";
    }
    if (step === 2 && (data.challenges.length === 0 || data.software.length === 0)) {
      return "Please select at least one challenge and one software option.";
    }
    if (step === 3 && (!data.valueScore || !data.earlyAccess)) {
      return "Please answer the required questions before submitting.";
    }
    if (data.email && !/^\S+@\S+\.\S+$/.test(data.email)) {
      return "Please enter a valid email address.";
    }
    return "";
  }

  function nextStep() {
    const message = validateCurrentStep();
    if (message) {
      setError(message);
      return;
    }
    setError("");
    setStep((current) => Math.min(current + 1, steps.length - 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function submitSurvey(event: FormEvent) {
    event.preventDefault();
    const message = validateCurrentStep();
    if (message) {
      setError(message);
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      const response = await fetch("/api/responses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to submit the survey.");
      router.push("/thank-you");
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : "Unable to submit the survey.");
    } finally {
      setSubmitting(false);
    }
  }

  const options = (field: "drawingFormats" | "challenges" | "software", values: string[]) => (
    <div className="grid gap-3 sm:grid-cols-2">
      {values.map((value) => (
        <label key={value} className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 hover:border-blue-400">
          <input
            type="checkbox"
            checked={data[field].includes(value)}
            onChange={() => toggleList(field, value)}
            className="h-4 w-4"
          />
          <span>{value}</span>
        </label>
      ))}
    </div>
  );

  return (
    <form onSubmit={submitSurvey} className="mx-auto max-w-3xl rounded-3xl bg-white p-6 shadow-xl shadow-slate-200/60 sm:p-10">
      <div className="mb-8">
        <div className="mb-3 flex items-center justify-between text-sm font-medium text-slate-600">
          <span>{steps[step]}</span>
          <span>Step {step + 1} of {steps.length}</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-slate-200">
          <div className="h-full rounded-full bg-blue-600 transition-all" style={{ width: `${progress}%` }} />
        </div>
      </div>

      {step === 0 && (
        <div className="space-y-6">
          <Field label="What best describes your role?" required>
            <select value={data.role} onChange={(e) => setData({ ...data, role: e.target.value })} className="input">
              <option value="">Select a role</option>
              {["Structural Engineer", "Civil Engineer", "Architect", "BIM Specialist", "CAD Drafter", "Project Manager", "Other"].map((item) => <option key={item}>{item}</option>)}
            </select>
          </Field>
          <Field label="Company size" required>
            <select value={data.companySize} onChange={(e) => setData({ ...data, companySize: e.target.value })} className="input">
              <option value="">Select company size</option>
              {["1–10", "11–50", "51–250", "251–1,000", "1,000+"].map((item) => <option key={item}>{item}</option>)}
            </select>
          </Field>
          <Field label="Country" required>
            <input value={data.country} onChange={(e) => setData({ ...data, country: e.target.value })} className="input" placeholder="Canada" />
          </Field>
        </div>
      )}

      {step === 1 && (
        <div className="space-y-6">
          <Field label="How often do you work with historical or scanned drawings?" required>
            <select value={data.drawingFrequency} onChange={(e) => setData({ ...data, drawingFrequency: e.target.value })} className="input">
              <option value="">Select frequency</option>
              {["Never", "Occasionally", "Monthly", "Weekly", "Daily"].map((item) => <option key={item}>{item}</option>)}
            </select>
          </Field>
          <Field label="Which formats do you receive?" required>
            {options("drawingFormats", ["PDF", "Scanned image", "Paper drawing", "CAD", "BIM", "Other"])}
          </Field>
          <Field label="Approximately how many hours per month are spent recreating or cleaning drawings?" required>
            <select value={data.monthlyHours} onChange={(e) => setData({ ...data, monthlyHours: e.target.value })} className="input">
              <option value="">Select an estimate</option>
              {["Less than 5", "5–20", "21–50", "51–100", "More than 100", "Not sure"].map((item) => <option key={item}>{item}</option>)}
            </select>
          </Field>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-6">
          <Field label="What are the biggest challenges?" required>
            {options("challenges", ["Manual tracing", "Poor scan quality", "Missing dimensions", "Time-consuming workflow", "Human error", "Inconsistent standards", "Other"])}
          </Field>
          <Field label="Which software do you currently use?" required>
            {options("software", ["AutoCAD", "Revit", "Civil 3D", "MicroStation", "Tekla", "Bluebeam", "Other"])}
          </Field>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-6">
          <Field label="How valuable would AI-assisted CAD/BIM reconstruction be to your team?" required>
            <div className="grid grid-cols-5 gap-2">
              {["1", "2", "3", "4", "5"].map((value) => (
                <label key={value} className={`cursor-pointer rounded-xl border p-4 text-center ${data.valueScore === value ? "border-blue-600 bg-blue-50" : "border-slate-200"}`}>
                  <input type="radio" name="valueScore" value={value} checked={data.valueScore === value} onChange={(e) => setData({ ...data, valueScore: e.target.value })} className="sr-only" />
                  <span className="font-semibold">{value}</span>
                </label>
              ))}
            </div>
            <div className="flex justify-between text-xs text-slate-500"><span>Not valuable</span><span>Extremely valuable</span></div>
          </Field>
          <Field label="Would you like to be considered for early access?" required>
            <select value={data.earlyAccess} onChange={(e) => setData({ ...data, earlyAccess: e.target.value })} className="input">
              <option value="">Select an answer</option>
              <option>Yes</option><option>No</option><option>Maybe</option>
            </select>
          </Field>
          <Field label="Email (optional)">
            <input type="email" value={data.email} onChange={(e) => setData({ ...data, email: e.target.value })} className="input" placeholder="name@company.com" />
          </Field>
          <Field label="Anything else you would like us to know?">
            <textarea value={data.comments} onChange={(e) => setData({ ...data, comments: e.target.value })} className="input min-h-28" maxLength={1500} />
          </Field>
          <label className="flex items-start gap-3 text-sm text-slate-600">
            <input type="checkbox" checked={data.consentToContact} onChange={(e) => setData({ ...data, consentToContact: e.target.checked })} className="mt-1 h-4 w-4" />
            I consent to being contacted about a follow-up interview or early access. Providing an email is optional.
          </label>
        </div>
      )}

      {error && <p role="alert" className="mt-6 rounded-xl bg-red-50 p-4 text-sm text-red-700">{error}</p>}

      <div className="mt-8 flex items-center justify-between gap-4">
        <button type="button" onClick={() => setStep((current) => Math.max(0, current - 1))} disabled={step === 0 || submitting} className="rounded-xl px-5 py-3 font-semibold text-slate-600 disabled:opacity-40">Back</button>
        {step < steps.length - 1 ? (
          <button type="button" onClick={nextStep} className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700">Continue</button>
        ) : (
          <button type="submit" disabled={submitting} className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-60">{submitting ? "Submitting…" : "Submit survey"}</button>
        )}
      </div>
    </form>
  );
}

function Field({ label, required = false, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <fieldset className="space-y-3">
      <legend className="text-base font-semibold text-slate-900">{label}{required && <span className="ml-1 text-red-500">*</span>}</legend>
      {children}
    </fieldset>
  );
}
