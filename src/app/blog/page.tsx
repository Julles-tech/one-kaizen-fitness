import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { blogPosts } from "@/content/blog";
import { Container, Section } from "@/components/ui/container";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { PageHeader } from "@/components/sections/page-header";

export const metadata: Metadata = buildMetadata({
  title: "Blog",
  description:
    "Training notes, coaching guides, and the philosophy behind One Kaizen Fitness — a gym in Guiguinto, Bulacan built on continuous improvement.",
  path: "/blog",
});

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-PH", { year: "numeric", month: "long", day: "numeric" });
}

export default function BlogIndexPage() {
  return (
    <>
      <PageHeader
        eyebrow="Blog"
        title="Training notes."
        description="Guides, coaching philosophy, and practical advice from the One Kaizen coaching staff."
      />

      <Section>
        <Container className="grid gap-6 lg:grid-cols-2">
          {blogPosts.map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.05}>
              <Link href={`/blog/${post.slug}`} className="focus-ring block h-full">
                <Card className="group flex h-full flex-col p-7 hover:border-electric/50">
                  <Badge variant="electric">{post.category}</Badge>
                  <h2 className="mt-4 font-display text-2xl uppercase leading-tight tracking-wide text-ink">
                    {post.title}
                  </h2>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">{post.excerpt}</p>
                  <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
                    <div className="font-mono text-xs text-steel">
                      {formatDate(post.date)} · {post.author}
                    </div>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-steel">
                      <Clock size={12} /> {post.readMinutes} min
                    </span>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-electric">
                    Read <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </Card>
              </Link>
            </Reveal>
          ))}
        </Container>
      </Section>
    </>
  );
}
