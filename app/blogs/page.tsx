import { ArrowRight } from "lucide-react";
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
                </div>
                <Link href={`/blogs/${post.slug.current}`}>
                  <h2 className="font-heading text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {post.title}
                  </h2>
                </Link>
                <p className="text-muted-foreground mb-4 line-clamp-2">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-end">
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
        <div className="max-w-6xl mx-auto">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground text-center mb-12">
            Our Equipments
          </h2>

          <div className="space-y-16 mb-20">
            {/* Facedown Recovery Bed */}
            <div>
              <h3 className="text-2xl font-bold mb-6 text-foreground font-heading border-l-4 border-primary pl-4">
                Facedown Recovery Bed
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                <div className="flex flex-col">
                  <div className="relative aspect-4/3 w-full overflow-hidden rounded-lg border bg-muted">
                    <Image
                      src="/8.jpeg"
                      alt="Facedown Recovery Bed Device"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <p className="mt-3 text-sm text-center font-medium text-muted-foreground">
                    Facedown Recovery Bed
                  </p>
                </div>
                <div className="flex flex-col">
                  <div className="relative aspect-4/3 w-full overflow-hidden rounded-lg border bg-muted">
                    <Image
                      src="/5.jpeg"
                      alt="Facedown Recovery Bed Usage 1"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <p className="mt-3 text-sm text-center font-medium text-muted-foreground"></p>
                </div>
                <div className="flex flex-col">
                  <div className="relative aspect-4/3 w-full overflow-hidden rounded-lg border bg-muted">
                    <Image
                      src="/6.jpeg"
                      alt="Facedown Recovery Bed Usage 2"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <p className="mt-3 text-sm text-center font-medium text-muted-foreground"></p>
                </div>
              </div>
            </div>

            {/* Facedown Chair */}
            <div>
              <h3 className="text-2xl font-bold mb-6 text-foreground font-heading border-l-4 border-primary pl-4">
                Facedown Chair
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                <div className="flex flex-col">
                  <div className="relative aspect-4/3 w-full overflow-hidden rounded-lg border bg-muted">
                    <Image
                      src="/1.jpeg"
                      alt="Facedown Chair Device"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <p className="mt-3 text-sm text-center font-medium text-muted-foreground">
                    Facedown Chair
                  </p>
                </div>
                <div className="flex flex-col">
                  <div className="relative aspect-4/3 w-full overflow-hidden rounded-lg border bg-muted">
                    <Image
                      src="/3.jpeg"
                      alt="Facedown Chair Usage"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <p className="mt-3 text-sm text-center font-medium text-muted-foreground"></p>
                </div>
                <div className="flex flex-col">
                  <div className="relative aspect-4/3 w-full overflow-hidden rounded-lg border bg-muted">
                    <Image
                      src="/tv.png"
                      alt="Facedown Chair Usage"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <p className="mt-3 text-sm text-center font-medium text-muted-foreground">
                    Watch TV comfortably
                  </p>
                </div>
              </div>
            </div>

            {/* Portable Seated Support */}
            <div>
              <h3 className="text-2xl font-bold mb-6 text-foreground font-heading border-l-4 border-primary pl-4">
                Portable Seated Support
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                <div className="flex flex-col">
                  <div className="relative aspect-4/3 w-full overflow-hidden rounded-lg border bg-muted">
                    <Image
                      src="/7.jpeg"
                      alt="Portable Seated Support Device"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <p className="mt-3 text-sm text-center font-medium text-muted-foreground">
                    Portable Seated Support
                  </p>
                </div>
                <div className="flex flex-col">
                  <div className="relative aspect-4/3 w-full overflow-hidden rounded-lg border bg-muted">
                    <Image
                      src="/4.jpeg"
                      alt="Portable Seated Support Usage"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <p className="mt-3 text-sm text-center font-medium text-muted-foreground">
                    Use Mobile Phone comfortably
                  </p>
                </div>
                <div className="flex flex-col">
                  <div className="relative aspect-4/3 w-full overflow-hidden rounded-lg border bg-muted">
                    <Image
                      src="/car.jpeg"
                      alt="Portable Seated Support Usage"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <p className="mt-3 text-sm text-center font-medium text-muted-foreground">
                    Travel comfortably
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
