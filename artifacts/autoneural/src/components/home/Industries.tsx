import { motion } from 'framer-motion';
import { 
  HeartPulse, 
  Factory, 
  ShoppingBag, 
  Landmark, 
  HardHat, 
  Truck, 
  Utensils, 
  GraduationCap, 
  Building2, 
  Ship, 
  Home, 
  Car 
} from 'lucide-react';

export function Industries() {
  const industries = [
    { icon: HeartPulse, name: "Healthcare", desc: "Appointments, records, follow-ups" },
    { icon: Factory, name: "Manufacturing", desc: "Quality checks and factory reports" },
    { icon: ShoppingBag, name: "Retail", desc: "Orders, stock, customer support" },
    { icon: Landmark, name: "Finance", desc: "Invoices, approvals, risk checks" },
    { icon: HardHat, name: "Construction", desc: "Site updates and safety records" },
    { icon: Truck, name: "Logistics", desc: "Routes, shipments, delivery tracking" },
    { icon: Utensils, name: "Hospitality", desc: "Bookings, pricing, guest support" },
    { icon: GraduationCap, name: "Education", desc: "Student support and admin work" },
    { icon: Building2, name: "Government", desc: "Forms, files, public requests" },
    { icon: Ship, name: "Seafood Export", desc: "Buyers, pricing, export documents" },
    { icon: Home, name: "Real Estate", desc: "Leads, listings, property reports" },
    { icon: Car, name: "Automotive", desc: "Production, service, customer updates" }
  ];

  return (
    <section id="industries" className="py-24 bg-background" data-testid="industries-section">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-16">
          <motion.h2 
            className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
          >
            Industries We Serve
          </motion.h2>
          <motion.div 
            className="w-20 h-1 bg-primary rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {industries.map((ind, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="group p-6 bg-muted rounded-2xl border border-transparent hover:border-primary/30 hover:bg-white hover:shadow-clay hover:-translate-y-1 transition-all duration-300 cursor-pointer"
              data-testid={`industry-card-${index}`}
            >
              <ind.icon size={32} className="text-secondary-foreground group-hover:text-primary transition-colors mb-4" />
              <h4 className="text-lg font-heading font-semibold text-foreground mb-2">{ind.name}</h4>
              <p className="text-sm text-secondary-foreground">{ind.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
