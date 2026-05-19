import { siteConfig } from "@/data/site-config";
import Image from "next/image";
import { Phone, MessageCircle, Mail, MapPin } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-bg-dark text-slate-300 pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-white rounded-lg overflow-hidden flex items-center justify-center shadow-md p-1">
                <Image 
                  src="/plogo.png" 
                  alt="Logo" 
                  width={40} 
                  height={40} 
                  className="object-contain w-full h-full"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-white font-bold text-xl leading-tight">Professional</span>
                <span className="text-accent-orange font-semibold text-xs uppercase tracking-wider">Home Maintenance</span>
              </div>
            </div>
            <p className="text-slate-400 mb-8 leading-relaxed">
              Your trusted partner for all home maintenance needs in Dubai. 
              Available 24/7 for emergency repairs and renovations.
            </p>
            <div className="flex gap-4">
              {/* Social placeholders */}
              {[1, 2, 3].map((i) => (
                <div key={i} className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-accent-orange transition-colors cursor-pointer" />
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#hero" className="hover:text-accent-orange transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-accent-orange transition-colors">Services</a></li>
              <li><a href="#about" className="hover:text-accent-orange transition-colors">About Us</a></li>
              <li><a href="#contact" className="hover:text-accent-orange transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6">Our Services</h4>
            <ul className="space-y-4">
              <li><a href="#services" className="hover:text-accent-orange transition-colors">AC Repair</a></li>
              <li><a href="#services" className="hover:text-accent-orange transition-colors">Plumbing</a></li>
              <li><a href="#services" className="hover:text-accent-orange transition-colors">Electrical</a></li>
              <li><a href="#services" className="hover:text-accent-orange transition-colors">Painting & Gypsum Work</a></li>
              <li><a href="#services" className="hover:text-accent-orange transition-colors">Renovation</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6">Contact Info</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <Phone size={20} className="text-accent-orange flex-shrink-0 mt-1" />
                <div>
                  <p className="text-slate-400 text-xs mb-1 uppercase tracking-wider font-bold">Call Us</p>
                  <a href={`tel:${siteConfig.phone}`} className="text-white font-bold hover:text-accent-orange transition-colors">
                    {siteConfig.phoneDisplay}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <a href={`https://wa.me/${siteConfig.whatsapp}`} className="flex-shrink-0 mt-1">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-green-500">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.549 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
                  </svg>
                </a>
                <div>
                  <p className="text-slate-400 text-xs mb-1 uppercase tracking-wider font-bold">WhatsApp</p>
                  <a href={`https://wa.me/${siteConfig.whatsapp}`} className="text-white font-bold hover:text-green-500 transition-colors">
                    {siteConfig.whatsappDisplay}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <MapPin size={20} className="text-red-500 flex-shrink-0 mt-1" />
                <div>
                  <p className="text-slate-400 text-xs mb-1 uppercase tracking-wider font-bold">Location</p>
                  <p className="text-white font-bold">{siteConfig.location}, UAE</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>© {currentYear} {siteConfig.name}. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
