"use client";

import { FormEvent, ReactNode, useEffect, useMemo, useRef, useState } from "react";

const disciplines = [
  "Architecture",
  "Structural Engineering",
  "Civil Engineering",
  "Mechanical Engineering",
  "Electrical Engineering",
  "Project Team (Project Coordinator / Project Manager)",
  "Project Engineer (Safety Engineer)",
  "Process Engineering",
  "Architectural Drafter",
  "Structural Drafter",
  "Civil Drafter",
  "Mechanical Drafter",
  "Electrical Drafter",
  "Other",
];

const sectors = [
  "Residential",
  "Commercial",
  "Institutional / Public",
  "Industrial",
  "Mining",
  "Oil & Gas",
  "Transportation",
  "Nuclear",
  "Utilities / Infrastructure",
  "Other",
];

const projectStages = [
  "Feasibility / due diligence",
  "Concept design",
  "Schematic design",
  "Design development",
  "Detailed design",
  "Construction documents",
  "Tender / procurement support",
  "Construction support / field changes",
  "Renovation / retrofit",
  "As-built documentation",
  "Asset operations / maintenance",
];

const existingFormats = [
  "Scanned PDF",
  "Original PDF",
  "Hand Sketch",
  "JPG / PNG / TIFF images",
  "DWG / DXF",
  "Revit / RVT",
  "IFC",
  "MicroStation / DGN",
  "Paper drawings only",
  "Point cloud / laser scan",
  "Other",
];

const automationBarriers = [
  "Poor, incomplete, or inconsistent source information",
  "Lack of drawing or data standards",
  "Too much variation between projects",
  "Accuracy and reliability concerns",
  "Professional liability or regulatory concerns",
  "Need for engineering judgment",
  "Difficulty integrating with current software",
  "Cybersecurity, confidentiality, or data-residency concerns",
  "Cost or unclear return on investment",
  "Limited staff time for training and implementation",
  "Resistance to changing established workflows",
  "Client or owner requirements",
  "Lack of management or IT support",
  "Other",
];

const workflowDelayOptions = [
  "Conceptual design",
  "Preliminary calculations",
  "Detailed design drawings",
  "Detailed calculations",
  "Model review",
  "Quality control",
  "Shop drawing review",
  "Vendor document review",
  "Construction support",
  "Coordination with other disciplines",
];

const disciplineTasks: Record<string, string[]> = {
  Architecture: [
    "Review client and code requirements",
    "Review existing drawings and site information",
    "Recreate or clean plans in CAD/BIM",
    "Develop plans, elevations, sections, and reflected ceiling plans",
    "Coordinate with structural, civil, mechanical, and electrical teams",
    "Prepare permit and construction documents",
  ],
  "Structural Engineering": [
    "Review architectural and existing structural drawings",
    "Identify grids, columns, beams, walls, slabs, and foundations",
    "Reconstruct geometry in CAD/BIM or analysis software",
    "Create or update analytical models",
    "Assess loads, load paths, openings, and alterations",
    "Prepare plans, details, schedules, and calculations",
  ],
  "Civil Engineering": [
    "Review surveys, base mapping, geotechnical data, and utility records",
    "Clean legacy CAD/GIS files",
    "Develop grading, drainage, road, earthworks, and utility layouts",
    "Prepare permit, tender, and construction drawings",
  ],
  "Mechanical Engineering": [
    "Review architectural backgrounds and existing MEP drawings",
    "Identify equipment, ducts, pipes, terminals, valves, fixtures, and shafts",
    "Develop HVAC, plumbing, fire-protection, and process layouts",
    "Prepare plans, schematics, schedules, and details",
  ],
  "Electrical Engineering": [
    "Review architectural backgrounds and existing electrical drawings",
    "Identify panels, transformers, devices, lighting, cable routes, trays, and equipment",
    "Develop power, lighting, grounding, fire-alarm, controls, and communication layouts",
    "Prepare plans, one-lines, schedules, and details",
  ],
  Other: [
    "Review existing project information",
    "Recreate or clean drawings/models",
    "Extract geometry, symbols, or data",
    "Coordinate information with other disciplines",
    "Prepare design or construction deliverables",
  ],
};

