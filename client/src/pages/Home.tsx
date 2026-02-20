import { Navigation } from "@/components/Navigation";
import { ServiceCard } from "@/components/ServiceCard";
import { ReviewCard } from "@/components/ReviewCard";
import { ContactForm } from "@/components/ContactForm";
import { 
  Zap, Lightbulb, Shield, Sun, Home as HomeIcon, Wrench, 
  MapPin, Clock, CheckCircle2, Phone, Star
} from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background selection:bg-primary/20">
      <Navigation />

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/40 z-10" />
          {/* electrician working on panel */}
          <img 
            src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=2069&auto=format&fit=crop" 
            alt="Professional Electrician"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="container mx-auto px-4 relative z-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 text-secondary border border-secondary/20 mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
                </span>
                <span className="text-xs font-bold uppercase tracking-wider">Available for Service</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-bold font-heading leading-[0.95] mb-6">
                Expert <span className="text-primary">Electrical</span> Solutions
              </h1>
              
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl">
                Reliable, safe, and professional electrical services for your home and business. 
                From simple repairs to complex solar installations.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a href="#contact" className="inline-flex items-center justify-center h-14 px-8 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg shadow-lg shadow-primary/25 transition-all hover:-translate-y-1">
                Request Service
              </a>
              <a href="tel:+234..." className="inline-flex items-center justify-center h-14 px-8 rounded-lg bg-white border-2 border-border hover:border-primary/50 text-foreground font-bold text-lg transition-all hover:-translate-y-1">
                <Phone className="mr-2 w-5 h-5" />
                Call Now
              </a>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex items-center gap-8 pt-4"
            >
              <div className="flex flex-col">
                <div className="flex text-secondary mb-1">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
                </div>
                <p className="font-bold text-sm">4.7 Rating <span className="text-muted-foreground font-normal">(65 Reviews)</span></p>
              </div>
              <div className="h-10 w-px bg-border"></div>
              <div className="flex flex-col">
                <p className="font-bold text-lg leading-none mb-1">100%</p>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">Satisfaction</p>
              </div>
            </motion.div>
          </div>

          <motion.div
             initial={{ opacity: 0, scale: 0.95 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ duration: 1, delay: 0.2 }}
             className="hidden lg:block relative"
          >
            {/* Abstract decorative elements */}
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-secondary/10 rounded-full blur-3xl"></div>
            
            <div className="relative bg-white/50 backdrop-blur-sm border border-white/20 p-2 rounded-2xl shadow-2xl">
               {/* modern fuse box detail */}
               <img 
                src="https://pixabay.com/get/gbb7e470124e8ff3795f797b0a34264f920e5c40c974c1092642394df19e015694b90121e2fde53456334f65d201efa8a95eaa113980fc6228b5895b9ca3161dc_1280.jpg" 
                alt="Electrical Wiring Detail"
                className="rounded-xl w-full object-cover aspect-[4/3]"
              />
              
              <div className="absolute -bottom-6 -left-6 bg-card p-4 rounded-lg shadow-xl border border-border max-w-xs">
                <div className="flex items-start gap-3">
                  <div className="bg-green-100 text-green-600 p-2 rounded-full">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">Special Offer</h4>
                    <p className="text-xs text-muted-foreground mt-1">Free maintenance for new installations worth 1m for 1 year!</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="py-24 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold font-heading mb-4">Our Services</h2>
            <p className="text-muted-foreground text-lg">
              We provide comprehensive electrical solutions for residential and commercial properties.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ServiceCard 
              title="Installations"
              description="Professional installation of sockets, switches, fixtures, fans, and complete wiring systems for new and existing buildings."
              icon={Zap}
              delay={0}
            />
            <ServiceCard 
              title="Lighting"
              description="Indoor and outdoor lighting solutions designed to enhance aesthetics and security for your property."
              icon={Lightbulb}
              delay={0.1}
            />
            <ServiceCard 
              title="Repairs & Upgrades"
              description="Expert troubleshooting, panel upgrades, fuse changing, and restoration of electrical power."
              icon={Wrench}
              delay={0.2}
            />
            <ServiceCard 
              title="Security Systems"
              description="Installation of general alarms and security systems to keep your home and business safe."
              icon={Shield}
              delay={0.3}
            />
            <ServiceCard 
              title="Solar Energy"
              description="Sustainable solar installation and maintenance services to reduce your carbon footprint and energy bills."
              icon={Sun}
              delay={0.4}
            />
            <ServiceCard 
              title="General Construction"
              description="Supporting electrical work for remodeling, renovations, and general construction projects."
              icon={HomeIcon}
              delay={0.5}
            />
          </div>
        </div>
      </section>

      {/* ABOUT / TRUST SECTION */}
      <section id="about" className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative order-2 lg:order-1">
              {/* electrician checking box */}
              <img 
                src="https://pixabay.com/get/gb58c5295e4de866cb7e6c6c1818d5df47274ad90e864c3448f6701df9f8e53c4345ac5ec58e13018d644019bcaae198383c75ceea36af0cd63aa2086dc671e20_1280.jpg"
                alt="Team working"
                className="rounded-2xl shadow-2xl w-full"
              />
              <div className="absolute -bottom-8 -right-8 bg-primary text-primary-foreground p-8 rounded-2xl shadow-xl hidden md:block">
                <p className="text-4xl font-heading font-bold mb-1">65+</p>
                <p className="text-sm opacity-90">5-Star Reviews</p>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <span className="text-primary font-bold uppercase tracking-wider text-sm mb-2 block">Why Choose Us</span>
              <h2 className="text-4xl font-bold font-heading mb-6">Cornerstone of Reliability</h2>
              <p className="text-muted-foreground text-lg mb-6">
                At Cornerstone Electrical Co., we don't just fix wires; we power your life. With a 4.7-star rating across 65 reviews, 
                our reputation is built on trust, safety, and technical excellence.
              </p>
              
              <ul className="space-y-4 mb-8">
                {[
                  "Licensed and Certified Professionals",
                  "24/7 Emergency Support Available",
                  "Transparent Pricing - No Hidden Fees",
                  "1 Year Free Maintenance on Large Projects"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <span className="font-medium text-foreground">{item}</span>
                  </li>
                ))}
              </ul>

              <a href="#reviews" className="text-primary font-bold hover:underline underline-offset-4">
                Read what our customers say &rarr;
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* REVIEWS BANNER */}
      <section id="reviews" className="py-20 bg-card border-y border-border">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold font-heading">What Our Clients Say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ReviewCard 
              name="Emmanuel O." 
              rating={5} 
              text="Cornerstone fixed an electrical fault that three other electricians couldn't figure out. Highly professional and affordable."
              date="2 weeks ago"
            />
            <ReviewCard 
              name="Sarah K." 
              rating={5} 
              text="The solar installation team was fantastic. Clean work, explained everything, and the system is working perfectly."
              date="1 month ago"
            />
            <ReviewCard 
              name="David A." 
              rating={4} 
              text="Very responsive and punctual. They handled the rewiring of my office building efficiently."
              date="3 months ago"
            />
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="text-4xl font-bold font-heading mb-4">Contact Us</h2>
                <p className="text-muted-foreground text-lg">
                  Ready to start your project? Get a free quote today or schedule a visit.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 text-primary">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Visit Us</h4>
                    <p className="text-muted-foreground">37 Benson Anorue St, Ajao Estate,<br/>Lagos 100263, Lagos</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 text-primary">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Opening Hours</h4>
                    <p className="text-muted-foreground">Monday - Saturday<br/>8:00 AM - 6:00 PM</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 text-primary">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Call Us</h4>
                    <p className="text-muted-foreground">Available for support</p>
                    <a href="tel:+2348000000000" className="text-primary font-bold hover:underline">+234 800 000 0000</a>
                  </div>
                </div>
              </div>
              
              <div className="p-6 bg-secondary/10 rounded-xl border border-secondary/20">
                <p className="text-secondary-foreground font-medium text-sm">
                  <span className="font-bold">Did you know?</span> We offer free maintenance for 1 year on new installations worth 1m+.
                </p>
              </div>
            </div>

            <div className="lg:col-span-3">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-foreground text-background py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="bg-background text-foreground p-2 rounded-lg">
                <Zap className="w-5 h-5 fill-current" />
              </div>
              <span className="font-heading font-bold text-xl tracking-wide uppercase">Cornerstone Electrical</span>
            </div>
            
            <p className="text-muted-foreground text-sm">
              © {new Date().getFullYear()} Cornerstone Electrical Co. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
