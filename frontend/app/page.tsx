import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <section className="mx-auto max-w-5xl px-6 py-20 text-center sm:py-28">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-700">Customer discovery research</p>
        <h1 className="mx-auto mt-5 max-w-4xl text-4xl font-bold tracking-tight text-slate-950 sm:text-6xl">
          Help shape AI-assisted reconstruction of engineering drawings
        </h1>
        <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">
          We are researching how engineering teams recreate CAD and BIM deliverables from scanned historical drawings, PDFs and conceptual plans.
        </p>

        <div className="mx-auto mt-8 grid max-w-2xl gap-3 text-left text-sm text-slate-600 sm:grid-cols-3">
          <div className="rounded-2xl border border-blue-100 bg-white p-4"><strong className="block text-slate-900">About 5 minutes</strong>Short, focused questions</div>
          <div className="rounded-2xl border border-blue-100 bg-white p-4"><strong className="block text-slate-900">No account needed</strong>Participate anonymously</div>
          <div className="rounded-2xl border border-blue-100 bg-white p-4"><strong className="block text-slate-900">Email is optional</strong>Only for approved follow-up</div>
        </div>

        <Link href="/survey" className="mt-10 inline-flex rounded-xl bg-blue-600 px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700">
          Start survey
        </Link>
        <p className="mt-5 text-sm text-slate-500">
          By participating, you acknowledge our <Link href="/privacy" className="font-medium text-blue-700 underline">privacy notice</Link>.
        </p>
      </section>
    </main>
  );
}
