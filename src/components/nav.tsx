import Link from "next/link";
import { Container, Button } from "./ui";

export default function Nav() {
  return (
    <div className="sticky top-0 z-50 border-b border-club-line bg-[rgba(4,22,21,0.72)] backdrop-blur">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl border border-club-line bg-[rgba(121,255,182,0.10)] shadow-glow" />
            <div className="leading-tight">
              <div className="text-sm font-semibold">CLUBRELLA</div>
              <div className="text-xs text-club-muted">Leeds nightlife</div>
            </div>
          </Link>

          <div className="hidden items-center gap-6 text-sm md:flex">
            <Link className="text-club-muted hover:text-club-text" href="/#students">Students</Link>
            <Link className="text-club-muted hover:text-club-text" href="/clubs">For Clubs</Link>
            <Link className="text-club-muted hover:text-club-text" href="/contact">Contact</Link>
            <Button href="/clubs">Partner with us</Button>
          </div>

          <div className="md:hidden">
            <Button href="/clubs" variant="ghost">For Clubs</Button>
          </div>
        </div>
      </Container>
    </div>
  );
}
