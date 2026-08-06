"use client";

import { FormEvent, ReactNode, useEffect, useMemo, useState } from "react";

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

function CheckboxGroup({ options, name }: { options: string[]; name: string }) {
  return (
    <div>
      <p className="mb-3 text-sm font-medium text-blue-700">Select all that apply.</p>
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

function LimitedCheckboxGroup({ options, selected, onChange }: { options: string[]; selected: string[]; onChange: (value: string) => void }) {
  return (
    <div>
      <p className="mb-3 text-sm font-medium text-blue-700">Select up to 3.</p>
      <div className="grid gap-2 sm:grid-cols-2">
        {options.map((option) => {
          const checked = selected.includes(option);
          return (
            <label key={option} className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-700">
              <input
                type="checkbox"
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
  const [discipline, setDiscipline] = useState("");
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [delaySteps, setDelaySteps] = useState<string[]>([]);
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

  const questions: ReactNode[] = [
    <Question title="What is your current role or job title?">
      <input name="jobTitle" required className={inputClass} placeholder="e.g., Senior Structural Engineer, Project Manager, Process Engineer, Drafter" />
    </Question>,
    <Question title="Which discipline or role best describes your work?">
      <select name="discipline" value={discipline} onChange={(e) => setDiscipline(e.target.value)} className={inputClass} required>
        <option value="" disabled>Select from the list</option>
        {disciplines.map((d) => <option key={d}>{d}</option>)}
      </select>
    </Question>,
    <Question title="How many years of professional experience do you have?">
      <select name="experience" className={inputClass}><option>Less than 2 years</option><option>2–5 years</option><option>6–10 years</option><option>11–20 years</option><option>More than 20 years</option></select>
    </Question>,
    <Question title="Which project sectors have you worked in during the past 12 months?"><CheckboxGroup options={sectors} name="sectors" /></Question>,
    <Question title="Roughly what percentage of your work is in each selected sector?"><textarea name="sectorSplit" rows={5} className={inputClass} placeholder="Example: 40% commercial, 30% residential, 20% transportation, 10% other" /></Question>,
    <Question title="At which project stages are you most often involved?"><CheckboxGroup options={projectStages} name="projectStages" /></Question>,
    <Question title="What percentage of your projects involve existing buildings, facilities, or infrastructure?"><input name="existingProjectPercent" type="range" min="0" max="100" step="10" className="w-full" /><div className="mt-2 flex justify-between text-sm text-slate-500"><span>0%</span><span>50%</span><span>100%</span></div></Question>,
    <Question title="How do you usually receive information for existing-condition projects?"><CheckboxGroup options={existingFormats} name="existingFormats" /></Question>,
    <Question title="How reliable are the existing drawings you receive?"><select name="drawingReliability" className={inputClass}><option>Usually accurate and complete</option><option>Mostly usable, but require cleanup or verification</option><option>Often incomplete, outdated, or inconsistent</option><option>Frequently poor quality or difficult to interpret</option><option>No existing drawings are usually available</option></select></Question>,
    <Question title="What are the most common issues with existing information?"><textarea name="existingIssues" rows={6} className={inputClass} placeholder="Low-resolution scans, missing dimensions, outdated revisions, no scale, inconsistent layers, unclear symbols..." /></Question>,
    <Question title="Please walk us through your actual workflow." help="Describe what you do from receiving source information until your first usable deliverable is ready."><textarea name="workflowNarrative" rows={8} className={inputClass} /></Question>,
    <Question title={`Which activities are part of your ${discipline ? discipline.toLowerCase() : "discipline-specific"} workflow?`}><CheckboxGroup options={taskOptions} name="disciplineTasks" /></Question>,
    <Question title="Which activities take the largest share of project time?"><textarea name="taskTimeShare" rows={6} className={inputClass} placeholder="List the activity and approximate percentage." /></Question>,
    <Question title="Which activities are mostly manual?"><textarea name="taskManualShare" rows={6} className={inputClass} placeholder="Estimate the manual share from 0% to 100%." /></Question>,
    <Question title="Which activities would be most valuable to automate?"><textarea name="taskAutomationValue" rows={6} className={inputClass} placeholder="Rate your top choices from 1 to 5." /></Question>,
    <Question title="Which calculation software or tools do you use during this process?" help={calculationHelp}><textarea name="calculationTools" rows={5} className={inputClass} placeholder="Enter the calculation, analysis, modeling, checking, or review tools you use." /></Question>,
    <Question title="Which drafting software or tools do you use during this process?" help={draftingExamples}><textarea name="draftingTools" rows={5} className={inputClass} placeholder="Enter the drafting, CAD, BIM, or detailing tools you use." /></Question>,
    <Question title="Which three steps in your workflow cause the most delays, rework, or frustration?"><LimitedCheckboxGroup options={workflowDelayOptions} selected={delaySteps} onChange={toggleDelayStep} /></Question>,
    <Question title="When you receive only a PDF, scan, image, or hand sketch, what do you do first?"><textarea name="firstStepFromRaster" rows={6} className={inputClass} /></Question>,
    <Question title="Which elements do you identify, trace, redraw, or re-enter manually?"><textarea name="manualElements" rows={6} className={inputClass} placeholder="Grids, levels, walls, columns, beams, rooms, equipment, ducts, pipes, cables, text, dimensions..." /></Question>,
    <Question title="Have you used automated software, AI tools, services, or outsourcing for drawing conversion or interpretation?"><select name="usedCurrentSolution" className={inputClass}><option>No</option><option>Yes, regularly</option><option>Yes, occasionally</option><option>Tested one but stopped using it</option></select></Question>,
    <Question title="Which automated products or services did you use, and what worked or failed?"><textarea name="currentSolutions" rows={7} className={inputClass} placeholder="Please include product or company names when possible." /></Question>,
    <Question title="What is the biggest uncertainty or risk when starting an existing-condition project?"><textarea name="existingRisk" rows={6} className={inputClass} /></Question>,
    <Question title="What currently prevents or slows down automation in your workflow?" help="Select all barriers that apply to your team or organization."><CheckboxGroup options={automationBarriers} name="automationBarriers" /><textarea name="automationBarrierDetails" rows={4} className={`${inputClass} mt-5`} placeholder="Please add any context or describe other barriers." /></Question>,
    <Question title="What file or model usually starts your discipline-specific design work?"><select name="startingInput" className={inputClass}>{existingFormats.map((f) => <option key={f}>{f}</option>)}</select></Question>,
    <Question title="Before starting design, what preparation is usually required?"><textarea name="inputPreparation" rows={6} className={inputClass} placeholder="Cleaning backgrounds, setting scale, recreating grids and levels, tracing geometry, checking revisions..." /></Question>,
    <Question title="How do you currently transfer information between your software tools?"><textarea name="currentDataTransfer" rows={6} className={inputClass} /></Question>,
    <Question title="Would you be open to a 30–45 minute follow-up interview?"><select name="followUpInterview" value={followUpInterview} onChange={(e) => setFollowUpInterview(e.target.value)} className={inputClass}><option value="">Select an answer</option><option>Yes</option><option>No</option></select></Question>,
    <Question title="Would you like early free access to test the product?"><select name="earlyAccess" value={earlyAccess} onChange={(e) => setEarlyAccess(e.target.value)} className={inputClass}><option value="">Select an answer</option><option>Yes</option><option>Maybe</option><option>No</option></select><p className="mt-4 rounded-xl border border-blue-100 bg-blue-50 p-4 text-sm text-blue-900">Selected participants may receive complimentary early access when the pilot is available. Participation is optional and creates no purchase or investment commitment.</p></Question>,
    ...(showContact ? [
      <Question title="How may we contact you?" help="Fields marked with * are required.">
        <div className="space-y-4">
          <input name="contactName" value={contactName} onChange={(e) => setContactName(e.target.value)} className={inputClass} placeholder="Full name *" required />
          <input name="companyName" value={companyName} onChange={(e) => setCompanyName(e.target.value)} className={inputClass} placeholder="Company name *" required />
          <input name="contactEmail" value={contactEmail} onChange={(e) => setContactEmail(e.target.value)} type="email" className={inputClass} placeholder="Email *" required />
          <input name="contactPhone" type="tel" className={inputClass} placeholder="Phone number (optional)" />
          <select name="preferredContactMethod" value={preferredContactMethod} onChange={(e) => setPreferredContactMethod(e.target.value)} className={inputClass} required>
            <option value="" disabled>Preferred contact method *</option>
            <option>Email</option>
            <option>Phone</option>
            <option>Google Meet</option>
            <option>Microsoft Teams</option>
            <option>Zoom</option>
            <option>Other</option>
          </select>
        </div>
      </Question>,
    ] : []),
    <Question title="Anything else you would like us to understand?"><textarea name="finalComments" rows={7} className={inputClass} /></Question>,
  ];

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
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
  const contactStep = showContact ? questions.length - 2 : -1;
  const nextDisabled =
    (step === 1 && !discipline) ||
    (step === contactStep && (!contactName.trim() || !companyName.trim() || !contactEmail.trim() || !preferredContactMethod));

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 pb-40 text-slate-900">
      <div className="mx-auto max-w-4xl">
        <header className="mb-6">
          <p className="text-sm font-semibold text-blue-600">Question {step + 1} of {questions.length}</p>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200">
            <div className="h-full bg-blue-600 transition-all" style={{ width: `${progress}%` }} />
          </div>
        </header>
        <form onSubmit={submit}>
          {questions.map((question, index) => (
            <div key={index} className={index === step ? "block" : "hidden"}>{question}</div>
          ))}
          <div className="sticky bottom-4 z-20 mt-6 rounded-2xl border border-slate-200 bg-white/95 p-3 shadow-lg backdrop-blur">
            <div className="flex gap-3">
              <button type="button" onClick={() => setStep((current) => Math.max(0, current - 1))} disabled={step === 0} className="min-w-24 rounded-xl border border-slate-300 px-5 py-3 font-semibold disabled:opacity-40">Back</button>
              {step < questions.length - 1 ? (
                <button type="button" onClick={() => setStep((current) => Math.min(questions.length - 1, current + 1))} disabled={nextDisabled} className="flex-1 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40">Next</button>
              ) : (
                <button type="submit" className="flex-1 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700">Submit survey</button>
              )}
            </div>
          </div>
        </form>
      </div>
    </main>
  );
}
