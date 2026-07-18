import Link from "next/link";

export default function ThankYouPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6 py-16">
      <section className="w-full max-w-xl rounded-3xl bg-white p-8 text-center shadow-xl shadow-slate-200/60 sm:p-12">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-2xl text-emerald-700">✓</div>
        <h1 className="mt-6 text-3xl font-bold text-slate-950">Thank you for your feedback</h1>
        <p className="mt-4 leading-7 text-slate-600">
          Your response will help us understand how engineering teams work with historical drawings and where AI-assisted reconstruction could provide real value.
        </p>
        <p className="mt-3 text-sm text-slate-500">
          We will only contact you when you supplied an email address and agreed to follow-up contact.
        </p>
        <Link href="/" className="mt-8 inline-flex rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700">
          Return home
        </Link>
      </section>
    </main>
  );
}
