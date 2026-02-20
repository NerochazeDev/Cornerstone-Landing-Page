import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Calculator, Zap, Lightbulb, Sun, Shield, 
  ArrowRight, CheckCircle2, Info
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const services = [
  { 
    id: "installation", 
    name: "Socket/Switch Installation", 
    basePrice: 15000, 
    unit: "point",
    icon: Zap,
    description: "Professional fitting of electrical points"
  },
  { 
    id: "wiring", 
    name: "Complete House Wiring", 
    basePrice: 250000, 
    unit: "flat/building",
    icon: Shield,
    description: "Full conduit or surface wiring"
  },
  { 
    id: "solar", 
    name: "Solar System Setup", 
    basePrice: 450000, 
    unit: "kVA",
    icon: Sun,
    description: "Inverters, panels and battery bank"
  },
  { 
    id: "lighting", 
    name: "Security Lighting", 
    basePrice: 35000, 
    unit: "fixture",
    icon: Lightbulb,
    description: "Motion sensors and outdoor floods"
  }
];

export function InstantQuote() {
  const [selectedService, setSelectedService] = useState(services[0]);
  const [quantity, setQuantity] = useState(1);

  const total = selectedService.basePrice * quantity;

  return (
    <Card className="bg-card border-border overflow-hidden shadow-2xl shadow-primary/5">
      <div className="bg-primary p-6 text-primary-foreground">
        <div className="flex items-center gap-3 mb-2">
          <Calculator className="w-6 h-6" />
          <h3 className="text-xl font-bold uppercase tracking-tight">Instant Quote Estimator</h3>
        </div>
        <p className="text-primary-foreground/80 text-sm">Get a transparent price estimate in seconds.</p>
      </div>

      <div className="p-8 space-y-8">
        <div className="space-y-4">
          <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Select Service</label>
          <div className="grid grid-cols-2 gap-3">
            {services.map((service) => (
              <button
                key={service.id}
                onClick={() => setSelectedService(service)}
                className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${
                  selectedService.id === service.id 
                  ? "border-primary bg-primary/5 text-primary" 
                  : "border-border hover:border-primary/30"
                }`}
              >
                <service.icon className="w-6 h-6 mb-2" />
                <span className="text-xs font-bold text-center">{service.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-end">
            <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
              Number of {selectedService.unit}s
            </label>
            <span className="text-2xl font-black text-primary">{quantity}</span>
          </div>
          <input 
            type="range" 
            min="1" 
            max={selectedService.id === 'wiring' ? 5 : 20} 
            value={quantity}
            onChange={(e) => setQuantity(parseInt(e.target.value))}
            className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
          />
        </div>

        <div className="pt-6 border-t border-border">
          <div className="flex justify-between items-center mb-6">
            <div>
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Estimated Total</p>
              <p className="text-3xl font-black text-foreground">
                ₦{total.toLocaleString()}
              </p>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-bold text-secondary uppercase tracking-widest">Est. Duration</p>
              <p className="text-sm font-bold text-foreground">1-3 Days</p>
            </div>
          </div>

          <Button asChild className="w-full h-14 text-lg font-black uppercase tracking-tighter group">
            <a href={`https://wa.me/2347068574490?text=Hi, I used your calculator and want to book a ${selectedService.name} for ${quantity} ${selectedService.unit}s.`}>
              Book This Service
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>
          
          <div className="flex items-center gap-2 justify-center mt-4 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
            <Info className="w-3 h-3" />
            Final price subject to physical inspection
          </div>
        </div>
      </div>
    </Card>
  );
}
