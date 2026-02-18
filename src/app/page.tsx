import Image from "next/image";

const EMAIL = "clubrella@gmail.com";
const INSTA_HANDLE = "clubrella";
const INSTA_URL = `https://instagram.com/${INSTA_HANDLE}`;

export default function Home() {
  return (
    <div className="grain min-h-screen bg-[#031312] text-white">
      {/* Top nav */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#031312]/70 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-3">
            {/* Use the square icon for small slots */}
            <div className="relative h-11 w-11 overflow-hidden rounded-xl neon">
  <Image
    src="/logo.png"
    alt="Clubrella icon"
    fill
    priority
    className="object-contain"
  />
</div>
            <div className="leading-tight">
              <div className="text-sm tracking-[0.2em] text-emerald-200/80">
                CLUBRELLA
              </div>
              <div className="text-xs text-white/60">
                Leeds nightlife • built by students
              </div>
            </div>
          </div>

          <nav className="hidden items-center gap-6 text-sm text-white/70 md:flex">
            <a href="#for-students" className="hover:text-white">
              For students
            </a>
            <a href="#for-clubs" className="hover:text-white">
              For clubs
            </a>
            <a href="#contact" className="hover:text-white">
              Contact
            </a>
            <a
              href={INSTA_URL}
              target="_blank"
              rel="noreferrer"
              className="hover:text-white"
            >
              Instagram
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={INSTA_URL}
              target="_blank"
              rel="noreferrer"
              className="hidden rounded-xl bg-white/5 px-4 py-2 text-sm text-white/80 ring-1 ring-white/12 hover:bg-white/7 md:inline-flex"
            >
              @{INSTA_HANDLE}
            </a>

            <a
              href={`mailto:${EMAIL}?subject=Clubrella%20-%20Club%20Partnership`}
              className="rounded-xl bg-emerald-300/10 px-4 py-2 text-sm text-emerald-100 ring-1 ring-emerald-200/25 hover:bg-emerald-300/15"
            >
              Email us
            </a>
          </div>
        </div>
      </header>

      {/* Floating cinnamon pill */}
      <div className="fixed bottom-5 right-5 z-50">
        <div className="rounded-full bg-white/5 px-4 py-2 text-xs text-white/70 ring-1 ring-white/12 backdrop-blur">
          I LOVE CINNAMON
        </div>
      </div>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/splash_poster.png"
            alt="Clubrella background"
            fill
            priority
            className="object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#031312]/30 via-[#031312]/85 to-[#031312]" />
        </div>

        {/* blobs */}
        <div className="pointer-events-none absolute -left-20 top-24 h-72 w-72 rounded-full bg-emerald-400 blob" />
        <div className="pointer-events-none absolute -right-24 top-10 h-96 w-96 rounded-full bg-cyan-400 blob" />
        <div className="pointer-events-none absolute left-1/2 top-64 h-80 w-80 -translate-x-1/2 rounded-full bg-teal-500 blob" />

        <div className="relative mx-auto max-w-6xl px-5 pb-14 pt-16 md:pb-20 md:pt-24">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-xs text-white/70 ring-1 ring-white/10">
            <span className="h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_20px_rgba(110,255,210,0.6)]" />
            Leeds first • student-first nightlife • games + plans
          </div>

          <div className="mt-7 grid gap-10 md:grid-cols-[1.35fr_0.65fr] md:items-start">
            <div>
              <h1 className="text-balance text-4xl font-semibold tracking-tight md:text-6xl">
                Own the night.
                <span className="block text-emerald-200">
                  Plan. Play. Pull up.
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-pretty text-base text-white/75 md:text-lg">
                Clubrella is a clubbing app made by students for students —
                making nights out{" "}
                <span className="text-emerald-200">cheaper</span>, more{" "}
                <span className="text-emerald-200">social</span>, and way more{" "}
                <span className="text-emerald-200">exciting</span> with games
                that bring your whole group together.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#for-students"
                  className="rounded-2xl bg-emerald-300 px-5 py-3 text-sm font-medium text-[#031312] shadow-[0_0_45px_rgba(110,255,210,0.25)] hover:brightness-105"
                >
                  See what students get
                </a>

                <a
                  href="#for-clubs"
                  className="rounded-2xl bg-white/5 px-5 py-3 text-sm font-medium text-white ring-1 ring-white/12 hover:bg-white/7"
                >
                  For clubs & partners
                </a>

                <a
                  href={INSTA_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-2xl bg-white/5 px-5 py-3 text-sm font-medium text-emerald-100 ring-1 ring-emerald-200/20 hover:bg-white/7"
                >
                  Instagram: @{INSTA_HANDLE}
                </a>
              </div>

              <div className="mt-10 grid gap-3 sm:grid-cols-3">
                <Stat k="Leeds-first" v="Launch city" />
                <Stat k="Student-built" v="Student-focused" />
                <Stat k="Game nights" v="Bingo + points" />
              </div>
            </div>

            {/* Right card */}
            <div className="rounded-3xl bg-white/5 p-5 ring-1 ring-white/10 neon">
              <div className="flex items-center gap-3">
                {/* Square icon slot */}
                <div className="relative h-16 w-16 overflow-hidden rounded-2xl bg-white/5 ring-1 ring-white/10">
  <Image
    src="/logo.png"
    alt="Clubrella icon"
    fill
    className="object-contain"
  />
</div>
                <div>
                  <div className="text-sm font-medium">Clubrella</div>
                  <div className="text-xs text-white/60">
                    Nights out, but organised.
                  </div>
                </div>
              </div>

              <div className="mt-5 space-y-3 text-sm text-white/75">
                <Bullet
                  title="Find venues fast"
                  body="Curated clubs & bars with vibe tags, opening hours, and directions."
                />
                <Bullet
                  title="Make it social"
                  body='Share “I’m going” plans so the group actually commits.'
                />
                <Bullet
                  title="Turn nights into a game"
                  body="Bingo + points keeps everyone locked in, all night."
                />
              </div>

              <div className="mt-5 rounded-2xl bg-[#031312]/60 p-4 ring-1 ring-white/10">
                <div className="text-xs text-white/60">Partners</div>
                <div className="mt-1 text-sm">
                  Want your venue featured? Let’s talk.
                </div>
                <a
                  href={`mailto:${EMAIL}?subject=Clubrella%20-%20Venue%20feature`}
                  className="mt-3 inline-flex w-full items-center justify-center rounded-xl bg-emerald-300 px-4 py-2 text-sm font-medium text-[#031312] hover:brightness-105"
                >
                  Email partnerships
                </a>
              </div>

              <a
                href={INSTA_URL}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex w-full items-center justify-center rounded-xl bg-white/5 px-4 py-2 text-sm font-medium text-white/85 ring-1 ring-white/12 hover:bg-white/7"
              >
                Follow @{INSTA_HANDLE}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* STUDENTS */}
      <section id="for-students" className="mx-auto max-w-6xl px-5 py-14 md:py-20">
        <div className="grid gap-10 md:grid-cols-2 md:items-start">
          <div>
            <div className="inline-flex rounded-full bg-emerald-300/10 px-4 py-2 text-xs text-emerald-100 ring-1 ring-emerald-200/20">
              For students
            </div>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight md:text-4xl">
              Cheaper nights. Better plans. More chaos (the good kind).
            </h2>
            <p className="mt-4 text-white/75">
              No more endless group chats. No more “where are we going?” at 11:30.
              Clubrella helps your group lock the plan, then makes the night feel like an event.
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <Card
                title="Venue discovery"
                body="Find the right vibe fast — with real opening times and quick directions."
              />
              <Card
                title="Social plans"
                body='Tap “I’m going”, share it, and stop the last-minute flaking.'
              />
              <Card
                title="Bingo + points"
                body="A nightlife game that keeps everyone involved all night."
              />
              <Card
                title="Leaderboard energy"
                body="Compete with friends. Flex your night. Run the city."
              />
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl bg-white/5 ring-1 ring-white/10 neon">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/10 via-cyan-400/10 to-transparent" />
            <div className="relative p-8">
              <div className="text-xs text-white/60">The vibe</div>
              <div className="mt-2 text-2xl font-semibold">
                Built by students. Made for the group.
              </div>
              <p className="mt-3 text-white/75">
                We’re building the thing we wish we had: one place to plan, pick the venue,
                and make the night feel like a game with your mates.
              </p>

              <div className="mt-6 grid gap-3">
                <MiniRow left="Launch city" right="Leeds (for now)" />
                <MiniRow left="Goal" right="Cheaper + more exciting nights out" />
                <MiniRow left="What’s different" right="Games + social commitment" />
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#contact"
                  className="rounded-2xl bg-white/5 px-5 py-3 text-sm font-medium ring-1 ring-white/12 hover:bg-white/7"
                >
                  Get involved
                </a>
                <a
                  href="#for-clubs"
                  className="rounded-2xl bg-emerald-300/10 px-5 py-3 text-sm font-medium text-emerald-100 ring-1 ring-emerald-200/20 hover:bg-emerald-300/15"
                >
                  Clubs: work with us
                </a>
                <a
                  href={INSTA_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-2xl bg-white/5 px-5 py-3 text-sm font-medium text-white/85 ring-1 ring-white/12 hover:bg-white/7"
                >
                  Follow @{INSTA_HANDLE}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CLUBS */}
      <section id="for-clubs" className="mx-auto max-w-6xl px-5 pb-10">
        <div className="rounded-3xl bg-white/5 p-8 ring-1 ring-white/10 neon md:p-10">
          <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr] md:items-center">
            <div>
              <div className="inline-flex rounded-full bg-white/5 px-4 py-2 text-xs text-white/70 ring-1 ring-white/10">
                For clubs & partners
              </div>
              <h2 className="mt-5 text-3xl font-semibold tracking-tight md:text-4xl">
                Put your venue in front of students who are already planning a night out.
              </h2>
              <p className="mt-4 text-white/75">
                Clubrella is designed to drive real actions — views, map taps, “I’m going” plans,
                and repeat nights. If you’re a club/bar/promoter, we’ll help you reach the right crowd.
              </p>

              <div className="mt-7 grid gap-4 sm:grid-cols-3">
                <Value
                  title="Visibility"
                  body="Be discovered at the exact moment students pick the plan."
                />
                <Value
                  title="Intent"
                  body="Students signal they’re going, and bring friends with them."
                />
                <Value
                  title="Retention"
                  body="Games + leaderboards create reasons to come back."
                />
              </div>
            </div>

            <div className="rounded-3xl bg-[#031312]/60 p-6 ring-1 ring-white/10">
              <div className="text-sm font-medium">Partner enquiries</div>
              <p className="mt-2 text-sm text-white/70">
                Tell us your venue, your nights, and what you want to push — we’ll reply fast.
              </p>

              <a
                href={`mailto:${EMAIL}?subject=Clubrella%20-%20Partnership%20enquiry&body=Venue%20name%3A%0D%0ACity%3A%0D%0AWhat%20nights%20do%20you%20want%20to%20promote%3A%0D%0A`}
                className="mt-4 inline-flex w-full items-center justify-center rounded-2xl bg-emerald-300 px-5 py-3 text-sm font-medium text-[#031312] hover:brightness-105"
              >
                Email {EMAIL}
              </a>

              <a
                href={INSTA_URL}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex w-full items-center justify-center rounded-2xl bg-white/5 px-5 py-3 text-sm font-medium text-white/85 ring-1 ring-white/12 hover:bg-white/7"
              >
                DM us on Instagram (@{INSTA_HANDLE})
              </a>

              <div className="mt-4 text-xs text-white/55">
                (Email opens the user’s email app — simplest + fastest.)
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="mx-auto max-w-6xl px-5 py-12 md:py-16">
        <div className="rounded-3xl bg-gradient-to-br from-emerald-400/10 via-cyan-400/10 to-white/5 p-8 ring-1 ring-white/10 md:p-10">
          <h2 className="text-2xl font-semibold md:text-3xl">
            Let’s build the Leeds nightlife standard.
          </h2>
          <p className="mt-3 max-w-2xl text-white/75">
            Students: want early access or to help shape features? Clubs: want featured placement?
            Either way — email us or hit the Instagram.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={`mailto:${EMAIL}?subject=Clubrella%20-%20Student%20message`}
              className="rounded-2xl bg-white/5 px-5 py-3 text-sm font-medium ring-1 ring-white/12 hover:bg-white/7"
            >
              Students: say hi
            </a>
            <a
              href={`mailto:${EMAIL}?subject=Clubrella%20-%20Club%20Partnership`}
              className="rounded-2xl bg-emerald-300 px-5 py-3 text-sm font-medium text-[#031312] hover:brightness-105"
            >
              Clubs: partner with us
            </a>
            <a
              href={INSTA_URL}
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl bg-white/5 px-5 py-3 text-sm font-medium ring-1 ring-white/12 hover:bg-white/7"
            >
              Instagram: @{INSTA_HANDLE}
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 text-sm text-white/60 md:flex-row md:items-center md:justify-between">
          <div>© {new Date().getFullYear()} Clubrella. Own the night.</div>
          <div className="flex gap-4">
            <a className="hover:text-white" href="#for-students">
              Students
            </a>
            <a className="hover:text-white" href="#for-clubs">
              Clubs
            </a>
            <a className="hover:text-white" href={INSTA_URL} target="_blank" rel="noreferrer">
              Instagram
            </a>
            <a className="hover:text-white" href={`mailto:${EMAIL}`}>
              Email
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ---------- components ---------- */

function Stat({ k, v }: { k: string; v: string }) {
  return (
    <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
      <div className="text-xs text-white/55">{k}</div>
      <div className="mt-1 text-sm font-medium text-white/85">{v}</div>
    </div>
  );
}

function Bullet({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
      <div className="text-sm font-medium">{title}</div>
      <div className="mt-1 text-xs text-white/70">{body}</div>
    </div>
  );
}

function Card({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-3xl bg-white/5 p-5 ring-1 ring-white/10 transition hover:bg-white/[0.06]">
      <div className="text-sm font-medium">{title}</div>
      <div className="mt-2 text-sm text-white/70">{body}</div>
    </div>
  );
}

function Value({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-3xl bg-white/5 p-5 ring-1 ring-white/10">
      <div className="text-sm font-medium">{title}</div>
      <div className="mt-2 text-sm text-white/70">{body}</div>
    </div>
  );
}

function MiniRow({ left, right }: { left: string; right: string }) {
  return (
    <div className="flex items-center justify-between rounded-2xl bg-white/5 px-4 py-3 ring-1 ring-white/10">
      <div className="text-xs text-white/60">{left}</div>
      <div className="text-xs font-medium text-white/85">{right}</div>
    </div>
  );
}
