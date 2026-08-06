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
  "Born-digital PDF",
  "JPG / PNG / TIFF images",
  "DWG / DXF",
  "Revit / RVT",
  "IFC",
  "MicroStation / DGN",
  "Paper drawings only",
  "Point cloud / laser scan",
  "Other",
];

const vendorSources = [
  "PDF catalog or data sheet",
  "Shop drawing",
  "Excel or equipment schedule",
  "DWG / DXF",
  "Revit family / BIM object",
  "IFC model",
  "Manufacturer website or portal",
  "Email attachments",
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

const disciplineTasks: Record<string, string[]> = {
  Architecture: [
    "Review client and code requirements",
    "Review existing drawings and site information",
    "Recreate or clean plans in CAD/BIM",
    "Develop plans, elevations, sections, and reflected ceiling plans",
    "Document rooms, doors, windows, partitions, finishes, and circulation",
    "Coordinate with structural, civil, mechanical, and electrical teams",
    "Incorporate vendor and manufacturer information",
    "Prepare permit and construction documents",
    "Review shop drawings, RFIs, substitutions, and field changes",
    "Update record or as-built drawings",
  ],
  "Structural Engineering": [
    "Review architectural and existing structural drawings",
    "Review surveys, site observations, and record information",
    "Identify grids, columns, beams, walls, slabs, and foundations",
    "Reconstruct geometry in CAD/BIM or analysis software",
    "Estimate or verify member sizes, materials, and supports",
    "Create or update analytical models",
    "Assess loads, load paths, openings, and alterations",
    "Coordinate penetrations and equipment supports",
    "Prepare plans, details, schedules, and calculations",
    "Review shop drawings, RFIs, and field changes",
  ],
  "Civil Engineering": [
    "Review surveys, base mapping, geotechnical data, and utility records",
    "Clean legacy CAD/GIS files",
    "Identify property lines, contours, utilities, easements, and constraints",
    "Develop grading, drainage, road, earthworks, and utility layouts",
    "Perform takeoffs and preliminary sizing",
    "Coordinate with other disciplines and municipalities",
    "Prepare permit, tender, and construction drawings",
    "Review field data and as-builts",
    "Exchange CAD, GIS, survey, and BIM data",
  ],
  "Mechanical Engineering": [
    "Review architectural backgrounds and existing MEP drawings",
    "Clean existing mechanical layouts",
    "Identify equipment, ducts, pipes, terminals, valves, fixtures, and shafts",
    "Develop HVAC, plumbing, fire-protection, and process layouts",
    "Estimate routing, loads, capacities, and pressure drops",
    "Coordinate penetrations, clearances, access zones, and supports",
    "Interpret vendor data",
    "Create CAD/BIM objects, schedules, tags, and metadata",
    "Prepare plans, schematics, schedules, and details",
    "Review shop drawings, RFIs, commissioning data, and record drawings",
  ],
  "Electrical Engineering": [
    "Review architectural backgrounds and existing electrical drawings",
    "Clean existing electrical layouts",
    "Identify panels, transformers, devices, lighting, cable routes, trays, and equipment",
    "Develop power, lighting, grounding, fire-alarm, controls, and communication layouts",
    "Estimate loads, circuiting, voltage drop, and distribution",
    "Coordinate spaces, penetrations, clearances, and supports",
    "Interpret vendor data",
    "Create CAD/BIM objects, schedules, tags, and metadata",
    "Prepare plans, one-lines, schedules, and details",
    "Review shop drawings, RFIs, testing data, and record drawings",
  ],
  "Project Team (Project Coordinator / Project Manager)": [
    "Define scope, deliverables, schedule, and responsibilities",
    "Coordinate information and handoffs across disciplines",
    "Track design progress, decisions, risks, and action items",
    "Manage client, owner, consultant, and contractor communications",
    "Review document completeness and interdisciplinary consistency",
    "Manage RFIs, submittals, change requests, and revisions",
    "Coordinate meetings and issue minutes",
    "Monitor budget, hours, milestones, and resource needs",
    "Support quality-management and approval workflows",
    "Maintain project records and final turnover documentation",
  ],
  "Project Engineer (Safety Engineer)": [
    "Review project scope, design basis, codes, standards, and safety requirements",
    "Coordinate technical inputs among engineering disciplines",
    "Review drawings, calculations, specifications, and vendor documents",
    "Track technical queries, RFIs, deviations, and design changes",
    "Identify hazards, constructability issues, and operational risks",
    "Review equipment layouts, access, clearances, and maintenance requirements",
    "Participate in risk reviews, safety reviews, or design-verification meetings",
    "Support site inspections, field changes, and commissioning",
    "Verify that technical actions and approvals are documented",
    "Prepare technical reports, registers, and closeout records",
  ],
  "Process Engineering": [
    "Develop or review process design criteria and operating cases",
    "Create or update process-flow diagrams and P&IDs",
    "Perform material and energy balances",
    "Size or specify process equipment, lines, valves, and instruments",
    "Prepare equipment, line, valve, and instrument lists",
    "Review vendor data and integrate it into design documents",
    "Coordinate with mechanical, piping, electrical, controls, civil, and structural teams",
    "Participate in HAZOP, process-safety, operability, and design reviews",
    "Review control narratives, cause-and-effect diagrams, and operating philosophies",
    "Support procurement, construction, commissioning, and startup",
  ],
  "Architectural Drafter": [
    "Set up drawing files, templates, layers, title blocks, and references",
    "Trace, clean, or recreate existing architectural drawings",
    "Draft floor plans, elevations, sections, reflected ceiling plans, and details",
    "Place and update rooms, doors, windows, partitions, finishes, and annotations",
    "Incorporate architect markups and design revisions",
    "Coordinate architectural backgrounds with structural and MEP drawings",
    "Insert vendor details, schedules, and product information",
    "Run drawing checks and prepare issue packages",
  ],
  "Structural Drafter": [
    "Set up structural drawing files, layers, grids, levels, and references",
    "Trace, clean, or recreate existing structural drawings",
    "Draft foundations, framing plans, sections, elevations, and details",
    "Place columns, beams, walls, slabs, openings, and reinforcement information",
    "Create schedules, tags, dimensions, and notes",
    "Incorporate engineer markups and model updates",
    "Coordinate openings, supports, and interfaces with other disciplines",
    "Run drawing checks and prepare issue packages",
  ],
  "Civil Drafter": [
    "Set up survey, coordinate-system, CAD, and GIS backgrounds",
    "Clean or recreate legacy site drawings",
    "Draft grading, drainage, roads, utilities, earthworks, and site details",
    "Add contours, alignments, profiles, sections, labels, and quantities",
    "Incorporate engineer, surveyor, and municipal markups",
    "Coordinate property, utility, and site information",
    "Prepare permit, tender, construction, and as-built drawings",
    "Run drawing checks and prepare issue packages",
  ],
  "Mechanical Drafter": [
    "Set up mechanical drawing files, references, layers, and model backgrounds",
    "Trace, clean, or recreate existing mechanical layouts",
    "Draft ducts, pipes, equipment, valves, terminals, fixtures, and shafts",
    "Create schematics, schedules, tags, dimensions, and details",
    "Build or update CAD/BIM objects from vendor information",
    "Incorporate engineer markups and coordination changes",
    "Coordinate penetrations, clearances, access, and supports",
    "Run drawing checks and prepare issue packages",
  ],
  "Electrical Drafter": [
    "Set up electrical drawing files, references, layers, and model backgrounds",
    "Trace, clean, or recreate existing electrical layouts",
    "Draft lighting, power, fire-alarm, controls, communication, and grounding layouts",
    "Place panels, transformers, devices, trays, cable routes, and equipment",
    "Create one-lines, schedules, tags, dimensions, and details",
    "Build or update CAD/BIM objects from vendor information",
    "Incorporate engineer markups and coordination changes",
    "Run drawing checks and prepare issue packages",
  ],
  Other: [
    "Review existing project information",
    "Recreate or clean drawings/models",
    "Extract geometry, symbols, or data",
    "Coordinate information with other disciplines",
    "Prepare design or construction deliverables",
    "Review field changes and as-built information",
  ],
};

const transferNeeds: Record<string, string[]> = {
  Architecture: ["Levels", "Rooms and spaces", "Doors and windows", "Walls and partitions", "Ceilings", "Finishes", "Vendor objects and schedules"],
  "Structural Engineering": ["Grids", "Levels", "Columns", "Beams", "Bearing or shear walls", "Slabs", "Openings", "Support conditions", "Approximate member sizes"],
  "Civil Engineering": ["Survey control", "Contours", "Property lines", "Existing utilities", "Road alignments", "Drainage features", "Coordinate systems"],
  "Mechanical Engineering": ["Rooms and spaces", "Levels", "Ceilings", "Shafts", "Openings", "Equipment locations", "Structural supports", "Clearance zones"],
  "Electrical Engineering": ["Rooms and spaces", "Levels", "Ceilings", "Panels", "Equipment locations", "Cable routes", "Openings", "Structural supports"],
  "Project Team (Project Coordinator / Project Manager)": ["Drawing and model status", "Revision history", "Design decisions", "Action items", "RFIs and submittals", "Interdisciplinary clashes", "Schedule and deliverable status"],
  "Project Engineer (Safety Engineer)": ["Design criteria", "Equipment and layout data", "Hazards and safeguards", "Technical queries", "Open actions", "Changes and deviations", "Approval status"],
  "Process Engineering": ["Equipment", "Process lines", "Valves", "Instruments", "P&ID symbols", "Tags", "Operating data", "Vendor metadata"],
  "Architectural Drafter": ["Levels", "Rooms", "Doors and windows", "Walls", "Ceilings", "Finishes", "Annotations", "Vendor details"],
  "Structural Drafter": ["Grids", "Levels", "Columns", "Beams", "Walls", "Slabs", "Openings", "Member sizes", "Annotations"],
  "Civil Drafter": ["Survey control", "Contours", "Property lines", "Utilities", "Alignments", "Drainage", "Coordinate systems", "Annotations"],
  "Mechanical Drafter": ["Rooms", "Levels", "Ceilings", "Shafts", "Openings", "Equipment", "Ducts", "Pipes", "Clearances", "Supports"],
  "Electrical Drafter": ["Rooms", "Levels", "Ceilings", "Panels", "Equipment", "Devices", "Cable routes", "Openings", "Supports"],
  Other: ["Geometry", "Symbols", "Text and annotations", "Levels or grids", "Object metadata"],
};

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

function Question({ title, children, help }: { title: string; children: ReactNode; help?: string }) {
  return (
    <section className="rounded-3xl bg-white p-6 shadow-sm sm:p-10">
      <h2 className="text-2xl font-bold">{title}</h2>
      {help && <p className="mt-3 text-sm text-slate-600">{help}</p>}
      <div className="mt-6">{children}</div>
    </section>
  );
}

export default function SurveyPage() {
  const [discipline, setDiscipline] = useState("");
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const taskOptions = useMemo(() => disciplineTasks[discipline] ?? disciplineTasks.Other, [discipline]);
  const transferOptions = useMemo(() => transferNeeds[discipline] ?? transferNeeds.Other, [discipline]);
  const showVendor = ["Architecture", "Mechanical Engineering", "Electrical Engineering", "Process Engineering", "Architectural Drafter", "Mechanical Drafter", "Electrical Drafter"].includes(discipline);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [step]);

  const questions: ReactNode[] = [
    <Question title="What is your current role or job title?"><input name="jobTitle" required className={inputClass} placeholder="e.g., Senior Structural Engineer, Project Manager, Process Engineer, Drafter" /></Question>,
    <Question title="Which discipline or role best describes your work?"><select name="discipline" value={discipline} onChange={(e) => setDiscipline(e.target.value)} className={inputClass} required><option value="" disabled>Select from the list</option>{disciplines.map((d) => <option key={d} value={d}>{d}</option>)}</select></Question>,
    <Question title="How many years of professional experience do you have?"><select name="experience" className={inputClass}><option>Less than 2 years</option><option>2–5 years</option><option>6–10 years</option><option>11–20 years</option><option>More than 20 years</option></select></Question>,
    <Question title="Which project sectors have you worked in during the past 12 months?"><CheckboxGroup options={sectors} name="sectors" /></Question>,
    <Question title="Roughly what percentage of your work is in each selected sector?"><textarea name="sectorSplit" rows={5} className={inputClass} placeholder="Example: 40% commercial, 30% residential, 20% transportation, 10% other" /></Question>,
    <Question title="At which project stages are you most often involved?"><CheckboxGroup options={projectStages} name="projectStages" /></Question>,
    <Question title="What percentage of your projects involve existing buildings, facilities, or infrastructure?"><input name="existingProjectPercent" type="range" min="0" max="100" step="10" className="w-full" /><div className="mt-2 flex justify-between text-sm text-slate-500"><span>0%</span><span>50%</span><span>100%</span></div></Question>,
    <Question title="How do you usually receive information for existing-condition projects?"><CheckboxGroup options={existingFormats} name="existingFormats" /></Question>,
    <Question title="How reliable are the existing drawings you receive?"><select name="drawingReliability" className={inputClass}><option>Usually accurate and complete</option><option>Mostly usable, but require cleanup or verification</option><option>Often incomplete, outdated, or inconsistent</option><option>Frequently poor quality or difficult to interpret</option><option>No existing drawings are usually available</option></select></Question>,
    <Question title="What are the most common issues with existing information?"><textarea name="existingIssues" rows={6} className={inputClass} placeholder="Low-resolution scans, missing dimensions, outdated revisions, no scale, inconsistent layers, unclear symbols..." /></Question>,
    <Question title="Please walk us through your actual workflow." help="Describe what you do from receiving source information until your first usable deliverable is ready."><textarea name="workflowNarrative" rows={8} className={inputClass} /></Question>,
    <Question title={`Which activities are part of your ${discipline ? discipline.toLowerCase() : "selected discipline"} workflow?`}><CheckboxGroup options={taskOptions} name="disciplineTasks" /></Question>,
    <Question title="Which activities take the largest share of project time?"><textarea name="taskTimeShare" rows={6} className={inputClass} placeholder="List the activity and approximate percentage." /></Question>,
    <Question title="Which activities are mostly manual?"><textarea name="taskManualShare" rows={6} className={inputClass} placeholder="Estimate the manual share from 0% to 100%." /></Question>,
    <Question title="Which activities would be most valuable to automate?"><textarea name="taskAutomationValue" rows={6} className={inputClass} placeholder="Rate your top choices from 1 to 5." /></Question>,
    <Question title="Which software or tools do you use during this process?"><textarea name="tools" rows={5} className={inputClass} placeholder="AutoCAD, Revit, ETABS, SAP2000, Civil 3D, Bluebeam, GIS, Excel..." /></Question>,
    ...(showVendor ? [
      <Question title="How do you usually receive vendor or manufacturer information?"><CheckboxGroup options={vendorSources} name="vendorSources" /></Question>,
      <Question title="What vendor information do you transfer into CAD or BIM?"><textarea name="vendorDataTypes" rows={6} className={inputClass} placeholder="Dimensions, connections, clearances, capacities, loads, tags, model numbers, materials..." /></Question>,
      <Question title="How much vendor information is manually re-entered or redrawn?"><select name="vendorManualShare" className={inputClass}><option>Almost none</option><option>Less than 25%</option><option>25–50%</option><option>50–75%</option><option>More than 75%</option><option>Almost all of it</option></select></Question>,
      <Question title="How valuable would automatic vendor-data conversion be?"><select name="vendorAutomationValue" className={inputClass}><option>1 — Not valuable</option><option>2 — Slightly valuable</option><option>3 — Moderately valuable</option><option>4 — Very valuable</option><option>5 — Extremely valuable</option></select></Question>,
    ] : []),
    <Question title="Which three workflow steps cause the most delay, rework, or frustration?"><textarea name="topPainPoints" rows={7} className={inputClass} /></Question>,
    <Question title="When you receive only a PDF, scan, or image, what do you do first?"><textarea name="firstStepFromRaster" rows={6} className={inputClass} /></Question>,
    <Question title="Which elements do you identify, trace, redraw, or re-enter manually?"><textarea name="manualElements" rows={6} className={inputClass} placeholder="Grids, levels, walls, columns, beams, rooms, equipment, ducts, pipes, cables, text, dimensions..." /></Question>,
    <Question title="Have you used software, AI tools, services, or outsourcing for drawing conversion or interpretation?"><select name="usedCurrentSolution" className={inputClass}><option>No</option><option>Yes, regularly</option><option>Yes, occasionally</option><option>Tested one but stopped using it</option></select></Question>,
    <Question title="Which products or services did you use, and what worked or failed?"><textarea name="currentSolutions" rows={7} className={inputClass} placeholder="Please include product or company names when possible." /></Question>,
    <Question title="What is the biggest uncertainty or risk when starting an existing-condition project?"><textarea name="existingRisk" rows={6} className={inputClass} /></Question>,
    <Question title="What currently prevents or slows down automation in your workflow?" help="Select all barriers that apply to your team or organization."><CheckboxGroup options={automationBarriers} name="automationBarriers" /><textarea name="automationBarrierDetails" rows={4} className={`${inputClass} mt-5`} placeholder="Please add any context or describe other barriers." /></Question>,
    <Question title="What file or model usually starts your discipline-specific design work?"><select name="startingInput" className={inputClass}>{existingFormats.map((f) => <option key={f}>{f}</option>)}</select></Question>,
    <Question title="Before starting design, what preparation is usually required?"><textarea name="inputPreparation" rows={6} className={inputClass} placeholder="Cleaning backgrounds, setting scale, recreating grids and levels, tracing geometry, checking revisions..." /></Question>,
    <Question title="Which information would be most useful to extract and transfer automatically?"><CheckboxGroup options={transferOptions} name="transferNeeds" /></Question>,
    <Question title="How do you currently transfer information between your software tools?"><textarea name="currentDataTransfer" rows={6} className={inputClass} /></Question>,
    <Question title="How valuable would automated data transfer be?"><select name="transferAutomationValue" className={inputClass}><option>1 — Not valuable</option><option>2 — Slightly valuable</option><option>3 — Moderately valuable</option><option>4 — Very valuable</option><option>5 — Extremely valuable</option></select></Question>,
    <Question title="What output would make a converted drawing genuinely usable?"><select name="requiredOutput" className={inputClass}><option>Clean editable 2D CAD geometry</option><option>Layered and tagged DWG/DXF</option><option>Recognized engineering or architectural objects</option><option>Revit/BIM objects with parameters</option><option>Input-ready geometry for analysis software</option><option>GIS-ready data</option><option>Other</option></select></Question>,
    <Question title="What level of human review would you require?"><select name="reviewExpectation" className={inputClass}><option>Quick visual review only</option><option>Review of uncertain objects or highlighted areas</option><option>Detailed engineer review of all objects</option><option>Independent verification against field conditions</option><option>I would not trust automated output for this work</option></select></Question>,
    <Question title="Which pricing model would your organization prefer?"><select name="pricingModel" className={inputClass}><option>Pay per drawing or sheet</option><option>Pay per project</option><option>Monthly subscription</option><option>Annual team license</option><option>Enterprise agreement</option><option>Professional service with quoted pricing</option><option>Not sure</option></select></Question>,
    <Question title="What price seems reasonable for converting one typical drawing into a usable editable file?"><select name="pricePerDrawing" className={inputClass}><option>Less than US$10</option><option>US$10–25</option><option>US$25–50</option><option>US$50–100</option><option>US$100–250</option><option>More than US$250</option><option>It depends on complexity or accuracy</option><option>I cannot estimate</option></select></Question>,
    <Question title="What would justify paying more?"><textarea name="priceDrivers" rows={6} className={inputClass} placeholder="Higher accuracy, faster turnaround, object recognition, BIM output, QA, confidentiality, integration..." /></Question>,
    <Question title="Who would influence or approve a purchase like this?"><textarea name="buyerRoles" rows={5} className={inputClass} /></Question>,
    <Question title="Would you be open to a 30–45 minute follow-up interview?"><select name="followUpInterview" className={inputClass}><option>Yes</option><option>Maybe</option><option>No</option></select></Question>,
    <Question title="Would you like early access to test the product?"><select name="earlyAccess" className={inputClass}><option>Yes</option><option>Maybe</option><option>No</option></select><p className="mt-4 rounded-xl border border-blue-100 bg-blue-50 p-4 text-sm text-blue-900">Selected participants may receive one month of complimentary product access when the pilot is available. Participation is optional and creates no purchase or investment commitment.</p></Question>,
    <Question title="How may we contact you?"><div className="space-y-4"><input name="contactName" className={inputClass} placeholder="Name" /><input name="contactEmail" type="email" className={inputClass} placeholder="Work email" /></div></Question>,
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
  const nextDisabled = step === 1 && !discipline;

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
                <button type="button" disabled={nextDisabled} onClick={() => setStep((current) => Math.min(questions.length - 1, current + 1))} className="flex-1 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40">Next</button>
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
