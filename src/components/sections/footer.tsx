import Link from "next/link";
import Image from "next/image";
import { MessageCircle, MapPin, Phone, Mail } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { Container } from "@/components/ui/container";
import { FacebookGlyph, InstagramGlyph } from "@/components/ui/social-icons";

const sitemap = [
  { label: "Programs", href: "/programs" },
  { label: "Pricing", href: "/pricing" },
  { label: "Gallery", href: "/gallery" },
  { label: "Testimonials", href: "/testimonials" },
];

const company = [
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-void-soft">
      <Container className="grid gap-12 py-16 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Link href="/" className="focus-ring inline-flex items-center gap-2.5">
            <Image
              src="/images/logo-icon.webp"
              alt=""
              width={40}
              height={40}
              className="h-9 w-9 drop-shadow-[0_0_1px_rgba(20,23,26,0.45)] dark:drop-shadow-none"
            />
            <Image
              src="/images/logo-wordmark.webp"
              alt={siteConfig.name}
              width={633}
              height={207}
              className="h-8 w-auto drop-shadow-[0_0_1px_rgba(20,23,26,0.45)] dark:drop-shadow-none"
            />
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-soft">
            {siteConfig.description}
          </p>
          <div className="mt-6 flex gap-3">
            <a
              href={siteConfig.contact.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="One Kaizen Fitness on Facebook"
              className="focus-ring inline-flex h-9 w-9 items-center justify-center rounded-sm border border-line text-ink-soft transition-colors hover:border-electric hover:text-electric"
            >
              <FacebookGlyph size={16} />
            </a>
            <a
              href={siteConfig.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="One Kaizen Fitness on Instagram"
              className="focus-ring inline-flex h-9 w-9 items-center justify-center rounded-sm border border-line text-ink-soft transition-colors hover:border-electric hover:text-electric"
            >
              <InstagramGlyph size={16} />
            </a>
            <a
              href={siteConfig.contact.messengerUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Message One Kaizen Fitness on Messenger"
              className="focus-ring inline-flex h-9 w-9 items-center justify-center rounded-sm border border-line text-ink-soft transition-colors hover:border-electric hover:text-electric"
            >
              <MessageCircle size={16} />
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-mono text-xs uppercase tracking-widest text-steel">Train</h3>
          <ul className="mt-4 space-y-3">
            {sitemap.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="focus-ring text-sm text-ink-soft transition-colors hover:text-electric">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-mono text-xs uppercase tracking-widest text-steel">Gym</h3>
          <ul className="mt-4 space-y-3">
            {company.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="focus-ring text-sm text-ink-soft transition-colors hover:text-electric">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-mono text-xs uppercase tracking-widest text-steel">Visit</h3>
          <ul className="mt-4 space-y-3 text-sm text-ink-soft">
            <li className="flex gap-2.5">
              <MapPin size={16} className="mt-0.5 shrink-0 text-electric" />
              <span>{siteConfig.address.full}</span>
            </li>
            <li className="flex gap-2.5">
              <Phone size={16} className="mt-0.5 shrink-0 text-electric" />
              <a href={siteConfig.contact.phoneHref} className="focus-ring hover:text-electric">
                {siteConfig.contact.phone}
              </a>
            </li>
            <li className="flex gap-2.5">
              <Mail size={16} className="mt-0.5 shrink-0 text-electric" />
              <a href={`mailto:${siteConfig.contact.email}`} className="focus-ring hover:text-electric">
                {siteConfig.contact.email}
              </a>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-line">
        <Container className="flex flex-col items-center justify-between gap-3 py-6 sm:flex-row">
          <p className="font-mono text-xs text-steel">
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p className="font-mono text-xs uppercase tracking-widest text-steel">
            Guiguinto, Bulacan · 改善 · One rep at a time
          </p>
        </Container>
      </div>
    </footer>
  );
}
