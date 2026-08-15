"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Dark/light toggle is temporarily hidden site-wide — dark is the fixed look for now.
// The ThemeToggle component and its theme logic (src/components/ui/theme-toggle.tsx,
// src/lib/use-media-query.ts) are untouched; re-add <ThemeToggle /> below to bring it back.

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);

  // Close the mobile menu on navigation — adjusted during render rather than
  // in an effect, per React's guidance for resetting state on a prop change.
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled || open
            ? "bg-void/90 backdrop-blur-md border-b border-line py-4"
            : "bg-transparent py-6"
        )}
      >
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          <Link href="/" className="focus-ring flex items-center gap-3 shrink-0">
            <Image
              src="/images/logo-icon.webp"
              alt=""
              width={48}
              height={48}
              priority
              className="h-12 w-12 drop-shadow-[0_0_1px_rgba(20,23,26,0.45)] dark:drop-shadow-none"
            />
            <Image
              src="/images/logo-wordmark.webp"
              alt={siteConfig.name}
              width={633}
              height={207}
              priority
              className="h-10 w-auto drop-shadow-[0_0_1px_rgba(20,23,26,0.45)] dark:drop-shadow-none"
            />
          </Link>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
            {siteConfig.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "focus-ring relative font-mono text-xs uppercase tracking-wider text-ink-soft transition-colors hover:text-electric",
                  pathname === item.href && "text-electric"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Button variant="primary" size="sm" onClick={() => window.open(siteConfig.contact.messengerUrl, "_blank")}>
              <MessageCircle size={14} />
              Message Us
            </Button>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-sm border border-line text-ink"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-void lg:hidden"
          >
            <nav
              className="flex h-full flex-col justify-center gap-1 px-8 pt-20"
              aria-label="Mobile"
            >
              {siteConfig.nav.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35, delay: 0.05 * i, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    href={item.href}
                    className="focus-ring block border-b border-line py-4 font-display text-3xl uppercase tracking-wide text-ink transition-colors hover:text-electric"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.05 * siteConfig.nav.length + 0.1 }}
                className="mt-8 flex flex-col gap-3"
              >
                <Button
                  size="lg"
                  onClick={() => window.open(siteConfig.contact.messengerUrl, "_blank")}
                  className="w-full"
                >
                  <MessageCircle size={16} />
                  Message Us on Messenger
                </Button>
                <Link href="/contact" className="focus-ring text-center font-mono text-xs uppercase tracking-widest text-steel hover:text-electric">
                  Or visit our Contact page →
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
