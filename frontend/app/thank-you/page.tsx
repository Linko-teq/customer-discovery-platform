export default function ThankYouPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-16 text-slate-900">
      <div className="mx-auto max-w-2xl rounded-3xl bg-white p-10 text-center shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-2xl text-emerald-700">✓</div>
        <h1 className="mt-6 text-3xl font-bold">Thank you</h1>
        <p className="mt-4 text-slate-600">Your response has been saved successfully and will help us prioritize real engineering problems rather than assumptions.</p>
        <a href="/" className="mt-8 inline-flex rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700">Return to Customer Discovery</a>
      </div>
    </main>
  );
}
