"use client";

import { useMemo, useState } from "react";

const disciplines = [
  "Architecture",
  "Structural Engineering",
  "Civil Engineering",
  "Mechanical Engineering",
  "Electrical Engineering",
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

const disciplineTasks: Record<string, string[]> = {
  Architecture: [
    "Review client requirements, code requirements, and existing conditions",
    "Review existing drawings, surveys, and site information",
    "Recreate or clean existing plans in CAD/BIM",
    "Develop floor plans, reflected ceiling plans, elevations, and sections",
    "Identify and document rooms, doors, windows, partitions, finishes, and circulation",
    "Coordinate with structural, civil, mechanical, and electrical disciplines",
    "Incorporate vendor or manufacturer information for doors, windows, curtain walls, finishes, and specialty systems",
    "Prepare permit, tender, and construction documents",
    "Review shop drawings, RFIs, substitutions, and field changes",
    "Verify field conditions against record drawings and update as-builts",
  ],
  "Structural Engineering": [
    "Review architectural and existing structural drawings",
    "Review site observations, surveys, and available record information",
    "Identify grids, columns, beams, bearing walls, shear walls, slabs, and foundations",
    "Reconstruct existing geometry in CAD/BIM or analysis software",
    "Estimate or verify member sizes, materials, and support conditions",
    "Create or update structural analytical models",
    "Assess loads, load paths, openings, alterations, and temporary conditions",
    "Coordinate penetrations, equipment supports, and non-structural component supports with other disciplines",
    "Prepare plans, details, schedules, specifications, and calculation packages",
    "Review shop drawings, RFIs, field conditions, and construction changes",
  ],
  "Civil Engineering": [
    "Review surveys, base mapping, geotechnical information, and existing utility records",
    "Recreate or clean site plans, backgrounds, and legacy CAD/GIS files",
    "Identify property lines, contours, utilities, easements, and site constraints",
    "Develop grading, drainage, road, earthworks, and utility layouts",
    "Perform quantity takeoffs and preliminary sizing or capacity checks",
    "Coordinate with architecture, structural, landscape, and municipal requirements",
    "Prepare permit, tender, and construction drawings",
    "Review field data, RFIs, as-builts, and construction changes",
    "Export or exchange CAD, GIS, survey, and BIM data",
  ],
  "Mechanical Engineering": [
    "Review architectural backgrounds and existing mechanical drawings",
    "Recreate or clean existing mechanical layouts",
    "Identify equipment, ducts, pipes, terminals, valves, fixtures, and shafts",
    "Develop HVAC, plumbing, fire protection, and process mechanical layouts",
    "Estimate routing, loads, capacities, pressure drops, and equipment requirements",
    "Coordinate penetrations, clearances, access zones, and structural supports",
    "Receive and interpret vendor data for equipment, piping components, pumps, valves, and packaged systems",
    "Create or update CAD/BIM objects, schedules, tags, and technical metadata from vendor information",
    "Prepare plans, schematics, schedules, specifications, and details",
    "Review shop drawings, RFIs, site conditions, commissioning information, and record drawings",
  ],
  "Electrical Engineering": [
    "Review architectural backgrounds and existing electrical drawings",
    "Recreate or clean existing electrical layouts",
    "Identify panels, transformers, devices, lighting, cable routes, trays, and equipment",
    "Develop power, lighting, grounding, fire alarm, controls, and communication layouts",
    "Estimate loads, circuiting, voltage drop, distribution, and equipment requirements",
    "Coordinate spaces, penetrations, clearances, and structural supports",
    "Receive and interpret vendor data for panels, lighting, cables, trays, transformers, controls, and packaged equipment",
    "Create or update CAD/BIM objects, schedules, tags, and technical metadata from vendor information",
    "Prepare plans, one-lines, schedules, specifications, and details",
    "Review shop drawings, RFIs, site conditions, testing information, and record drawings",
  ],
  Other: [
    "Review existing project information",
    "Recreate or clean drawings/models",
    "Extract geometry, symbols, or data from drawings",
    "Coordinate information with other disciplines",
    "Prepare design or construction deliverables",
    "Review field changes and as-built information",
  ],
};

function CheckboxGroup({ title, options, name }: { title: string; options: string[]; name: string }) {
  return (
    <fieldset className="space-y-3">
      <legend className="font-semibold text-slate-900">{title}</legend>
      <div className="grid gap-2 sm:grid-cols-2">
        {options.map((option) => (
          <label key={option} className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-700">
            <input type="checkbox" name={name} value={option} className="mt-1" />
            <span>{option}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function SurveyPage() {
  const [discipline, setDiscipline] = useState("Structural Engineering");
  const taskOptions = useMemo(() => disciplineTasks[discipline] ?? disciplineTasks.Other, [discipline]);
  const showVendorWorkflow = ["Architecture", "Mechanical Engineering", "Electrical Engineering"].includes(discipline);

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 text-slate-900">
      <div className="mx-auto max-w-4xl">
        <header className="mb-8 rounded-3xl bg-white p-6 shadow-sm sm:p-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">Customer Discovery — Section 1</p>
          <h1 className="text-3xl font-bold sm:text-4xl">Your Daily Engineering Workflow</h1>
          <p className="mt-4 max-w-3xl text-slate-600">
            This section helps us understand how professionals receive project information, work with existing drawings,
            and produce engineering or architectural deliverables. We are interested in your actual process—not a perfect
            or idealized version.
          </p>
          <p className="mt-3 text-sm text-slate-500">Estimated time: 8–12 minutes</p>
        </header>

        <form className="space-y-6">
          <section className="space-y-5 rounded-3xl bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-bold">1. About your role</h2>
            <label className="block space-y-2"><span className="font-semibold">What is your current role or job title?</span><input name="jobTitle" required className="w-full rounded-xl border border-slate-300 px-4 py-3" placeholder="e.g., Senior Structural Engineer, Architect, BIM Coordinator" /></label>
            <label className="block space-y-2"><span className="font-semibold">Which discipline best describes your work?</span><select name="discipline" value={discipline} onChange={(e) => setDiscipline(e.target.value)} className="w-full rounded-xl border border-slate-300 px-4 py-3">{disciplines.map((option) => <option key={option}>{option}</option>)}</select></label>
            <label className="block space-y-2"><span className="font-semibold">How many years of professional experience do you have?</span><select name="experience" className="w-full rounded-xl border border-slate-300 px-4 py-3"><option>Less than 2 years</option><option>2–5 years</option><option>6–10 years</option><option>11–20 years</option><option>More than 20 years</option></select></label>
          </section>

          <section className="space-y-5 rounded-3xl bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-bold">2. Project mix</h2>
            <CheckboxGroup title="Which project sectors have you worked in during the past 12 months?" options={sectors} name="sectors" />
            <label className="block space-y-2"><span className="font-semibold">Roughly what percentage of your work is in each selected sector?</span><textarea name="sectorSplit" rows={3} className="w-full rounded-xl border border-slate-300 px-4 py-3" placeholder="Example: 40% commercial, 30% residential, 20% transportation, 10% other" /></label>
            <CheckboxGroup title="At which project stages are you most often involved?" options={projectStages} name="projectStages" />
          </section>

          <section className="space-y-5 rounded-3xl bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-bold">3. Existing conditions and source drawings</h2>
            <label className="block space-y-2"><span className="font-semibold">Approximately what percentage of your projects involve existing buildings, facilities, or infrastructure?</span><input name="existingProjectPercent" type="range" min="0" max="100" step="10" className="w-full" /><div className="flex justify-between text-xs text-slate-500"><span>0%</span><span>50%</span><span>100%</span></div></label>
            <CheckboxGroup title="For existing-condition projects, how do you usually receive the available information?" options={existingFormats} name="existingFormats" />
            <label className="block space-y-2"><span className="font-semibold">How reliable are the existing drawings you receive?</span><select name="drawingReliability" className="w-full rounded-xl border border-slate-300 px-4 py-3"><option>Usually accurate and complete</option><option>Mostly usable, but require some cleanup or verification</option><option>Often incomplete, outdated, or inconsistent</option><option>Frequently poor quality or difficult to interpret</option><option>No existing drawings are usually available</option></select></label>
            <label className="block space-y-2"><span className="font-semibold">What are the most common issues with existing information?</span><textarea name="existingIssues" rows={4} className="w-full rounded-xl border border-slate-300 px-4 py-3" placeholder="Examples: low-resolution scans, missing dimensions, outdated revisions, no scale, inconsistent layers, unclear symbols" /></label>
          </section>

          <section className="space-y-5 rounded-3xl bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-bold">4. Your actual workflow</h2>
            <label className="block space-y-2"><span className="font-semibold">Please walk us through what you do from the moment you receive the source drawings or project information until your first usable engineering or architectural deliverable is ready.</span><textarea name="workflowNarrative" rows={7} required className="w-full rounded-xl border border-slate-300 px-4 py-3" placeholder="Please describe the steps in your own words. Include handoffs, reviews, software, and any manual reconstruction work." /></label>
            <CheckboxGroup title={`Does your ${discipline.toLowerCase()} workflow typically include any of the following activities?`} options={taskOptions} name="disciplineTasks" />

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <h3 className="font-bold">For the activities you selected above</h3>
              <p className="mt-2 text-sm text-slate-600">Please use the fields below to help us understand where time and manual effort are concentrated.</p>
              <label className="mt-4 block space-y-2"><span className="font-semibold">Which selected activities take the largest share of your project time, and approximately what percentage?</span><textarea name="taskTimeShare" rows={4} className="w-full rounded-xl border border-slate-300 px-4 py-3" placeholder="Example: Existing drawing cleanup — 20%; coordination — 15%; drafting — 25%" /></label>
              <label className="mt-4 block space-y-2"><span className="font-semibold">Which selected activities are mostly manual? Estimate the manual share from 0% to 100%.</span><textarea name="taskManualShare" rows={4} className="w-full rounded-xl border border-slate-300 px-4 py-3" placeholder="Example: Recreating existing drawings — 90% manual; equipment schedules — 60% manual" /></label>
              <label className="mt-4 block space-y-2"><span className="font-semibold">Which activities would be most valuable to automate? Please rate your top choices from 1 to 5.</span><textarea name="taskAutomationValue" rows={4} className="w-full rounded-xl border border-slate-300 px-4 py-3" placeholder="Example: Existing drawing reconstruction — 5/5; coordination checks — 4/5" /></label>
            </div>

            <label className="block space-y-2"><span className="font-semibold">Which software or tools do you use during this process?</span><textarea name="tools" rows={3} className="w-full rounded-xl border border-slate-300 px-4 py-3" placeholder="Examples: AutoCAD, Revit, Civil 3D, MicroStation, Bluebeam, ETABS, SAP2000, Tekla, Navisworks, GIS, Excel" /></label>
            <label className="block space-y-2"><span className="font-semibold">Which parts of this workflow are manual, repetitive, or require re-entering information?</span><textarea name="manualWork" rows={4} className="w-full rounded-xl border border-slate-300 px-4 py-3" /></label>
            <label className="block space-y-2"><span className="font-semibold">Which step takes the most time or effort, and why?</span><textarea name="mostTimeConsuming" rows={4} className="w-full rounded-xl border border-slate-300 px-4 py-3" /></label>
            <label className="block space-y-2"><span className="font-semibold">If you could fully automate or eliminate one step in your current workflow, which step would you choose?</span><textarea name="automationWish" rows={4} className="w-full rounded-xl border border-slate-300 px-4 py-3" /></label>
          </section>

          {showVendorWorkflow && (
            <section className="space-y-5 rounded-3xl bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-xl font-bold">5. Vendor and manufacturer information</h2>
              <p className="text-sm text-slate-600">This section appears for architectural, mechanical, and electrical roles because these disciplines often receive product and equipment information from manufacturers or vendors.</p>
              <CheckboxGroup title="How do you usually receive vendor or manufacturer information?" options={vendorSources} name="vendorSources" />
              <label className="block space-y-2"><span className="font-semibold">What types of vendor information do you most often need to transfer into CAD or BIM?</span><textarea name="vendorDataTypes" rows={4} className="w-full rounded-xl border border-slate-300 px-4 py-3" placeholder="Examples: dimensions, connection points, clearances, capacities, electrical loads, tags, model numbers, materials, fire ratings" /></label>
              <label className="block space-y-2"><span className="font-semibold">How much of this information is manually re-entered, redrawn, or recreated in your drawings or models?</span><select name="vendorManualShare" className="w-full rounded-xl border border-slate-300 px-4 py-3"><option>Almost none</option><option>Less than 25%</option><option>25–50%</option><option>50–75%</option><option>More than 75%</option><option>Almost all of it</option></select></label>
              <label className="block space-y-2"><span className="font-semibold">If software could read vendor PDFs, data sheets, schedules, or CAD/BIM files and automatically create or update the relevant CAD/BIM objects, how valuable would that be?</span><select name="vendorAutomationValue" className="w-full rounded-xl border border-slate-300 px-4 py-3"><option>1 — Not valuable</option><option>2 — Slightly valuable</option><option>3 — Moderately valuable</option><option>4 — Very valuable</option><option>5 — Extremely valuable</option></select></label>
              <CheckboxGroup title="What should an automated vendor-data workflow produce?" options={["2D CAD geometry", "3D BIM object or family", "Placement in the drawing/model", "Technical metadata and parameters", "Equipment or door/window schedule", "Tags and annotations", "Connection points and clearances", "Other"]} name="vendorOutputs" />
              <label className="block space-y-2"><span className="font-semibold">What would make you trust—or distrust—an automated vendor-data workflow?</span><textarea name="vendorTrust" rows={4} className="w-full rounded-xl border border-slate-300 px-4 py-3" /></label>
            </section>
          )}

          <section className="rounded-3xl border border-blue-100 bg-blue-50 p-6 sm:p-8">
            <h2 className="text-xl font-bold text-blue-950">Thank you</h2>
            <p className="mt-2 text-sm text-blue-900">This is the first section of our customer discovery study. Later sections will explore pain points, automation opportunities, and interest in early product access.</p>
            <button type="submit" className="mt-5 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700">Save Section 1</button>
          </section>
        </form>
      </div>
    </main>
  );
}