const calculationExamples: Record<string, string> = {
  "Structural Engineering": "Examples: ETABS, SAP2000, SAFE, RISA-3D, RAM, Tekla Structural Designer, Excel",
  "Civil Engineering": "Examples: Civil 3D, HEC-RAS, HydroCAD, InfoWorks, ArcGIS, Excel",
  "Mechanical Engineering": "Examples: HAP, TRACE 3D Plus, Pipe-Flo, AFT Fathom, Carrier tools, Excel",
  "Electrical Engineering": "Examples: ETAP, SKM PowerTools, EasyPower, CYMCAP, Dialux, Excel",
  "Process Engineering": "Examples: Aspen HYSYS, Aspen Plus, AFT Fathom, Pipe-Flo, Excel",
  "Project Team (Project Coordinator / Project Manager)": "Examples: Excel, Power BI, Primavera P6, Microsoft Project, Procore",
  Other: "Examples: analysis, calculation, simulation, estimating, spreadsheet, or review tools used in your work",
};

const draftingExamples = "Examples: AutoCAD, Revit, MicroStation, Civil 3D, Tekla Structures, Advance Steel, Plant 3D, SolidWorks, Archicad";
const inputClass = "w-full rounded-xl border border-slate-300 px-4 py-3";

type Percentages = Record<string, number>;

function RequiredInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} data-required-field="true" className={`${inputClass} ${props.className ?? ""}`} />;
}

function RequiredTextarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} data-required-field="true" className={`${inputClass} ${props.className ?? ""}`} />;
}

function RequiredSelect({ children, ...props }: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select {...props} data-required-field="true" className={`${inputClass} ${props.className ?? ""}`}>
      <option value="" disabled>Select from the list</option>
      {children}
    </select>
  );
}

function CheckboxGroup({ options, name }: { options: string[]; name: string }) {
  return (
    <div data-required-group="true">
      <p className="mb-3 text-sm font-medium text-blue-700">Select at least one.</p>
      <div className="grid gap-2 sm:grid-cols-2">
        {options.map((option) => (
          <label key={option} className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-700">
            <input type="checkbox" name={name} value={option} className="mt-1" />
            <span>{option}</span>
          </label>
        ))}
      </div>
    </div>
  );
}

