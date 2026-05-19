"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/data/site-config";
import { Phone, CheckCircle } from "lucide-react";

export function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-bg-dark">
      {/* Background Image Placeholder / Gradient */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-bg-dark via-bg-dark/80 to-transparent z-10" />
        <div className="absolute inset-0 bg-accent-orange/5 mix-blend-overlay" />
      </div>

      <div className="container mx-auto px-4 relative z-20">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-8">
          <div className="w-full lg:w-4/12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-block px-5 py-2 mb-8 text-sm font-bold tracking-wider text-accent-orange uppercase bg-accent-orange/10 rounded-full border border-accent-orange/20">
                {siteConfig.availability}
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-8">
                Professional <br />
                Home Maintenance <span className="text-accent-orange block mt-2 text-3xl md:text-4xl lg:text-5xl">Services in {siteConfig.location}</span>
              </h1>
              <p className="text-lg text-white/80 mb-10 max-w-xl leading-relaxed">
                From AC repair to full home renovation, our experienced team provides 
                fast, reliable, and affordable solutions for your home.
              </p>

              <div className="flex flex-wrap gap-4 mb-12">
                <a href={`tel:${siteConfig.phone}`}>
                  <Button size="lg" variant="primary" className="flex gap-2 px-6 py-4 text-base">
                    <Phone size={20} />
                    Call {siteConfig.phoneDisplay}
                  </Button>
                </a>
                <a href="#services">
                  <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-bg-dark px-6 py-4 text-base">
                    Explore Services
                  </Button>
                </a>
              </div>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="w-full lg:w-8/12 mt-8 lg:mt-0"
          >
            <div className="relative w-full h-full flex items-center justify-center">
              <Image 
                src="/main-Photoroom.png" 
                alt="Home Maintenance" 
                width={1400} 
                height={1400} 
                className="w-full h-auto object-contain max-h-[850px] drop-shadow-2xl"
                priority
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Hero Accent */}
      <div className="absolute right-0 bottom-0 w-1/3 h-1/2 bg-brand-orange/10 blur-[120px] rounded-full pointer-events-none" />
    </section>
  );
}
