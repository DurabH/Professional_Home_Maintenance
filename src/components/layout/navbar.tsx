"use client";

import Link from "next/link";
import Image from "next/image";
import { Phone, MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-5"
      )}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-md p-1">
            <img 
              src="/plogo.png" 
              alt="Logo" 
              className="w-full h-full object-contain"
            />
          </div>
          <div className="flex flex-col">
            <span className={cn("font-bold text-lg leading-tight", scrolled ? "text-text-dark" : "text-white")}>
              Professional
            </span>
            <span className={cn("text-xs font-semibold", scrolled ? "text-accent-orange" : "text-accent-orange")}>
              Home Maintenance
            </span>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link href="#hero" className={cn("relative font-medium transition-colors hover:text-accent-orange group", scrolled ? "text-text-dark" : "text-white")}>
            Home
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent-orange transition-all group-hover:w-full" />
          </Link>
          <Link href="#services" className={cn("relative font-medium transition-colors hover:text-accent-orange group", scrolled ? "text-text-dark" : "text-white")}>
            Services
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent-orange transition-all group-hover:w-full" />
          </Link>
          <Link href="#about" className={cn("relative font-medium transition-colors hover:text-accent-orange group", scrolled ? "text-text-dark" : "text-white")}>
            About
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent-orange transition-all group-hover:w-full" />
          </Link>
          <Link href="#contact" className={cn("relative font-medium transition-colors hover:text-accent-orange group", scrolled ? "text-text-dark" : "text-white")}>
            Contact
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent-orange transition-all group-hover:w-full" />
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <a href={`tel:${siteConfig.phone}`} className={cn("hidden sm:flex items-center gap-2 font-bold hover:text-accent-orange transition-colors", scrolled ? "text-bg-dark" : "text-white")}>
            <Phone size={18} />
            <span>{siteConfig.phoneDisplay}</span>
          </a>
          <a
            href={`https://wa.me/${siteConfig.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:block"
          >
            <Button variant="primary" size="sm">
              Book Now
            </Button>
          </a>
          <button 
            className={cn("md:hidden p-2", scrolled ? "text-text-dark" : "text-white")}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              {isMenuOpen ? (
                <path d="M18 6L6 18M6 6l12 12" />
              ) : (
                <>
                  <line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>
                </>
              )}
            </svg>
          </button>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg border-b border-gray-100 p-4 flex flex-col gap-4">
          <Link href="#hero" className="text-text-dark font-medium hover:text-accent-orange" onClick={() => setIsMenuOpen(false)}>Home</Link>
          <Link href="#services" className="text-text-dark font-medium hover:text-accent-orange" onClick={() => setIsMenuOpen(false)}>Services</Link>
          <Link href="#about" className="text-text-dark font-medium hover:text-accent-orange" onClick={() => setIsMenuOpen(false)}>About</Link>
          <Link href="#contact" className="text-text-dark font-medium hover:text-accent-orange" onClick={() => setIsMenuOpen(false)}>Contact</Link>
          <a
            href={`https://wa.me/${siteConfig.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2"
          >
            <Button variant="primary" className="w-full">
              Book Now
            </Button>
          </a>
        </div>
      )}
    </nav>
  );
}
