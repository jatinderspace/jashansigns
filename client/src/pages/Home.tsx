import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { TrustBadges } from "@/components/TrustBadges";
import { ServiceCard } from "@/components/ServiceCard";
import { ReviewCard } from "@/components/ReviewCard";
import { StarRating } from "@/components/StarRating";
import { services } from "@/data/services";
import { reviews, getAverageRating } from "@/data/reviews";
import { galleryItems } from "@/data/gallery";
import { businessInfo } from "@/data/contact";
import { ArrowRight, Phone, MapPin, ChevronRight, Truck, Store, Flag } from "lucide-react";

const floatingIcons = [
  { Icon: Truck, delay: 0, x: "10%", y: "20%" },
  { Icon: Store, delay: 0.5, x: "80%", y: "15%" },
  { Icon: Flag, delay: 1, x: "85%", y: "70%" },
];

export default function Home() {
  const featuredServices = services.slice(0, 4);
  const featuredReviews = reviews.slice(0, 3);
  const featuredGallery = galleryItems.slice(0, 6);
  const averageRating = getAverageRating();

  return (
    <div>
      <section className="relative min-h-[600px] lg:min-h-[700px] flex items-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ 
            backgroundImage: `url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=80')` 
          }}
        />
        <div className="absolute inset-0 hero-gradient" />
        
        {floatingIcons.map(({ Icon, delay, x, y }, index) => (
          <motion.div
            key={index}
            className="absolute text-white/10 pointer-events-none hidden lg:block"
            style={{ left: x, top: y }}
            animate={{
              y: [0, -15, 0],
              rotate: [0, 5, -5, 0],
            }}
            transition={{
              duration: 6,
              delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Icon className="h-16 w-16" />
          </motion.div>
        ))}
        
        <div className="relative container mx-auto px-4 py-20 lg:py-32">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6"
            >
              <MapPin className="h-4 w-4 text-primary" />
              <span className="text-white/90 text-sm font-medium">Prince George, British Columbia</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6" 
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              Custom Signs & <br />
              <span className="text-primary">Vehicle Wraps</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-white/80 mb-8 max-w-xl leading-relaxed"
            >
              Transform your business visibility with professional signage and vehicle graphics. 
              Serving Prince George and Northern BC.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link href="/pricing">
                <Button 
                  size="lg" 
                  className="text-base px-8 transition-transform hover:scale-105" 
                  data-testid="button-hero-quote"
                >
                  Get a Quote
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/portfolio">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="text-base px-8 bg-white/10 border-white/30 text-white hover:bg-white/20 transition-transform hover:scale-105" 
                  data-testid="button-hero-portfolio"
                >
                  View Portfolio
                </Button>
              </Link>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-4"
            >
              <a 
                href={`tel:${businessInfo.phone.replace(/[^0-9+]/g, "")}`}
                className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-white hover:bg-white/20 transition-colors"
              >
                <Phone className="h-4 w-4 text-primary" />
                <span className="font-medium">{businessInfo.phone}</span>
              </a>
              <div className="flex items-center gap-2">
                <StarRating rating={averageRating} size="md" />
                <span className="text-white font-medium">{averageRating}</span>
                <span className="text-white/60 text-sm">({reviews.length} reviews)</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-background">
        <div className="container mx-auto px-4">
          <TrustBadges />
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                Our Services
              </h2>
              <p className="text-muted-foreground max-w-xl">
                From vehicle wraps to commercial signage, we have the expertise to bring your vision to life.
              </p>
            </div>
            <Link href="/services">
              <Button variant="outline" data-testid="button-view-all-services">
                View All Services
                <ChevronRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                Recent Work
              </h2>
              <p className="text-muted-foreground max-w-xl">
                Browse our portfolio of completed projects from satisfied customers across Northern BC.
              </p>
            </div>
            <Link href="/portfolio">
              <Button variant="outline" data-testid="button-view-portfolio">
                View Full Portfolio
                <ChevronRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {featuredGallery.map((item) => (
              <Link key={item.id} href="/portfolio">
                <div className="group relative aspect-[4/3] rounded-md overflow-hidden bg-muted cursor-pointer">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <p className="text-white text-sm font-medium">{item.title}</p>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                What Our Customers Say
              </h2>
              <div className="flex items-center gap-3">
                <StarRating rating={averageRating} size="lg" />
                <span className="text-lg font-semibold">{averageRating}</span>
                <span className="text-muted-foreground">({reviews.length} reviews)</span>
              </div>
            </div>
            <Link href="/reviews">
              <Button variant="outline" data-testid="button-view-reviews">
                Read All Reviews
                <ChevronRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredReviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Ready to Get Started?
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-8">
              Contact us today for a free consultation and quote. Let's bring your vision to life!
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/pricing">
                <Button size="lg" variant="secondary" className="text-base px-8 transition-transform hover:scale-105" data-testid="button-cta-quote">
                  Get a Free Quote
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <a href={`tel:${businessInfo.phone.replace(/[^0-9+]/g, "")}`}>
                <Button size="lg" variant="outline" className="text-base px-8 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10" data-testid="button-cta-call">
                  <Phone className="mr-2 h-5 w-5" />
                  Tap to Call
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
