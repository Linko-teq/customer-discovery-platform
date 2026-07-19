import Link from "next/link";
import SurveyForm from "@/components/SurveyForm";

export const metadata = {
  title: "Customer Discovery Survey",
  description: "A short research survey about reconstructing CAD and BIM deliverables from historical drawings.",
};

export default function SurveyPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:py-16">
      <div className="mx-auto mb-8 max-w-3xl text-center">
        <Link href="/" className="text-sm font-semibold text-blue-700 hover:underline">← Back to overview</Link>
        <h1 className="mt-5 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Engineering Drawing Workflow Survey</h1>
        <p className="mx-auto mt-4 max-w-2xl text-slate-600">
          This anonymous research survey takes about 5 minutes. No account is required, and contact information is optional.
        </p>
      </div>
      <SurveyForm />
      <p className="mx-auto mt-6 max-w-3xl text-center text-xs text-slate-500">
        By submitting, you confirm that you are voluntarily participating in product research. Read our <Link href="/privacy" className="underline">privacy notice</Link>.
      </p>
    </main>
  );
}
