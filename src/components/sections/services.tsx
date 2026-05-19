"use client";

import { motion, AnimatePresence } from "framer-motion";
import { services } from "@/data/site-config";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { ChevronDown, Check } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function Services() {
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <section id="services" className="py-24 bg-bg-light">
      <div className="container mx-auto px-4">
        <SectionHeading
          title="Our Professional Services"
          subtitle="We provide a wide range of home maintenance and renovation services across Dubai, ensuring quality and customer satisfaction."
        />

        {/* Mobile Swipeable Carousel */}
        <div className="md:hidden overflow-hidden py-4 -mx-4">
          <motion.div 
            className="flex gap-4 px-4 cursor-grab active:cursor-grabbing"
            drag="x"
            dragConstraints={{ left: -1000, right: 0 }}
          >
            {services.map((service) => (
              <div key={service.id} className="min-w-[85vw]">
                <ServiceCard service={service} activeId={activeId} setActiveId={setActiveId} />
              </div>
            ))}
          </motion.div>
        </div>

        {/* Desktop Grid */}
        <div className="hidden md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} activeId={activeId} setActiveId={setActiveId} />
          ))}
        </div>

        <div className="mt-20 text-center">
          <div className="inline-block p-1 rounded-2xl bg-white shadow-sm border border-slate-100">
            <div className="px-8 py-6 rounded-xl bg-bg-dark text-white">
              <h4 className="text-xl md:text-2xl font-bold mb-2">Need a custom service or a full renovation?</h4>
              <p className="text-orange-200 mb-6 text-white/90">Contact us for a free inspection and quote for your specific needs.</p>
              <Button variant="primary" size="lg">
                Get a Free Quote
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service, activeId, setActiveId }: { service: any, activeId: string | null, setActiveId: (id: string | null) => void }) {
  const isExpanded = activeId === service.id;

  return (
    <motion.div
      onHoverStart={() => setActiveId(service.id)}
      onHoverEnd={() => setActiveId(null)}
      onTap={() => setActiveId(isExpanded ? null : service.id)}
      whileHover={{ y: -15, scale: 1.03 }}
      transition={{ duration: 0.3, type: "spring", stiffness: 300 }}
      className="group bg-white rounded-2xl p-8 shadow-sm hover:shadow-2xl transition-all duration-300 border border-slate-100 flex flex-col h-full cursor-pointer"
    >
      <div className="w-20 h-20 bg-bg-dark/5 text-bg-dark rounded-full overflow-hidden flex items-center justify-center mb-6 group-hover:rounded-2xl transition-all duration-500 mx-auto">
        {service.id === "ac-repair" && <img src="/actech.jpeg" alt={service.title} className="w-full h-full object-cover" />}
        {service.id === "plumbing" && <img src="/plumber.jpeg" alt={service.title} className="w-full h-full object-cover" />}
        {service.id === "electrical" && <img src="/electrical.jpeg" alt={service.title} className="w-full h-full object-cover" />}
        {service.id === "painting" && <img src="/painting.jpeg" alt={service.title} className="w-full h-full object-cover" />}
        {service.id === "renovation" && <img src="/full.jpeg" alt={service.title} className="w-full h-full object-cover" />}
      </div>
      <h3 className="text-2xl font-bold text-text-dark mb-4 group-hover:text-bg-dark transition-colors text-center">
        {service.title}
      </h3>
      <p className="text-slate-600 mb-6 leading-relaxed text-center">
        {service.description}
      </p>

      <div className={cn(
        "flex items-center gap-2 font-bold text-accent-orange mb-4 transition-all duration-300",
        isExpanded ? "justify-start" : "justify-center"
      )}>
        Read More <ChevronDown size={18} />
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <ul className="space-y-3 pt-4 border-t border-slate-100">
              {service.details?.map((detail: string) => (
                <li key={detail} className="flex items-start gap-2 text-sm text-slate-600">
                  <Check size={16} className="text-accent-orange mt-0.5 flex-shrink-0" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
