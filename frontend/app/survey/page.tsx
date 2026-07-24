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

const transferNeeds: Record<string, string[]> = {
  Architecture: ["Levels", "Rooms and spaces", "Doors and windows", "Walls and partitions", "Ceilings", "Finishes", "Vendor objects and schedules"],
  "Structural Engineering": ["Grids", "Levels", "Columns", "Beams", "Bearing or shear walls", "Slabs", "Openings", "Support conditions", "Approximate member sizes"],
  "Civil Engineering": ["Survey control", "Contours", "Property lines", "Existing utilities", "Road alignments", "Drainage features", "Coordinate systems"],
  "Mechanical Engineering": ["Rooms and spaces", "Levels", "Ceilings", "Shafts", "Openings", "Equipment locations", "Structural supports", "Clearance zones"],
  "Electrical Engineering": ["Rooms and spaces", "Levels", "Ceilings", "Panels", "Equipment locations", "Cable routes", "Openings", "Structural supports"],
  Other: ["Geometry", "Symbols", "Text and annotations", "Levels or grids", "Object metadata"],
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

const textAreaClass = "w-full rounded-xl border border-slate-300 px-4 py-3";
const selectClass = "w-full rounded-xl border border-slate-300 px-4 py-3";

export default function SurveyPage() {
  const [discipline, setDiscipline] = useState("Structural Engineering");
  const taskOptions = useMemo(() => disciplineTasks[discipline] ?? disciplineTasks.Other, [discipline]);
  const transferOptions = useMemo(() => transferNeeds[discipline] ?? transferNeeds.Other, [discipline]);
  const showVendorWorkflow = ["Architecture", "Mechanical Engineering", "Electrical Engineering"].includes(discipline);

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 text-slate-900">
      <div className="mx-auto max-w-4xl">
        <header className="mb-8 rounded-3xl bg-white p-6 shadow-sm sm:p-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">Customer Discovery Survey</p>
          <h1 className="text-3xl font-bold sm:text-4xl">Engineering Workflow, Pain Points, and Automation Opportunities</h1>
          <p className="mt-4 max-w-3xl text-slate-600">We want to understand your real workflow, the tools you already use, and where automation could create measurable value. Please answer based on recent projects.</p>
          <p className="mt-3 text-sm text-slate-500">Estimated time: 15–20 minutes</p>
        </header>

        <form className="space-y-6">
          <section className="space-y-5 rounded-3xl bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-bold">1. About your role</h2>
            <label className="block space-y-2"><span className="font-semibold">What is your current role or job title?</span><input name="jobTitle" required className={textAreaClass} placeholder="e.g., Senior Structural Engineer, Architect, BIM Coordinator" /></label>
            <label className="block space-y-2"><span className="font-semibold">Which discipline best describes your work?</span><select name="discipline" value={discipline} onChange={(e) => setDiscipline(e.target.value)} className={selectClass}>{disciplines.map((option) => <option key={option}>{option}</option>)}</select></label>
            <label className="block space-y-2"><span className="font-semibold">How many years of professional experience do you have?</span><select name="experience" className={selectClass}><option>Less than 2 years</option><option>2–5 years</option><option>6–10 years</option><option>11–20 years</option><option>More than 20 years</option></select></label>
          </section>

          <section className="space-y-5 rounded-3xl bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-bold">2. Project mix</h2>
            <CheckboxGroup title="Which project sectors have you worked in during the past 12 months?" options={sectors} name="sectors" />
            <label className="block space-y-2"><span className="font-semibold">Roughly what percentage of your work is in each selected sector?</span><textarea name="sectorSplit" rows={3} className={textAreaClass} placeholder="Example: 40% commercial, 30% residential, 20% transportation, 10% other" /></label>
            <CheckboxGroup title="At which project stages are you most often involved?" options={projectStages} name="projectStages" />
          </section>

          <section className="space-y-5 rounded-3xl bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-bold">3. Existing conditions and source drawings</h2>
            <label className="block space-y-2"><span className="font-semibold">Approximately what percentage of your projects involve existing buildings, facilities, or infrastructure?</span><input name="existingProjectPercent" type="range" min="0" max="100" step="10" className="w-full" /><div className="flex justify-between text-xs text-slate-500"><span>0%</span><span>50%</span><span>100%</span></div></label>
            <CheckboxGroup title="For existing-condition projects, how do you usually receive the available information?" options={existingFormats} name="existingFormats" />
            <label className="block space-y-2"><span className="font-semibold">How reliable are the existing drawings you receive?</span><select name="drawingReliability" className={selectClass}><option>Usually accurate and complete</option><option>Mostly usable, but require some cleanup or verification</option><option>Often incomplete, outdated, or inconsistent</option><option>Frequently poor quality or difficult to interpret</option><option>No existing drawings are usually available</option></select></label>
            <label className="block space-y-2"><span className="font-semibold">What are the most common issues with existing information?</span><textarea name="existingIssues" rows={4} className={textAreaClass} placeholder="Examples: low-resolution scans, missing dimensions, outdated revisions, no scale, inconsistent layers, unclear symbols" /></label>
          </section>

          <section className="space-y-5 rounded-3xl bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-bold">4. Your actual workflow</h2>
            <label className="block space-y-2"><span className="font-semibold">Please walk us through what you do from the moment you receive source drawings or project information until your first usable deliverable is ready.</span><textarea name="workflowNarrative" rows={7} required className={textAreaClass} placeholder="Include handoffs, reviews, software, and any manual reconstruction work." /></label>
            <CheckboxGroup title={`Does your ${discipline.toLowerCase()} workflow typically include any of the following activities?`} options={taskOptions} name="disciplineTasks" />
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <h3 className="font-bold">For the activities you selected above</h3>
              <label className="mt-4 block space-y-2"><span className="font-semibold">Which activities take the largest share of project time, and approximately what percentage?</span><textarea name="taskTimeShare" rows={4} className={textAreaClass} /></label>
              <label className="mt-4 block space-y-2"><span className="font-semibold">Which activities are mostly manual? Estimate the manual share from 0% to 100%.</span><textarea name="taskManualShare" rows={4} className={textAreaClass} /></label>
              <label className="mt-4 block space-y-2"><span className="font-semibold">Which activities would be most valuable to automate? Rate your top choices from 1 to 5.</span><textarea name="taskAutomationValue" rows={4} className={textAreaClass} /></label>
            </div>
            <label className="block space-y-2"><span className="font-semibold">Which software or tools do you use during this process?</span><textarea name="tools" rows={3} className={textAreaClass} placeholder="Examples: AutoCAD, Revit, Civil 3D, MicroStation, Bluebeam, ETABS, SAP2000, Tekla, Navisworks, GIS, Excel" /></label>
          </section>

          {showVendorWorkflow && (
            <section className="space-y-5 rounded-3xl bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-xl font-bold">5. Vendor and manufacturer information</h2>
              <CheckboxGroup title="How do you usually receive vendor or manufacturer information?" options={vendorSources} name="vendorSources" />
              <label className="block space-y-2"><span className="font-semibold">What types of vendor information do you most often transfer into CAD or BIM?</span><textarea name="vendorDataTypes" rows={4} className={textAreaClass} placeholder="Dimensions, connection points, clearances, capacities, loads, tags, model numbers, materials, fire ratings" /></label>
              <label className="block space-y-2"><span className="font-semibold">How much is manually re-entered, redrawn, or recreated?</span><select name="vendorManualShare" className={selectClass}><option>Almost none</option><option>Less than 25%</option><option>25–50%</option><option>50–75%</option><option>More than 75%</option><option>Almost all of it</option></select></label>
              <label className="block space-y-2"><span className="font-semibold">If software could read vendor documents and automatically create or update CAD/BIM objects, how valuable would that be?</span><select name="vendorAutomationValue" className={selectClass}><option>1 — Not valuable</option><option>2 — Slightly valuable</option><option>3 — Moderately valuable</option><option>4 — Very valuable</option><option>5 — Extremely valuable</option></select></label>
              <CheckboxGroup title="What should an automated vendor-data workflow produce?" options={["2D CAD geometry", "3D BIM object or family", "Placement in the drawing/model", "Technical metadata and parameters", "Equipment or door/window schedule", "Tags and annotations", "Connection points and clearances", "Other"]} name="vendorOutputs" />
            </section>
          )}

          <section className="space-y-5 rounded-3xl bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-bold">6. Pain points and current solutions</h2>
            <label className="block space-y-2"><span className="font-semibold">Which three steps in your current workflow cause the most delay, rework, or frustration?</span><textarea name="topPainPoints" rows={5} className={textAreaClass} /></label>
            <label className="block space-y-2"><span className="font-semibold">When you receive only a PDF, scan, or image of an existing drawing, what do you do first?</span><textarea name="firstStepFromRaster" rows={4} className={textAreaClass} /></label>
            <label className="block space-y-2"><span className="font-semibold">Which elements do you usually identify, trace, redraw, or re-enter manually?</span><textarea name="manualElements" rows={4} className={textAreaClass} placeholder="Examples: grids, levels, walls, columns, beams, doors, windows, rooms, equipment, ducts, pipes, cables, text, dimensions" /></label>
            <label className="block space-y-2"><span className="font-semibold">Have you used any software, service, AI tool, or outsourcing provider to convert, clean, trace, or interpret drawings?</span><select name="usedCurrentSolution" className={selectClass}><option>No</option><option>Yes, regularly</option><option>Yes, occasionally</option><option>Tested one but stopped using it</option></select></label>
            <label className="block space-y-2"><span className="font-semibold">Please name the products or services you used. What worked well, and what did not?</span><textarea name="currentSolutions" rows={5} className={textAreaClass} placeholder="Please include product or company names when possible." /></label>
            <label className="block space-y-2"><span className="font-semibold">How do errors in source drawings or converted files affect your project?</span><textarea name="errorImpact" rows={4} className={textAreaClass} placeholder="Examples: redesign, site verification, coordination issues, schedule delay, liability concerns" /></label>
            <label className="block space-y-2"><span className="font-semibold">What is the biggest uncertainty or risk when starting an existing-condition project?</span><textarea name="existingRisk" rows={4} className={textAreaClass} /></label>
          </section>

          <section className="space-y-5 rounded-3xl bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-bold">7. Automation and data-transfer opportunities</h2>
            <label className="block space-y-2"><span className="font-semibold">What file or model usually starts your discipline-specific design work?</span><select name="startingInput" className={selectClass}>{existingFormats.map((option) => <option key={option}>{option}</option>)}</select></label>
            <label className="block space-y-2"><span className="font-semibold">Before starting design, what preparation is usually required?</span><textarea name="inputPreparation" rows={4} className={textAreaClass} placeholder="Examples: cleaning backgrounds, setting scale, recreating grids and levels, tracing geometry, checking revisions, rebuilding rooms or equipment" /></label>
            <CheckboxGroup title="Which information would be most useful to extract automatically from architectural or existing drawings and transfer into your software?" options={transferOptions} name="transferNeeds" />
            <label className="block space-y-2"><span className="font-semibold">How do you currently transfer this information between AutoCAD, Revit, analysis software, GIS, or discipline-specific tools?</span><textarea name="currentDataTransfer" rows={4} className={textAreaClass} /></label>
            <label className="block space-y-2"><span className="font-semibold">If this transfer were automated, how valuable would it be?</span><select name="transferAutomationValue" className={selectClass}><option>1 — Not valuable</option><option>2 — Slightly valuable</option><option>3 — Moderately valuable</option><option>4 — Very valuable</option><option>5 — Extremely valuable</option></select></label>
            <label className="block space-y-2"><span className="font-semibold">For a converted drawing to be genuinely usable, which output do you need?</span><select name="requiredOutput" className={selectClass}><option>Clean editable 2D CAD geometry</option><option>Layered and tagged DWG/DXF</option><option>Recognized engineering or architectural objects</option><option>Revit/BIM objects with parameters</option><option>Input-ready geometry for analysis software</option><option>GIS-ready data</option><option>Other</option></select></label>
            <label className="block space-y-2"><span className="font-semibold">Which matters most: visual similarity, geometric accuracy, correct object meaning, metadata, or direct compatibility with your software?</span><textarea name="qualityPriority" rows={4} className={textAreaClass} /></label>
            <label className="block space-y-2"><span className="font-semibold">What level of human review would you require before trusting an automated result?</span><select name="reviewExpectation" className={selectClass}><option>Quick visual review only</option><option>Review of uncertain objects or highlighted areas</option><option>Detailed engineer review of all objects</option><option>Independent verification against field conditions</option><option>I would not trust automated output for this work</option></select></label>
          </section>

          <section className="space-y-5 rounded-3xl bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-bold">8. Buying preferences, pricing, and follow-up</h2>
            <label className="block space-y-2"><span className="font-semibold">Which pricing model would your organization prefer?</span><select name="pricingModel" className={selectClass}><option>Pay per drawing or sheet</option><option>Pay per project</option><option>Monthly subscription</option><option>Annual team license</option><option>Enterprise agreement</option><option>Professional service with quoted pricing</option><option>Not sure</option></select></label>
            <label className="block space-y-2"><span className="font-semibold">For converting one typical existing drawing into a usable editable file, what price range seems reasonable?</span><select name="pricePerDrawing" className={selectClass}><option>Less than US$10</option><option>US$10–25</option><option>US$25–50</option><option>US$50–100</option><option>US$100–250</option><option>More than US$250</option><option>It depends on complexity or accuracy</option><option>I cannot estimate</option></select></label>
            <label className="block space-y-2"><span className="font-semibold">What would justify paying more?</span><textarea name="priceDrivers" rows={4} className={textAreaClass} placeholder="Examples: higher accuracy, faster turnaround, engineering-object recognition, BIM output, quality assurance, confidentiality, software integration" /></label>
            <label className="block space-y-2"><span className="font-semibold">Who would normally influence or approve a purchase like this?</span><textarea name="buyerRoles" rows={3} className={textAreaClass} placeholder="Examples: end user, discipline lead, BIM/VDC manager, engineering manager, IT, procurement, owner" /></label>
            <label className="block space-y-2"><span className="font-semibold">Would you be open to a 30–45 minute follow-up interview?</span><select name="followUpInterview" className={selectClass}><option>Yes</option><option>Maybe</option><option>No</option></select></label>
            <label className="block space-y-2"><span className="font-semibold">Would you like to be invited to test an early version of the product?</span><select name="earlyAccess" className={selectClass}><option>Yes</option><option>Maybe</option><option>No</option></select></label>
            <p className="rounded-xl border border-blue-100 bg-blue-50 p-4 text-sm text-blue-900">Selected participants may be invited to an early-access pilot and may receive one month of complimentary product access when the pilot is available. Participation is optional and does not create any purchase or investment commitment.</p>
            <label className="block space-y-2"><span className="font-semibold">Name</span><input name="contactName" className={textAreaClass} /></label>
            <label className="block space-y-2"><span className="font-semibold">Work email</span><input name="contactEmail" type="email" className={textAreaClass} /></label>
            <label className="block space-y-2"><span className="font-semibold">Anything else you would like us to understand?</span><textarea name="finalComments" rows={4} className={textAreaClass} /></label>
          </section>

          <section className="rounded-3xl border border-blue-100 bg-blue-50 p-6 sm:p-8">
            <h2 className="text-xl font-bold text-blue-950">Thank you</h2>
            <p className="mt-2 text-sm text-blue-900">Your input will help us prioritize real engineering problems rather than assumptions.</p>
            <button type="submit" className="mt-5 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700">Submit survey</button>
          </section>
        </form>
      </div>
    </main>
  );
}
