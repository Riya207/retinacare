import { ArrowRight, Calendar, Clock, User } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { getBlogPosts, urlFor } from "@/lib/sanity";

export const metadata: Metadata = {
  title: "Recovery Resources & Blog",
  description:
    "Explore our collection of expert resources, tips, and guides on vitrectomy recovery, face-down equipment, and retinal surgery healing.",
};

export const revalidate = 0; // Always fetch fresh data

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function Blog() {
  const blogPosts = await getBlogPosts();

  return (
    <>
      {/* Hero Section */}
      <section className="gradient-hero py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">
            Recovery Resources & Blog
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Expert information about vitrectomy recovery, face-down positioning,
            and how to heal safely and comfortably.
          </p>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <article
              key={post._id}
              className="bg-card rounded-2xl overflow-hidden border border-border shadow-card hover:shadow-card-hover transition-all group"
            >
              <Link href={`/blogs/${post.slug.current}`} className="block">
                <div className="aspect-video overflow-hidden relative">
                  <Image
                    src={urlFor(post.image).width(800).height(450).url()}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </Link>
              <div className="p-6">
                <div className="flex items-center gap-4 mb-3">
                  <span className="px-3 py-1 bg-secondary text-secondary-foreground text-xs font-medium rounded-full">
                    {post.category}
                  </span>
                  <div className="flex items-center gap-1 text-muted-foreground text-sm">
                    <Calendar className="w-4 h-4" />
                    <span>{formatDate(post.publishedAt)}</span>
                  </div>
                </div>
                <Link href={`/blogs/${post.slug.current}`}>
                  <h2 className="font-heading text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {post.title}
                  </h2>
                </Link>
                <p className="text-muted-foreground mb-4 line-clamp-2">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                  <Link
                    href={`/blogs/${post.slug.current}`}
                    className="text-primary font-medium text-sm flex items-center gap-1 hover:gap-2 transition-all"
                  >
                    Read More
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Equipment Package Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground text-center mb-6">
            Our Complete Recovery Package
          </h2>
          <p className="text-lg text-muted-foreground text-center mb-12 max-w-3xl mx-auto">
            We provide a comprehensive package with four pieces of equipment —
            two for seated facedown positioning and two for sleeping. Having
            multiple options helps you find the best ergonomic fit for your
            needs, and eliminates the need to move heavy items around your home
            during recovery.
          </p>

          {/* Seated Equipment */}
          <div className="mb-16">
            <h3 className="font-heading text-2xl font-semibold text-foreground mb-8 flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">
                1
              </span>
              Seated Recovery Equipment
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-card rounded-2xl overflow-hidden border border-border shadow-card">
                <div className="aspect-[4/3] relative">
                  <Image
                    src="/portablechair.webp"
                    alt="Face Down Recovery Chair"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h4 className="font-heading text-lg font-semibold text-foreground mb-2">
                    Face Down Chair
                  </h4>
                  <p className="text-muted-foreground">
                    The most commonly used device during recovery. Sturdy,
                    ergonomic, and designed for extended comfort during facedown
                    positioning.
                  </p>
                </div>
              </div>
              <div className="bg-card rounded-2xl overflow-hidden border border-border shadow-card">
                <div className="aspect-[4/3] relative">
                  <Image
                    src="/portable-seated.webp"
                    alt="Portable Seated Device"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h4 className="font-heading text-lg font-semibold text-foreground mb-2">
                    Portable Seated Device
                  </h4>
                  <p className="text-muted-foreground">
                    A compact, portable option that can be placed on a tabletop
                    or your lap — perfect for moving between rooms or traveling.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Sleep Equipment */}
          <div className="mb-16">
            <h3 className="font-heading text-2xl font-semibold text-foreground mb-8 flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">
                2
              </span>
              Sleep Equipment
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-card rounded-2xl overflow-hidden border border-border shadow-card">
                <div className="aspect-[4/3] relative">
                  <Image
                    src="/2.webp"
                    alt="Bed Attachment for Facedown Sleep"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h4 className="font-heading text-lg font-semibold text-foreground mb-2">
                    Bed Attachment
                  </h4>
                  <p className="text-muted-foreground">
                    Attaches to any unobstructed side of your bed, allowing you
                    to sleep facedown on your own mattress for familiar comfort.
                  </p>
                </div>
              </div>
              <div className="bg-card rounded-2xl overflow-hidden border border-border shadow-card">
                <div className="aspect-[4/3] relative">
                  <Image
                    src="/1.webp"
                    alt="Face Down Recovery Bed"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h4 className="font-heading text-lg font-semibold text-foreground mb-2">
                    Face Down Bed
                  </h4>
                  <p className="text-muted-foreground">
                    A portable massage-style table that can be placed anywhere
                    in your home — ideal for resting in different rooms.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Complementary Items */}
          <div className="mb-16">
            <h3 className="font-heading text-2xl font-semibold text-foreground mb-8 flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">
                3
              </span>
              Included Accessories
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-card rounded-2xl overflow-hidden border border-border shadow-card">
                <div className="aspect-[4/3] relative">
                  <Image
                    src="/chair-mirror.webp"
                    alt="Facedown Mirror in Use"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h4 className="font-heading text-lg font-semibold text-foreground mb-2">
                    Facedown Mirror
                  </h4>
                  <p className="text-muted-foreground">
                    A custom-designed mirror that lets you see what&apos;s in
                    front of you while facedown — watch TV, read, or interact
                    with those around you.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Delivery & Setup */}
          <div className="bg-secondary/30 rounded-2xl p-8">
            <h3 className="font-heading text-2xl font-semibold text-foreground mb-6">
              Delivery & Setup
            </h3>
            <div className="space-y-4 text-muted-foreground">
              <p>
                A trained professional will deliver your package and customize
                each piece to your comfort. At the end of your rental,
                we&apos;ll follow up to arrange an extension if needed or
                schedule pickup.
              </p>
              <p>
                <strong className="text-foreground">Planning ahead?</strong> For
                scheduled surgeries, we can deliver a few days early so you can
                familiarize yourself with the equipment before your procedure —
                at no extra charge. Your rental begins on the day of surgery.
              </p>
              <p>
                <strong className="text-foreground">Prefer to pick up?</strong>{" "}
                All equipment is portable and fits in a standard vehicle. Setup
                is tool-free, and we&apos;ll send instructional videos via
                email.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-secondary/50">
        <div className="container-section">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="section-heading">Ready to Book Your Equipment?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Get everything you need for a comfortable recovery delivered and
              set up by our professionals. Contact us to reserve your package.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg">
                <Link href="/contact">
                  Book Equipment
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/pricing">View Pricing</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
