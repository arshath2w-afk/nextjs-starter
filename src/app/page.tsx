import Link from "next/link";

export default function Home() {
  return (
    <main className="font-sans min-h-screen section-gradient">
      {/* Hero */}
      <section className="relative overflow-hidden pt-20 pb-28 sm:pt-28 sm:pb-32">
        {/* ornamental glow */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[900px] rounded-full bg-emerald-500/5 blur-[120px]" />
          <div className="absolute top-10 right-6 w-60 h-60 rounded-full bg-yellow-500/10 blur-[80px]" />
        </div>

        <div className="relative mx-auto max-w-6xl px-6">
          <div className="flex flex-col items-center text-center gap-6">
            <div className="heading-ar text-3xl sm:text-5xl font-bold tracking-tight text-emerald-300 animate-float">
              ◥◣ دار الحق ◢◤
            </div>
            <h1 className="text-[34px] sm:text-5xl font-extrabold leading-tight">
              Dar al‑Haqq
            </h1>
            <p className="text-lg sm:text-xl text-emerald-200/90">
              “The Fortress of Truth in a Time of Fitnah”
            </p>

            <p className="max-w-2xl text-balance text-base sm:text-lg text-foreground/85">
              A community built upon Qur&apos;an, Sunnah, and the understanding of the righteous predecessors (al‑Salaf al‑Ṣāliḥ). Open to all who seek the truth, to learn, explore, and ask sincere questions.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="https://discord.gg/adcBwXt6Xq"
                className="animate-pulse-glow inline-flex items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-500/20 px-6 py-3 text-lg font-semibold text-emerald-100 hover:bg-emerald-500/30 hover:border-emerald-300/50 transition"
              >
                Join the Server
                <span aria-hidden className="text-emerald-300">→</span>
              </Link>
              <a
                href="#features"
                className="inline-flex items-center gap-2 rounded-full border border-foreground/20 px-6 py-3 text-lg font-semibold hover:bg-white/5 transition"
              >
                Explore Features
              </a>
            </div>
          </div>
        </div>

        {/* decorative divider */}
        <div className="relative mt-16">
          <div className="mx-auto w-[92%] h-px bg-gradient-to-r from-transparent via-emerald-400/40 to-transparent" />
        </div>
      </section>

      {/* Features */}
      <section id="features" className="relative py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[
              { title: "Female‑Only Section", emoji: "🧕🏽", desc: "Private space curated for sisters." },
              { title: "Male‑Only Section", emoji: "🧔", desc: "Dedicated area for brothers." },
              { title: "General Chat • Memes • Roles • Pfps", emoji: "🌹", desc: "A vibrant lounge with roles, memes, and profile packs." },
              { title: "Islamic Knowledge", emoji: "🕋", desc: "Daily Ayāt, Ḥadīth reminders, wisdom, and tajwīd tips." },
              { title: "Debates • Halls • Refutations • Charity", emoji: "🖋️", desc: "Structured discussions, clarifications, and community projects." },
              { title: "Voice Chats • Study Groups • Naasheed", emoji: "🎙️", desc: "Live study circles, helpful sessions, and uplifting audio." },
              { title: "Madhhab • ʿAqīdah • Salafiyyah", emoji: "📚", desc: "Resources explaining methodology and creed with curated PDFs." },
              { title: "Built for: Ḥaqq ☝", emoji: "⚔️", desc: "Striving for clarity, sincerity, and steadfastness." },
            ].map((f, idx) => (
              <div
                key={idx}
                className="card rounded-xl p-5 sm:p-6 transition hover:scale-[1.02] hover:border-emerald-300/40"
              >
                <div className="flex items-center gap-3">
                  <div className="text-2xl">{f.emoji}</div>
                  <h3 className="text-lg sm:text-xl font-semibold">{f.title}</h3>
                </div>
                <p className="mt-2 text-sm sm:text-base text-foreground/80">{f.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <span className="inline-block rounded-full bg-white/5 px-4 py-2 text-sm text-foreground/70">
              Most is still under construction — new rooms and resources are added regularly.
            </span>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="relative py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-6">
          <div className="text-center">
            <h2 className="heading-ar text-2xl sm:text-3xl font-bold">Our Principles</h2>
            <p className="mt-3 text-foreground/85">
              We aim to maintain an environment of sincerity, knowledge, and mutual respect. Content promotes Qur&apos;ān and Sunnah upon the understanding of the salaf and avoids harmful or unlawful material.
            </p>
          </div>

          <ul className="mt-8 grid sm:grid-cols-2 gap-4">
            {[
              "Adab and respectful discourse at all times",
              "Verification of claims with reliable sources",
              "No unlawful or harmful content",
              "Moderation focused on clarity and safety for all members",
            ].map((p, i) => (
              <li key={i} className="card rounded-lg p-4">
                <div className="flex items-center gap-2">
                  <span className="text-emerald-300">﴾</span>
                  <span>{p}</span>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-10 text-center">
            <Link
              href="https://discord.gg/adcBwXt6Xq"
              className="inline-flex items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-500/20 px-6 py-3 text-base font-semibold hover:bg-emerald-500/30 transition"
            >
              Join the Haqq. Leave the Bāṭil.
              <span aria-hidden className="text-emerald-300">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-white/10">
        <div className="mx-auto max-w-6xl px-6 py-10 sm:py-12">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-sm text-foreground/70">
              © {new Date().getFullYear()} Dar al‑Haqq. All rights reserved.
            </div>
            <div className="flex items-center gap-4">
              <Link
                href="https://discord.gg/adcBwXt6Xq"
                className="rounded-full border border-foreground/20 px-4 py-2 text-sm hover:bg-white/5 transition"
              >
                Discord Invite
              </Link>
              <a
                href="#features"
                className="rounded-full border border-foreground/20 px-4 py-2 text-sm hover:bg-white/5 transition"
              >
                Features
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
