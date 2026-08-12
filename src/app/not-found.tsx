import Link from "next/link";
import { Home, MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden bg-void">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(115deg, var(--color-ink) 0, var(--color-ink) 1px, transparent 1px, transparent 64px)",
        }}
      />
      <Container className="relative py-24 text-center">
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-electric">Error 404</span>
        <h1 className="mt-4 font-display text-6xl uppercase leading-none tracking-wide text-ink sm:text-8xl">
          Off the map.
        </h1>
        <p className="mx-auto mt-5 max-w-md text-balance text-ink-soft">
          That page doesn’t exist — maybe it moved, or maybe the link had a typo. Either way, let’s
          get you back on the floor.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/">
            <Button size="lg">
              <Home size={18} /> Back to Home
            </Button>
          </Link>
          <a href={siteConfig.contact.messengerUrl} target="_blank" rel="noopener noreferrer">
            <Button variant="outline" size="lg" className="w-full">
              <MessageCircle size={18} /> Message Us
            </Button>
          </a>
        </div>
      </Container>
    </section>
  );
}
