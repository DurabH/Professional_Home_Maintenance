"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { features, siteConfig } from "@/data/site-config";
import { SectionHeading } from "@/components/ui/section-heading";
import { Check } from "lucide-react";

export function Features() {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/2"
          >
            <motion.div 
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
              className="relative cursor-pointer"
            >
              <div className="w-full aspect-square rounded-3xl overflow-hidden shadow-2xl relative z-10 border border-accent-orange/20">
                <Image 
                  src="/plogo.png" 
                  alt="Company Logo" 
                  width={600} 
                  height={600} 
                  className="w-full h-full object-contain p-8 bg-white"
                />
              </div>
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-accent-orange rounded-2xl -z-0" />
              <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-slate-100 rounded-full -z-0" />
            </motion.div>
          </motion.div>

          <div className="w-full lg:w-1/2">
          <div className="mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-text-dark mb-6">Why Choose Professional Home Maintenance?</h2>
            <p className="text-slate-600 text-lg">We take pride in our workmanship and customer service. Here is what sets us apart from the rest.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-10">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="flex gap-4"
            >
              <div className="flex-shrink-0 w-10 h-10 bg-accent-orange/10 text-accent-orange rounded-full flex items-center justify-center">
                <Check size={20} strokeWidth={3} />
              </div>
              <div>
                <h4 className="font-bold text-text-dark mb-2">{feature.title}</h4>
                <p className="text-slate-600 text-sm leading-relaxed">{feature.description}</p>
              </div>
            </motion.div>
          ))}
          </div>

          <div className="mt-12 p-6 bg-bg-light rounded-2xl border border-slate-100">
           <p className="text-text-dark italic">
             "Our mission is to provide the highest quality maintenance services in Dubai, 
             ensuring your home remains comfortable and safe all year round."
           </p>
           <div className="mt-4 flex items-center gap-3">
               <div className="w-12 h-12 rounded-full overflow-hidden border border-slate-700">
                 <Image 
                   src="/fayyaz.jpeg" 
                   alt="Fayyaz" 
                   width={48} 
                   height={48} 
                   className="w-full h-full object-cover"
                 />
               </div>
               <div>
                 <p className="font-bold text-text-dark text-sm">Fayyaz</p>
                 <p className="text-slate-400 text-xs uppercase tracking-wide">Managing Director</p>
                 <p className="text-accent-orange text-xs font-semibold">{siteConfig.name}</p>
               </div>
            </div>


          </div>
          </div>
        </div>
      </div>
    </section>
  );
}
