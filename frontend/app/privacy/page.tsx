import Link from "next/link";

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-16">
      <article className="mx-auto max-w-3xl rounded-3xl bg-white p-8 shadow-xl shadow-slate-200/60 sm:p-12">
        <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">Privacy notice</p>
        <h1 className="mt-3 text-3xl font-bold text-slate-950">How survey information is used</h1>
        <div className="mt-8 space-y-5 leading-7 text-slate-600">
          <p>This survey supports early-stage product research about converting historical engineering drawings into usable CAD and BIM deliverables.</p>
          <p>No account is required. Your professional role, organization size, workflow, software and challenges are collected to understand market needs.</p>
          <p>Your email address is optional. It will only be used for a follow-up interview or early-access invitation when you also consent to being contacted.</p>
          <p>Please do not include confidential project, client, employer or personal information in the comments field.</p>
          <p>Survey responses are stored in a restricted database and are not intended to be sold or used for unrelated advertising.</p>
        </div>
        <Link href="/survey" className="mt-8 inline-flex rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700">Return to survey</Link>
      </article>
    </main>
  );
}
