import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { blogPosts, getPost } from "@/content/blog";
import { Container, Section } from "@/components/ui/container";
import { Badge } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { CtaBand } from "@/components/sections/cta-band";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return buildMetadata({ title: post.title, description: post.excerpt, path: `/blog/${post.slug}` });
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-PH", { year: "numeric", month: "long", day: "numeric" });
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <>
      <section className="relative overflow-hidden border-b border-line bg-void pt-32 pb-16 sm:pt-40 sm:pb-20">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(115deg, var(--color-ink) 0, var(--color-ink) 1px, transparent 1px, transparent 64px)",
          }}
        />
        <Container className="relative max-w-3xl">
          <Reveal>
            <Link
              href="/blog"
              className="focus-ring inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-steel hover:text-electric"
            >
              <ArrowLeft size={14} /> All posts
            </Link>
            <div className="mt-6">
              <Badge variant="electric">{post.category}</Badge>
            </div>
            <h1 className="mt-4 text-balance font-display text-4xl uppercase leading-[0.98] tracking-wide text-ink sm:text-5xl">
              {post.title}
            </h1>
            <div className="mt-5 flex items-center gap-4 font-mono text-xs text-steel">
              <span>{formatDate(post.date)}</span>
              <span>·</span>
              <span>{post.author}</span>
              <span>·</span>
              <span className="inline-flex items-center gap-1.5">
                <Clock size={12} /> {post.readMinutes} min read
              </span>
            </div>
          </Reveal>
        </Container>
      </section>

      <Section>
        <Container className="max-w-3xl">
          <Reveal className="space-y-6 text-lg leading-relaxed text-ink-soft">
            {post.body.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </Reveal>
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