function PercentageCheckboxGroup({
  options,
  name,
  percentages,
  onChange,
  help,
}: {
  options: string[];
  name: string;
  percentages: Percentages;
  onChange: (next: Percentages) => void;
  help: string;
}) {
  const selected = Object.keys(percentages);
  const total = selected.reduce((sum, option) => sum + (percentages[option] || 0), 0);

  function toggle(option: string) {
    if (option in percentages) {
      const next = { ...percentages };
      delete next[option];
      onChange(next);
    } else {
      onChange({ ...percentages, [option]: 0 });
    }
  }

  function setPercentage(option: string, value: string) {
    const parsed = Number(value);
    onChange({ ...percentages, [option]: Number.isFinite(parsed) ? Math.max(0, Math.min(100, parsed)) : 0 });
  }

  return (
    <div data-percentage-group="true" data-total={total} data-selected-count={selected.length}>
      <p className="mb-4 text-sm text-slate-500">{help}</p>
      <div className="space-y-3">
        {options.map((option) => {
          const checked = option in percentages;
          return (
            <div key={option} className="rounded-xl border border-slate-200 bg-white p-3">
              <label className="flex items-start gap-3 text-sm text-slate-700">
                <input type="checkbox" name={name} value={option} checked={checked} onChange={() => toggle(option)} className="mt-1" />
                <span className="font-medium">{option}</span>
              </label>
              {checked && (
                <div className="mt-3 flex items-center gap-3 pl-7">
                  <input
                    type="number"
                    min="1"
                    max="100"
                    step="1"
                    value={percentages[option] || ""}
                    onChange={(event) => setPercentage(option, event.target.value)}
                    className="w-28 rounded-lg border border-slate-300 px-3 py-2"
                    aria-label={`${option} percentage`}
                  />
                  <span className="text-sm text-slate-500">%</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
      <div className={`mt-4 rounded-xl p-3 text-sm font-semibold ${total === 100 ? "bg-green-50 text-green-700" : "bg-slate-100 text-slate-700"}`}>
        Total: {total}% {total === 100 ? "✓" : "— must equal 100%"}
      </div>
    </div>
  );
}

function LimitedCheckboxGroup({ options, selected, onChange }: { options: string[]; selected: string[]; onChange: (value: string) => void }) {
  return (
    <div data-required-group="true">
      <p className="mb-3 text-sm font-medium text-blue-700">Select 1 to 3.</p>
      <div className="grid gap-2 sm:grid-cols-2">
        {options.map((option) => {
          const checked = selected.includes(option);
          return (
            <label key={option} className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-700">
              <input
                type="checkbox"
                name="workflowDelaySteps"
                value={option}
                checked={checked}
                disabled={!checked && selected.length >= 3}
                onChange={() => onChange(option)}
                className="mt-1"
              />
              <span>{option}</span>
            </label>
          );
        })}
      </div>
    </div>
  );
}

function Question({ title, children, help }: { title: string; children: ReactNode; help?: string }) {
  return (
    <section className="rounded-3xl bg-white p-6 shadow-sm sm:p-10">
      <h2 className="text-2xl font-bold">{title}</h2>
      {help && <p className="mt-3 text-sm text-slate-500">{help}</p>}
      <div className="mt-6">{children}</div>
    </section>
  );
}

export default function SurveyPage() {
  const panelRef = useRef<HTMLDivElement>(null);
  const [discipline, setDiscipline] = useState("");
  const [step, setStep] = useState(0);
  const sending = useRef(false);
  const [saving, setSaving] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [delaySteps, setDelaySteps] = useState<string[]>([]);
  const [sectorPercentages, setSectorPercentages] = useState<Percentages>({});
  const [stagePercentages, setStagePercentages] = useState<Percentages>({});
  const [followUpInterview, setFollowUpInterview] = useState("");
  const [earlyAccess, setEarlyAccess] = useState("");
  const [contactName, setContactName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [preferredContactMethod, setPreferredContactMethod] = useState("");

  const taskOptions = useMemo(() => disciplineTasks[discipline] ?? disciplineTasks.Other, [discipline]);
  const calculationHelp = calculationExamples[discipline] ?? calculationExamples.Other;
  const showContact = followUpInterview === "Yes" || earlyAccess === "Yes" || earlyAccess === "Maybe";

  useEffect(() => {
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [step]);

  function toggleDelayStep(value: string) {
    setDelaySteps((current) =>
      current.includes(value)
        ? current.filter((item) => item !== value)
        : current.length < 3
          ? [...current, value]
          : current,
    );
  }

  function validateCurrentStep() {
    const panel = panelRef.current;
    if (!panel) return false;

    const percentageGroup = panel.querySelector<HTMLElement>("[data-percentage-group='true']");
    if (percentageGroup) {
      const selectedCount = Number(percentageGroup.dataset.selectedCount || 0);
      const total = Number(percentageGroup.dataset.total || 0);
      if (selectedCount === 0) {
        setError("Please select at least one option before continuing.");
        return false;
      }
      if (total !== 100) {
        setError("Please enter percentages for the selected options so the total equals 100%.");
        return false;
      }
    }

    const requiredGroup = panel.querySelector<HTMLElement>("[data-required-group='true']");
    if (requiredGroup && !requiredGroup.querySelector<HTMLInputElement>("input[type='checkbox']:checked, input[type='radio']:checked")) {
      setError("Please select at least one option before continuing.");
      return false;
    }

    const fields = Array.from(panel.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>("[data-required-field='true']"));
    for (const field of fields) {
      if (!field.value.trim()) {
        setError("Please answer this question before continuing.");
        field.focus();
        return false;
      }
      if (!field.checkValidity()) {
        setError(field.validationMessage || "Please enter a valid answer.");
        field.focus();
        return false;
      }
    }

    setError("");
    return true;
  }

  const questions: ReactNode[] = [
    <Question title="What is your current role or job title?">
      <RequiredInput name="jobTitle" placeholder="e.g., Senior Structural Engineer, Project Manager, Process Engineer, Drafter" />
    </Question>,
    <Question title="Which discipline or role best describes your work?">
      <RequiredSelect name="discipline" value={discipline} onChange={(e) => setDiscipline(e.target.value)}>
        {disciplines.map((item) => <option key={item}>{item}</option>)}
      </RequiredSelect>
    </Question>,
    <Question title="How many years of professional experience do you have?">
      <RequiredSelect name="experience" defaultValue="">
        <option>Less than 2 years</option><option>2–5 years</option><option>6–10 years</option><option>11–20 years</option><option>More than 20 years</option>
      </RequiredSelect>
    </Question>,
    <Question title="Which project sectors have you worked in during the past 24 months?">
      <PercentageCheckboxGroup
        options={sectors}
        name="sectors"
        percentages={sectorPercentages}
        onChange={setSectorPercentages}
        help="For each selected sector, enter the approximate percentage of your work. The total should equal 100%."
      />
    </Question>,
    <Question title="At which project stages are you most often involved?">
      <PercentageCheckboxGroup
        options={projectStages}
        name="projectStages"
        percentages={stagePercentages}
        onChange={setStagePercentages}
        help="For each selected project stage, enter the approximate percentage of your work. The total should equal 100%."
      />
    </Question>,
    <Question title="What percentage of your projects involve existing buildings, facilities, or infrastructure?"><input name="existingProjectPercent" type="range" min="0" max="100" step="10" defaultValue="50" className="w-full" /><div className="mt-2 flex justify-between text-sm text-slate-500"><span>0%</span><span>50%</span><span>100%</span></div></Question>,
    <Question title="How do you usually receive information for existing-condition projects?"><CheckboxGroup options={existingFormats} name="existingFormats" /></Question>,
    <Question title="How reliable are the existing drawings you receive?">
      <RequiredSelect name="drawingReliability" defaultValue=""><option>Usually accurate and complete</option><option>Mostly usable, but require cleanup or verification</option><option>Often incomplete, outdated, or inconsistent</option><option>Frequently poor quality or difficult to interpret</option><option>No existing drawings are usually available</option></RequiredSelect>
    </Question>,
    <Question title="What are the most common issues with existing information?"><RequiredTextarea name="existingIssues" rows={6} placeholder="Low-resolution scans, missing dimensions, outdated revisions, no scale, inconsistent layers, unclear symbols..." /></Question>,
    <Question title="Please walk us through your actual workflow." help="Describe what you do from receiving source information until your first usable deliverable is ready."><RequiredTextarea name="workflowNarrative" rows={8} /></Question>,
    <Question title={`Which activities are part of your ${discipline ? discipline.toLowerCase() : "discipline-specific"} workflow?`}><CheckboxGroup options={taskOptions} name="disciplineTasks" /></Question>,
    <Question title="Which activities take the largest share of project time?"><RequiredTextarea name="taskTimeShare" rows={6} placeholder="List the activity and approximate percentage." /></Question>,
    <Question title="Which activities are mostly manual?"><RequiredTextarea name="taskManualShare" rows={6} placeholder="Estimate the manual share from 0% to 100%." /></Question>,
    <Question title="Which activities would be most valuable to automate?"><RequiredTextarea name="taskAutomationValue" rows={6} placeholder="Rate your top choices from 1 to 5." /></Question>,
    <Question title="Which calculation software or tools do you use during this process?" help={calculationHelp}><RequiredTextarea name="calculationTools" rows={5} placeholder="Enter the calculation, analysis, modeling, checking, or review tools you use." /></Question>,
    <Question title="Which drafting software or tools do you use during this process?" help={draftingExamples}><RequiredTextarea name="draftingTools" rows={5} placeholder="Enter the drafting, CAD, BIM, or detailing tools you use." /></Question>,
    <Question title="Which three steps in your workflow cause the most delays, rework, or frustration?"><LimitedCheckboxGroup options={workflowDelayOptions} selected={delaySteps} onChange={toggleDelayStep} /></Question>,
    <Question title="When you receive only a PDF, scan, image, or hand sketch, what do you do first?"><RequiredTextarea name="firstStepFromRaster" rows={6} /></Question>,
    <Question title="Which elements do you identify, trace, redraw, or re-enter manually?"><RequiredTextarea name="manualElements" rows={6} placeholder="Grids, levels, walls, columns, beams, rooms, equipment, ducts, pipes, cables, text, dimensions..." /></Question>,
    <Question title="Have you used automated software, AI tools, services, or outsourcing for drawing conversion or interpretation?">
      <RequiredSelect name="usedCurrentSolution" defaultValue=""><option>No</option><option>Yes, regularly</option><option>Yes, occasionally</option><option>Tested one but stopped using it</option></RequiredSelect>
    </Question>,
    <Question title="Which automated products or services did you use, and what worked or failed?"><RequiredTextarea name="currentSolutions" rows={7} placeholder="If none, enter N/A." /></Question>,
    <Question title="What is the biggest uncertainty or risk when starting an existing-condition project?"><RequiredTextarea name="existingRisk" rows={6} /></Question>,
    <Question title="What currently prevents or slows down automation in your workflow?" help="Select all barriers that apply to your team or organization."><CheckboxGroup options={automationBarriers} name="automationBarriers" /><RequiredTextarea name="automationBarrierDetails" rows={4} className="mt-5" placeholder="Please add context; enter N/A if there is nothing else to add." /></Question>,
    <Question title="What file or model usually starts your discipline-specific design work?">
      <RequiredSelect name="startingInput" defaultValue="">{existingFormats.map((item) => <option key={item}>{item}</option>)}</RequiredSelect>
    </Question>,
    <Question title="Before starting design, what preparation is usually required?"><RequiredTextarea name="inputPreparation" rows={6} placeholder="Cleaning backgrounds, setting scale, recreating grids and levels, tracing geometry, checking revisions..." /></Question>,
    <Question title="How do you currently transfer information between your software tools?"><RequiredTextarea name="currentDataTransfer" rows={6} /></Question>,
    <Question title="Would you be open to a 30–45 minute follow-up interview?">
      <RequiredSelect name="followUpInterview" value={followUpInterview} onChange={(e) => setFollowUpInterview(e.target.value)}><option>Yes</option><option>No</option></RequiredSelect>
    </Question>,
    <Question title="Would you like early free access to test the product?">
      <RequiredSelect name="earlyAccess" value={earlyAccess} onChange={(e) => setEarlyAccess(e.target.value)}><option>Yes</option><option>Maybe</option><option>No</option></RequiredSelect>
      <p className="mt-4 rounded-xl border border-blue-100 bg-blue-50 p-4 text-sm text-blue-900">Selected participants may receive complimentary early access when the pilot is available. Participation is optional and creates no purchase or investment commitment.</p>
    </Question>,
    ...(showContact ? [
      <Question title="How may we contact you?" help="Fields marked with * are required.">
        <div className="space-y-4">
          <RequiredInput name="contactName" value={contactName} onChange={(e) => setContactName(e.target.value)} placeholder="Full name *" />
          <RequiredInput name="companyName" value={companyName} onChange={(e) => setCompanyName(e.target.value)} placeholder="Company name *" />
          <RequiredInput name="contactEmail" value={contactEmail} onChange={(e) => setContactEmail(e.target.value)} type="email" placeholder="Email *" />
          <input name="contactPhone" type="tel" className={inputClass} placeholder="Phone number (optional)" />
          <RequiredSelect name="preferredContactMethod" value={preferredContactMethod} onChange={(e) => setPreferredContactMethod(e.target.value)}>
            <option>Email</option><option>Phone</option><option>Google Meet</option><option>Microsoft Teams</option><option>Zoom</option><option>Other</option>
          </RequiredSelect>
        </div>
      </Question>,
    ] : []),
    <Question title="Anything else you would like us to understand?"><RequiredTextarea name="finalComments" rows={7} placeholder="Enter N/A if you have nothing else to add." /></Question>,
  ];

  function goNext() {
    if (!validateCurrentStep()) return;
    setStep((current) => Math.min(questions.length - 1, current + 1));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    if (step !== questions.length - 1) return goNext();
    if (!validateCurrentStep()) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const answers: Record<string, unknown> = Object.fromEntries(data);
    for (const field of Array.from(form.querySelectorAll<HTMLInputElement>('input[type="checkbox"][name]'))) {
      answers[field.name] = data.getAll(field.name);
    }
    sending.current = true;
    setSaving(true);
    try {
      const response = await fetch("/api/survey", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...answers, sectorPercentages, stagePercentages }),
      });
      if (!response.ok || (await response.json())?.ok !== true) throw new Error("Not saved");
      setSubmitted(true);
    } catch {
      setError("We could not confirm that your answers were saved. Please try again.");
    } finally {
      sending.current = false;
      setSaving(false);
    }
  }

  if (submitted) {
    return (
      <main className="min-h-screen bg-slate-50 px-4 py-16 text-slate-900">
        <div className="mx-auto max-w-2xl rounded-3xl bg-white p-10 text-center shadow-sm">
          <h1 className="text-3xl font-bold">Thank you</h1>
          <p className="mt-4 text-slate-600">Your input will help us prioritize real engineering problems rather than assumptions.</p>
        </div>
      </main>
    );
  }

  const progress = Math.round(((step + 1) / questions.length) * 100);

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 pb-40 text-slate-900">
      <div className="mx-auto max-w-4xl">
        <header className="mb-6">
          <p className="text-sm font-semibold text-blue-600">Question {step + 1} of {questions.length}</p>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200">
            <div className="h-full bg-blue-600 transition-all" style={{ width: `${progress}%` }} />
          </div>
        </header>
        <form onSubmit={submit} noValidate>
          {questions.map((question, index) => (
            <div
              key={index === questions.length - 1 ? "comments" : index}
              hidden={index !== step}
              ref={index === step ? panelRef : undefined}
            >
              {question}
            </div>
          ))}
          {step === questions.length - 1 && (
            <p className="mt-4 text-sm text-slate-600">
              Submitting saves your answers for Linkoteq product research.
              {showContact && " We will use your contact details only for the follow-up or early access you selected."}
            </p>
          )}
          {error && <p role="alert" className="mt-4 rounded-xl bg-red-50 p-4 text-sm font-medium text-red-700">{error}</p>}
          <div className="sticky bottom-4 z-20 mt-6 rounded-2xl border border-slate-200 bg-white/95 p-3 shadow-lg backdrop-blur">
            <div className="flex gap-3">
              <button type="button" onClick={() => setStep((current) => Math.max(0, current - 1))} disabled={saving || step === 0} className="min-w-24 rounded-xl border border-slate-300 px-5 py-3 font-semibold disabled:opacity-40">Back</button>
              {step < questions.length - 1 ? (
                <button key="next" type="button" onClick={goNext} className="flex-1 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700">Next</button>
              ) : (
                <button type="submit" disabled={saving} className="flex-1 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700">{saving ? "Saving…" : "Submit survey"}</button>
              )}
            </div>
          </div>
        </form>
      </div>
    </main>
  );
}
