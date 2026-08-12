"use client";

import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export function MessengerFab() {
  return (
    <a
      href={siteConfig.contact.messengerUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message One Kaizen Fitness on Messenger"
      className="focus-ring group fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-electric text-[#06090b] shadow-[0_8px_30px_-6px_rgba(41,169,224,0.6)] transition-transform hover:scale-105 active:scale-95 sm:bottom-7 sm:right-7"
    >
      <MessageCircle size={24} className="fill-current" />
      <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-sm bg-ink px-3 py-1.5 font-mono text-xs text-void opacity-0 transition-opacity group-hover:opacity-100 sm:block">
        Message us
      </span>
    </a>
  );
}
