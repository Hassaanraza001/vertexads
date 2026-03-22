
"use client";

import Link from "next/link";
import Image from "next/image";
import { Instagram, MessageCircle, ShieldCheck, Loader2 } from "lucide-react";
import { useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { doc } from "firebase/firestore";

export function Footer() {
  const firestore = useFirestore();
  const brandingDocRef = useMemoFirebase(() => doc(firestore, "settings", "branding"), [firestore]);
  const { data: branding, isLoading } = useDoc(brandingDocRef);

  const logoUrl = branding?.logoUrl;

  return (
    <footer className="py-16 border-t border-white/10 bg-black">
      <div className="container px-6 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-3 group shrink-0">
              <div className="relative w-12 h-12 transition-transform group-hover:scale-110 flex items-center justify-center">
                {logoUrl ? (
                  <Image 
                    src={logoUrl} 
                    alt="Vertex Ads Logo" 
                    fill
                    className="object-contain"
                  />
                ) : isLoading ? (
                  <Loader2 className="w-4 h-4 text-primary animate-spin" />
                ) : null}
              </div>
              <span className="font-headline text-2xl tracking-tight font-black text-white">VERTEX<span className="text-primary">ADS</span></span>
            </Link>
            <p className="text-muted-foreground max-w-sm mb-8 mt-6 font-medium leading-relaxed">
              Vertex Ads is a modern digital marketing agency built to help your brand grow. We use smart tools, creative designs, and data-driven strategies to ensure your business stands out and attracts more customers in today's digital world.
            </p>
            <div className="flex gap-5">
              <a href="https://www.instagram.com/vertex_ads.in?igsh=MXJiaGhxZjF5aXlyaw==" target="_blank" rel="noopener noreferrer" className="w-14 h-14 rounded-2xl glass border border-white/10 flex items-center justify-center hover:bg-primary/20 hover:border-primary transition-all text-white hover:text-primary">
                <Instagram className="w-7 h-7" />
              </a>
              <a href="https://wa.me/917579015807" target="_blank" rel="noopener noreferrer" className="w-14 h-14 rounded-2xl glass border border-white/10 flex items-center justify-center hover:bg-primary/20 hover:border-primary transition-all text-white hover:text-primary">
                <MessageCircle className="w-7 h-7" />
              </a>
            </div>
          </div>

          <div>
            <h5 className="font-black mb-8 text-white text-lg uppercase tracking-widest">Our Company</h5>
            <ul className="space-y-4 text-muted-foreground font-medium">
              <li><Link href="#services" className="hover:text-primary transition-colors">Our Services</Link></li>
              <li><Link href="#portfolio" className="hover:text-primary transition-colors">Our Best Work</Link></li>
              <li><Link href="#process" className="hover:text-primary transition-colors">How We Work</Link></li>
              <li><Link href="#pricing" className="hover:text-primary transition-colors">Pricing Plans</Link></li>
            </ul>
          </div>

          <div>
            <h5 className="font-black mb-8 text-white text-lg uppercase tracking-widest">Get Help</h5>
            <ul className="space-y-4 text-muted-foreground font-medium">
              <li><Link href="#contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Terms of Use</Link></li>
              <li className="pt-6 border-t border-white/5">
                <Link href="/admin/login" className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-primary/40 hover:text-primary transition-colors">
                  <ShieldCheck className="w-3.5 h-3.5" /> Executive Portal
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-sm text-muted-foreground font-medium text-center md:text-left">
            © {new Date().getFullYear()} Vertex Ads Agency. All rights reserved. Helping premium brands reach their full potential every single day.
          </p>
        </div>
      </div>
    </footer>
  );
}
