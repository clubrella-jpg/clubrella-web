import { Container } from "./ui";

export default function Footer() {
  return (
    <footer className="border-t border-club-line bg-[rgba(4,22,21,0.75)]">
      <Container>
        <div className="flex flex-col gap-4 py-10 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="text-sm font-semibold">CLUBRELLA</div>
            <div className="text-xs text-club-muted">
              Built for students. Built for venues. Leeds first.
            </div>
          </div>
          <div className="text-xs text-club-muted">
            © {new Date().getFullYear()} Clubrella. All rights reserved.
          </div>
        </div>
      </Container>
    </footer>
  );
}
