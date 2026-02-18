import Image from "next/image";
import Link from "next/link";

const EMAIL = "clubrella@gmail.com";

function Container({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto w-full max-w-6xl px-5 md:px-8">{children}</div>;
}

function GlowPill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-[rgba(121,255,182,0.22)] bg-[rgba(121,255,182,0.08)] px-4 py-2 text-xs text-[rgba(233,255,246,0.85)]">
      <span className="h-2 w-2 rounded-full bg-[#79FFB6] shadow-[0_0_18px_rgba(121,255,182,0.55)]" />
      {children}
    </span>
  );
}

function Button({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost";
}) {
  const base =
    "inline-flex items-center justify-center rounded-2xl px-6 py-3 text-sm font-semibold transition active:scale-[0.99]";
  const primary =
    "bg-[#79FFB6] text-[#052019] shadow-[0_0_40px_rgba(121,255,182,0.25)] hover:brightness-110";
  const ghost =
    "border border-[rgba(121,255,182,0.22)] bg-[rgba(8,26,24,0.45)] text-[#E9FFF6] hover:bg-[rgba(8,26,24,0.70)]";
  return (
    <Link className={`${base} ${variant === "primary" ? primary : ghost}`} href={href}>
      {children}
    </Link>
  );
}

function Card({
  title,
  desc,
  badge,
}: {
  title: string;
  desc: string;
  badge?: string;
}) {
  return (
    <div className="rounded-[28px] border border-[rgba(121,255,182,0.18)] bg-[rgba(8,26,24,0.45)] p-6 shadow-[0_0_0_1px_rgba(121,255,182,0.05)]">
      {badge ? (
        <div className="inline-flex rounded-full border border-[rgba(121,255,182,0.18)] bg-[rgba(121,255,182,0.08)] px-3 py-1 text-[11px] text-[rgba(233,255,246,0.78)]">
          {badge}
        </div>
      ) : null}
      <div className="mt-3 text-lg font-semibold">{title}</div>
      <div className="mt-2 text-sm leading-relaxed text-[rgba(233,255,246,0.72)]">{desc}</div>
    </div>
  );
}

