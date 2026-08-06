import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <section className="max-w-5xl mx-auto px-6 py-24 text-center">
        <h1 className="text-5xl font-bold">Customer Discovery Platform</h1>

        <p className="mt-6 text-xl text-gray-600">
          AI-Powered Drawing Reconstruction Startup
        </p>

        <p className="mt-6 text-lg text-gray-500">
          Help us understand how engineering teams recreate CAD and BIM
          deliverables from scanned historical drawings, PDFs and conceptual
          architectural plans.
        </p>

        <Link
          href="/survey"
          className="mt-10 inline-block rounded-lg bg-blue-600 px-8 py-3 text-white hover:bg-blue-700"
        >
          Start Survey
        </Link>
      </section>
    </main>
  );
}
