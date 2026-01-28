import { GalleryGrid } from "@/components/GalleryGrid";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { galleryItems } from "@/data/gallery";
import { ArrowRight } from "lucide-react";

export default function Portfolio() {
  return (
    <div>
      <section className="py-16 lg:py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Our Portfolio
            </h1>
            <p className="text-lg text-muted-foreground">
              Browse our gallery of completed projects. From vehicle wraps to storefront signs, 
              see the quality craftsmanship we bring to every job.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <GalleryGrid items={galleryItems} showFilters={true} />
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Like What You See?
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-8">
              Let's create something amazing for your business. Get a free quote today!
            </p>
            <Link href="/pricing">
              <Button size="lg" variant="secondary" className="px-8" data-testid="button-portfolio-quote">
                Get a Free Quote
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
