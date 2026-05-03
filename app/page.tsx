export default function Home() {
  const features = [
    'Bulk-schedule posts across all your GMB locations',
    'Auto-post with local event & holiday integration',
    'Performance analytics per location',
    'Photo & offer post templates',
    'Post calendar with drag-and-drop scheduling',
    'Unlimited locations on one dashboard',
  ]

  const faqs = [
    {
      q: 'How does the Google My Business connection work?',
      a: 'After subscribing, you authorize access via Google OAuth. We use the official GMB API to schedule and publish posts on your behalf — no manual copy-pasting required.',
    },
    {
      q: 'Can I manage multiple locations?',
      a: 'Yes. The dashboard supports unlimited GMB locations under one account. Bulk-select locations and publish the same post everywhere in one click.',
    },
    {
      q: 'What happens if I cancel my subscription?',
      a: 'Scheduled posts that have already been published stay live on Google. Future scheduled posts will pause and no new posts will be sent until you resubscribe.',
    },
  ]

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          Local Business Tool
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Bulk-Schedule Google My Business Posts
          <span className="text-[#58a6ff]"> Across Every Location</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          One dashboard to create, schedule, and auto-publish GMB content to all your locations — with local event integration and per-location analytics.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start Scheduling — $9/mo
        </a>
        <ul className="mt-10 grid sm:grid-cols-2 gap-3 text-left max-w-xl mx-auto">
          {features.map((f) => (
            <li key={f} className="flex items-start gap-2 text-sm text-[#8b949e]">
              <span className="text-[#58a6ff] mt-0.5">✓</span>
              {f}
            </li>
          ))}
        </ul>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="rounded-2xl border border-[#30363d] bg-[#161b22] p-8 text-center">
          <p className="text-xs uppercase tracking-widest text-[#58a6ff] mb-2">All-Inclusive Plan</p>
          <div className="text-5xl font-bold text-white mb-1">$9</div>
          <div className="text-[#8b949e] text-sm mb-6">per month · cancel anytime</div>
          <ul className="text-left space-y-2 mb-8">
            {features.map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                {f}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors text-sm"
          >
            Get Started Now
          </a>
          <p className="mt-3 text-xs text-[#8b949e]">Powered by Lemon Squeezy · Secure checkout</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {faqs.map(({ q, a }) => (
            <div key={q} className="border border-[#30363d] rounded-xl p-6 bg-[#161b22]">
              <h3 className="font-semibold text-white mb-2">{q}</h3>
              <p className="text-sm text-[#8b949e] leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center pb-10 text-xs text-[#484f58]">
        © {new Date().getFullYear()} GMB Post Scheduler. All rights reserved.
      </footer>
    </main>
  )
}