function SectionTitle({
  eyebrow,
  title,
  desc,
}: {
  eyebrow: string;
  title: string;
  desc: string;
}) {
  return (
    <div className="max-w-2xl">
      <GlowPill>{eyebrow}</GlowPill>
      <h2 className="mt-5 text-3xl font-extrabold tracking-tight md:text-4xl">{title}</h2>
      <p className="mt-3 text-[rgba(233,255,246,0.72)]">{desc}</p>
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen overflow-hidden">
      {/* NAV */}
      <div className="sticky top-0 z-50 border-b border-[rgba(121,255,182,0.14)] bg-[rgba(4,22,21,0.68)] backdrop-blur">
        <Container>
          <div className="flex h-16 items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <div className="relative h-9 w-9 overflow-hidden rounded-xl border border-[rgba(121,255,182,0.22)] bg-[rgba(121,255,182,0.08)]">
                <Image src="/logo.png" alt="Clubrella" fill className="object-contain p-1.5" />
              </div>
              <div className="leading-tight">
                <div className="text-sm font-extrabold tracking-wide">CLUBRELLA</div>
                <div className="text-xs text-[rgba(233,255,246,0.65)]">Leeds nightlife</div>
              </div>
            </Link>

            <div className="hidden items-center gap-6 text-sm md:flex">
              <Link className="text-[rgba(233,255,246,0.72)] hover:text-white" href="#students">
                For students
              </Link>
              <Link className="text-[rgba(233,255,246,0.72)] hover:text-white" href="#clubs">
                For clubs
              </Link>
              <Link className="text-[rgba(233,255,246,0.72)] hover:text-white" href="#faq">
                FAQ
              </Link>
              <Button href={`mailto:${EMAIL}?subject=Clubrella%20Partnership`}>
                Email us
              </Button>
            </div>

            <div className="md:hidden">
              <Button href="#clubs" variant="ghost">
                For Clubs
              </Button>
            </div>
          </div>
        </Container>
      </div>

      {/* HERO */}
      <section className="relative">
        <div className="absolute inset-0">
          <div className="absolute inset-0 opacity-[0.38] [background-size:56px_56px] [background-image:linear-gradient(rgba(121,255,182,0.11)_1px,transparent_1px),linear-gradient(90deg,rgba(121,255,182,0.11)_1px,transparent_1px)]" />
          <div className="absolute inset-0 [background:radial-gradient(circle_at_50%_15%,rgba(121,255,182,0.22),transparent_55%)]" />
        </div>

        <div className="pointer-events-none absolute -right-24 top-12 h-[520px] w-[520px] rounded-[90px] bg-gradient-to-br from-[rgba(121,255,182,0.28)] via-[rgba(41,243,165,0.14)] to-transparent opacity-90 [animation:drift_9s_ease-in-out_infinite]" />
        <div className="pointer-events-none absolute -left-28 top-28 h-[460px] w-[460px] rounded-[120px] bg-gradient-to-tr from-[rgba(121,255,182,0.16)] via-transparent to-[rgba(41,243,165,0.10)] opacity-90 [animation:drift_11s_ease-in-out_infinite]" />

        <Container>
          <div className="relative grid items-start gap-10 py-14 md:grid-cols-2 md:py-24">
            {/* Left */}
            <div>
              <GlowPill>Leeds launch • made by students</GlowPill>

              <h1 className="mt-6 text-5xl font-extrabold tracking-tight md:text-7xl">
                Own the <span className="text-[#79FFB6]">night</span>.
                <span className="block text-[rgba(233,255,246,0.92)]">Bring the whole group.</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[rgba(233,255,246,0.72)] md:text-lg">
                Clubrella is a Leeds nightlife app built to make clubbing cheaper, easier, and more exciting —
                with social planning, venue discovery, and games that turn nights out into a competition with your friends.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href="#students">See why students love it</Button>
                <Button href="#clubs" variant="ghost">
                  I’m a venue
                </Button>
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-[rgba(121,255,182,0.18)] bg-[rgba(8,26,24,0.35)] p-4">
                  <div className="text-sm font-semibold text-[#E9FFF6]">Decide faster</div>
                  <div className="mt-1 text-xs text-[rgba(233,255,246,0.65)]">No more group chaos</div>
                </div>
                <div className="rounded-2xl border border-[rgba(121,255,182,0.18)] bg-[rgba(8,26,24,0.35)] p-4">
                  <div className="text-sm font-semibold text-[#E9FFF6]">Spend smarter</div>
                  <div className="mt-1 text-xs text-[rgba(233,255,246,0.65)]">Cheaper nights out</div>
                </div>
                <div className="rounded-2xl border border-[rgba(121,255,182,0.18)] bg-[rgba(8,26,24,0.35)] p-4">
                  <div className="text-sm font-semibold text-[#E9FFF6]">Play together</div>
                  <div className="mt-1 text-xs text-[rgba(233,255,246,0.65)]">Points + Bingo</div>
                </div>
              </div>
            </div>

            {/* Right: poster showcase + stats + brand */}
            <div className="relative">
              <div className="absolute -top-6 right-2 h-20 w-20 rounded-3xl border border-[rgba(121,255,182,0.22)] bg-[rgba(121,255,182,0.10)] shadow-[0_0_60px_rgba(121,255,182,0.22)] [animation:floaty_5s_ease-in-out_infinite]" />
              <div className="absolute -bottom-8 left-6 h-28 w-28 rounded-[34px] border border-[rgba(121,255,182,0.18)] bg-[rgba(8,26,24,0.40)] [animation:floaty_6s_ease-in-out_infinite]" />

              <div className="relative overflow-hidden rounded-[38px] border border-[rgba(121,255,182,0.20)] bg-[rgba(8,26,24,0.45)] shadow-[0_0_70px_rgba(121,255,182,0.18)]">
                <div className="absolute inset-0 opacity-50 [background:radial-gradient(circle_at_50%_25%,rgba(121,255,182,0.18),transparent_55%)]" />
                <div className="relative p-5 md:p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="relative h-10 w-10 overflow-hidden rounded-2xl border border-[rgba(121,255,182,0.22)] bg-[rgba(121,255,182,0.10)]">
                        <Image src="/logo.png" alt="Logo" fill className="object-contain p-1.5" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold">Clubrella</div>
                        <div className="text-xs text-[rgba(233,255,246,0.65)]">Leeds nightlife</div>
                      </div>
                    </div>
                    <span className="rounded-full border border-[rgba(121,255,182,0.20)] bg-[rgba(121,255,182,0.08)] px-3 py-1 text-xs text-[rgba(233,255,246,0.78)]">
                      Student-first
                    </span>
                  </div>

                  <div className="mt-5 overflow-hidden rounded-[26px] border border-[rgba(121,255,182,0.18)] bg-black/20">
                    <Image
                      src="/splash_poster.png"
                      alt="Clubrella poster"
                      width={900}
                      height={1200}
                      className="h-auto w-full object-cover"
                      priority
                    />
                  </div>

                  <div className="mt-5 grid grid-cols-3 gap-3">
                    <div className="rounded-2xl border border-[rgba(121,255,182,0.18)] bg-[rgba(8,26,24,0.35)] p-3">
                      <div className="text-xs text-[rgba(233,255,246,0.65)]">Focus</div>
                      <div className="mt-1 text-sm font-semibold">Leeds only</div>
                    </div>
                    <div className="rounded-2xl border border-[rgba(121,255,182,0.18)] bg-[rgba(8,26,24,0.35)] p-3">
                      <div className="text-xs text-[rgba(233,255,246,0.65)]">Nights</div>
                      <div className="mt-1 text-sm font-semibold">Thu–Sat</div>
                    </div>
                    <div className="rounded-2xl border border-[rgba(121,255,182,0.18)] bg-[rgba(8,26,24,0.35)] p-3">
                      <div className="text-xs text-[rgba(233,255,246,0.65)]">Vibe</div>
                      <div className="mt-1 text-sm font-semibold">Social</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-[28px] border border-[rgba(121,255,182,0.18)] bg-[rgba(8,26,24,0.45)] p-6">
                  <div className="text-xs text-[rgba(233,255,246,0.65)]">What it feels like</div>
                  <div className="mt-2 text-sm leading-relaxed text-[rgba(233,255,246,0.78)]">
                    “It’s like a night-out group chat… but actually organised — and competitive.”
                  </div>
                  <div className="mt-3 text-xs text-[rgba(233,255,246,0.55)]">— early student feedback vibe</div>
                </div>
                <div className="rounded-[28px] border border-[rgba(121,255,182,0.18)] bg-[rgba(8,26,24,0.45)] p-6">
                  <div className="text-xs text-[rgba(233,255,246,0.65)]">Why venues care</div>
                  <div className="mt-2 text-sm leading-relaxed text-[rgba(233,255,246,0.78)]">
                    We track measurable intent: discovery views, map taps, “I’m going”, shares, and repeat nights.
                  </div>
                  <div className="mt-3 text-xs text-[rgba(233,255,246,0.55)]">Sell outcomes, not listings.</div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* STUDENTS */}
      <section id="students" className="relative py-16 md:py-24">
        <Container>
          <SectionTitle
            eyebrow="For students"
            title="Stop overthinking the move."
            desc="Clubrella makes it easy to pick the vibe, lock the plan, and keep everyone together — then turns the night into a game that everyone wants to win."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <Card
              badge="Discovery"
              title="Find the best vibe fast"
              desc="Curated Leeds venues with quick info so you’re not doom-scrolling Instagram at 10pm."
            />
            <Card
              badge="Social planning"
              title="Make plans that actually stick"
              desc="Tap “I’m going” and share the plan instantly so the group stops splitting into 4 different moves."
            />
            <Card
              badge="Games"
              title="Bingo + points + leaderboard"
              desc="Complete tasks through the night, earn points, and compete against your friends — nightly bragging rights."
            />
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <Card
              badge="Cheaper nights"
              title="More value, less waste"
              desc="The goal is simple: help students spend smarter and still have a better night. Better decisions → fewer expensive mistakes."
            />
            <Card
              badge="Built in Leeds"
              title="Local focus = better picks"
              desc="We’re starting Leeds-only to make the experience tight, accurate, and genuinely useful instead of generic."
            />
          </div>
        </Container>
      </section>

      {/* CLUBS */}
      <section id="clubs" className="relative py-16 md:py-24">
        <div className="pointer-events-none absolute inset-0 opacity-[0.25] [background:radial-gradient(circle_at_80%_40%,rgba(121,255,182,0.22),transparent_55%)]" />
        <Container>
          <SectionTitle
            eyebrow="For clubs & venues"
            title="We drive measurable intent."
            desc="Clubrella is built around the moment students decide where to go. Venues don’t need “exposure” — they need trackable outcomes."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <Card
              title="Featured placement"
              desc="Get boosted in discovery when students are deciding the move (Thu–Sat)."
            />
            <Card
              title="Promo slots"
              desc="Time promotions to peak decision moments and drive clicks → directions → arrivals."
            />
            <Card
              title="Simple reporting"
              desc="Track views, map taps, “I’m going”, shares, and repeat interest — clean and readable."
            />
          </div>

          <div className="mt-10 rounded-[36px] border border-[rgba(121,255,182,0.18)] bg-[rgba(8,26,24,0.55)] p-8 md:p-10">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="text-xl font-semibold">Want to be an early Leeds partner?</div>
                <div className="mt-2 text-sm text-[rgba(233,255,246,0.72)]">
                  We’re onboarding a small number of venues for an early pilot. Email us and we’ll reply with next steps.
                </div>
                <div className="mt-3 text-sm">
                  <span className="text-[rgba(233,255,246,0.65)]">Email: </span>
                  <a className="text-[#79FFB6] hover:underline" href={`mailto:${EMAIL}?subject=Clubrella%20Partnership`}>
                    {EMAIL}
                  </a>
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Button href={`mailto:${EMAIL}?subject=Clubrella%20Partnership&body=Hi%20Clubrella%2C%0D%0A%0D%0AWe%27re%20interested%20in%20partnering.%20Our%20venue%20name%20is%3A%20%0D%0AWe%27d%20like%20to%20hear%20about%20the%20pilot%20and%20metrics.%0D%0A%0D%0AThanks%2C`}>
                  Email partnership
                </Button>
                <Button href="#faq" variant="ghost">
                  Read FAQ
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section id="faq" className="relative py-16 md:py-24">
        <Container>
          <SectionTitle
            eyebrow="FAQ"
            title="Quick answers"
            desc="Keep it simple. If you’re a venue, just email us and we’ll send pilot details."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-[28px] border border-[rgba(121,255,182,0.18)] bg-[rgba(8,26,24,0.45)] p-6">
              <div className="text-sm font-semibold">Is this only Leeds?</div>
              <div className="mt-2 text-sm text-[rgba(233,255,246,0.72)]">
                Yes — Leeds-only to start so the recommendations and experience are genuinely strong.
              </div>
            </div>

            <div className="rounded-[28px] border border-[rgba(121,255,182,0.18)] bg-[rgba(8,26,24,0.45)] p-6">
              <div className="text-sm font-semibold">What makes Clubrella different?</div>
              <div className="mt-2 text-sm text-[rgba(233,255,246,0.72)]">
                It’s not just a list. It’s social planning + games + leaderboard = nights people want to repeat.
              </div>
            </div>

            <div className="rounded-[28px] border border-[rgba(121,255,182,0.18)] bg-[rgba(8,26,24,0.45)] p-6">
              <div className="text-sm font-semibold">How do venues benefit?</div>
              <div className="mt-2 text-sm text-[rgba(233,255,246,0.72)]">
                We focus on intent metrics: map taps, “I’m going”, shares, and repeat interest — not vague “reach”.
              </div>
            </div>

            <div className="rounded-[28px] border border-[rgba(121,255,182,0.18)] bg-[rgba(8,26,24,0.45)] p-6">
              <div className="text-sm font-semibold">How do we partner?</div>
              <div className="mt-2 text-sm text-[rgba(233,255,246,0.72)]">
                Email <a className="text-[#79FFB6] hover:underline" href={`mailto:${EMAIL}?subject=Clubrella%20Partnership`}>{EMAIL}</a> and we’ll reply with pilot options.
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button href={`mailto:${EMAIL}?subject=Clubrella%20Partnership`}>Email us</Button>
            <Button href="#students" variant="ghost">Back to students</Button>
          </div>
        </Container>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[rgba(121,255,182,0.14)] bg-[rgba(4,22,21,0.70)]">
        <Container>
          <div className="flex flex-col gap-4 py-10 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3">
              <div className="relative h-9 w-9 overflow-hidden rounded-xl border border-[rgba(121,255,182,0.22)] bg-[rgba(121,255,182,0.08)]">
                <Image src="/logo.png" alt="Clubrella" fill className="object-contain p-1.5" />
              </div>
              <div>
                <div className="text-sm font-extrabold tracking-wide">CLUBRELLA</div>
                <div className="text-xs text-[rgba(233,255,246,0.60)]">Leeds nightlife • student-first</div>
              </div>
            </div>

            <div className="text-xs text-[rgba(233,255,246,0.60)]">
              Partnerships:{" "}
              <a className="text-[#79FFB6] hover:underline" href={`mailto:${EMAIL}?subject=Clubrella%20Partnership`}>
                {EMAIL}
              </a>
              <div className="mt-2">© {new Date().getFullYear()} Clubrella</div>
            </div>
          </div>
        </Container>
      </footer>
    </div>
  );
}
