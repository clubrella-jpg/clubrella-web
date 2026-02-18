import Nav from "@/components/nav";
import Footer from "@/components/footer";
import { Container, Pill, Button, Card } from "@/components/ui";

function ChartIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M4 19V5M4 19h16" stroke="currentColor" strokeWidth="1.6"/>
      <path d="M7 15l3-4 3 2 4-6" stroke="currentColor" strokeWidth="1.6"/>
    </svg>
  );
}
function TargetIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M12 21a9 9 0 110-18 9 9 0 010 18z" stroke="currentColor" strokeWidth="1.6"/>
      <path d="M12 16a4 4 0 100-8 4 4 0 000 8z" stroke="currentColor" strokeWidth="1.6"/>
      <path d="M12 12h7" stroke="currentColor" strokeWidth="1.6"/>
    </svg>
  );
}
function BoltIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" stroke="currentColor" strokeWidth="1.6"/>
    </svg>
  );
}

export default function Clubs() {
  return (
    <div className="min-h-screen">
      <Nav />
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.35] [background-size:48px_48px] bg-grid" />
        <Container>
          <div className="py-14 md:py-20">
            <Pill>For clubs, bars & promoters</Pill>
            <h1 className="mt-5 text-4xl font-extrabold tracking-tight md:text-5xl">
              Turn attention into footfall.
            </h1>
            <p className="mt-4 max-w-2xl text-club-muted">
              Clubrella is a Leeds nightlife discovery + social planning app.
              We help venues get seen on Thu–Sat and prove performance with trackable actions.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/contact">Partner with Clubrella</Button>
              <Button href="/#students" variant="ghost">See student features</Button>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              <Card
                title="Measurable outcomes"
                desc="Track views, map taps, “I’m going”, shares and repeat nights."
                icon={<span className="text-club-neon"><ChartIcon /></span>}
              />
              <Card
                title="Targeted audience"
                desc="Uni students + young professionals who actively go out Thu–Sat."
                icon={<span className="text-club-neon"><TargetIcon /></span>}
              />
              <Card
                title="Boosted placement"
                desc="Featured slots and promo pushes that translate to real intent."
                icon={<span className="text-club-neon"><BoltIcon /></span>}
              />
            </div>

            <div className="mt-12 rounded-3xl border border-club-line bg-[rgba(8,26,24,0.55)] p-8">
              <h2 className="text-xl font-semibold">Pilot offer (early partners)</h2>
              <p className="mt-2 text-sm text-club-muted">
                Start small. Prove value. Upgrade once the data is clear.
              </p>
              <ul className="mt-4 list-disc pl-5 text-sm text-club-muted space-y-2">
                <li>Featured venue placement in Leeds list</li>
                <li>Promo slot on peak nights</li>
                <li>Monthly performance snapshot (views, map taps, “I’m going”, shares)</li>
              </ul>
              <div className="mt-6">
                <Button href="/contact">Get in touch</Button>
              </div>
            </div>

          </div>
        </Container>
      </section>
      <Footer />
    </div>
  );
}
