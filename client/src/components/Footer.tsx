import { Link } from "wouter";
import { businessInfo } from "@/data/contact";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { SiInstagram } from "react-icons/si";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/pricing", label: "Pricing" },
  { href: "/reviews", label: "Reviews" },
  { href: "/contact", label: "Contact" }
];

const serviceLinks = [
  { href: "/services#truck-wraps", label: "Vehicle Wraps" },
  { href: "/services#storefront-signs", label: "Storefront Signs" },
  { href: "/services#safety-signage", label: "Safety Signage" },
  { href: "/services#banners-posters", label: "Banners & Posters" },
  { href: "/services#window-graphics", label: "Window Graphics" }
];

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              <span className="text-primary">JASHAN</span> SIGNS
            </h3>
            <p className="text-background/70 text-sm leading-relaxed">
              Professional sign making and vehicle wraps in Prince George, BC. 
              Serving Northern British Columbia with quality signage solutions.
            </p>
            <div className="flex gap-3 pt-2">
              {businessInfo.socialLinks.instagram && (
                <a 
                  href={businessInfo.socialLinks.instagram} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-2 rounded-md bg-background/10 hover:bg-primary transition-colors"
                  aria-label="Instagram"
                  data-testid="link-instagram"
                >
                  <SiInstagram className="h-5 w-5" />
                </a>
              )}
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Quick Links</h4>
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link 
                  key={link.href} 
                  href={link.href}
                  className="text-background/70 hover:text-primary transition-colors text-sm"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Our Services</h4>
            <nav className="flex flex-col gap-2">
              {serviceLinks.map((link) => (
                <Link 
                  key={link.href} 
                  href={link.href}
                  className="text-background/70 hover:text-primary transition-colors text-sm"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Contact Us</h4>
            <div className="space-y-3">
              <a 
                href={`tel:${businessInfo.phone.replace(/[^0-9+]/g, "")}`}
                className="flex items-start gap-3 text-background/70 hover:text-primary transition-colors text-sm"
              >
                <Phone className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>{businessInfo.phone}</span>
              </a>
              <a 
                href={`mailto:${businessInfo.email}`}
                className="flex items-start gap-3 text-background/70 hover:text-primary transition-colors text-sm"
              >
                <Mail className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>{businessInfo.email}</span>
              </a>
              <div className="flex items-start gap-3 text-background/70 text-sm">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>{businessInfo.city}, {businessInfo.province}</span>
              </div>
              <div className="flex items-start gap-3 text-background/70 text-sm">
                <Clock className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <div>
                  <p>Mon-Fri: {businessInfo.hours.weekdays}</p>
                  <p>Sat: {businessInfo.hours.saturday}</p>
                  <p>Sun: {businessInfo.hours.sunday}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-background/20">
          <h4 className="font-semibold text-lg mb-4">Find Us</h4>
          <div className="rounded-md overflow-hidden h-[200px]">
            <iframe
              src={businessInfo.mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="JASHAN SIGNS Location - Prince George, BC"
            ></iframe>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-background/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-background/60">
            <p>&copy; {new Date().getFullYear()} {businessInfo.name}. All rights reserved.</p>
            <div className="flex gap-6">
              <Link href="/contact" className="hover:text-primary transition-colors">Privacy Policy</Link>
              <Link href="/contact" className="hover:text-primary transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
