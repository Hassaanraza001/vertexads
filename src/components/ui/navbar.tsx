"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Menu, X, ArrowUpRight, Loader2 } from "lucide-react";
import { useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { doc } from "firebase/firestore";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const firestore = useFirestore();
  const brandingDocRef = useMemoFirebase(() => doc(firestore, "settings", "branding"), [firestore]);
  const { data: branding, isLoading } = useDoc(brandingDocRef);

  const logoUrl = branding?.logoUrl;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Expertise", href: "#services" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Process", href: "#process" },
    { name: "Pricing", href: "#pricing" },
  ];

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-[40] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] px-4 md:px-8",
        isScrolled ? "py-2 md:py-3" : "py-6 md:py-10"
      )}
    >
      <div className={cn(
        "max-w-6xl mx-auto flex items-center justify-between transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] rounded-full px-4 md:px-8 py-1.5 md:py-2",
        isScrolled 
          ? "glass border border-primary/20 shadow-[0_8px_32px_rgba(0,0,0,0.8)] bg-black/60 backdrop-blur-3xl ring-1 ring-white/5" 
          : "bg-transparent"
      )}>
        <Link href="/" className="flex items-center gap-2 group shrink-0">
          <div className={cn(
            "relative transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] flex items-center justify-center",
            isScrolled ? "w-6 h-6" : "w-10 h-10 group-hover:scale-110"
          )}>
            {logoUrl ? (
              <Image 
                src={logoUrl} 
                alt="Vertex Ads Logo" 
                fill
                className="object-contain"
                priority
              />
            ) : isLoading ? (
              <Loader2 className="w-4 h-4 text-primary animate-spin" />
            ) : null}
          </div>
          <span className={cn(
            "font-headline tracking-tighter font-black uppercase transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
            isScrolled ? "text-sm md:text-base" : "text-lg md:text-2xl"
          )}>
            VERTEX<span className="text-primary">ADS</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={cn(
                "font-black text-white/60 hover:text-primary transition-all uppercase tracking-[0.2em] hover:tracking-[0.3em]",
                isScrolled ? "text-[8px]" : "text-[10px]"
              )}
            >
              {link.name}
            </Link>
          ))}
          <Button className={cn(
            "rounded-full font-black group bg-primary text-black hover:glow-primary shadow-lg shadow-primary/10 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
            isScrolled ? "px-4 h-8 text-[8px]" : "px-8 h-12 text-xs"
          )} asChild>
            <Link href="#contact">
              Initiate
              <ArrowUpRight className={cn(
                "ml-1.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform",
                isScrolled ? "w-3 h-3" : "w-4 h-4"
              )} />
            </Link>
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          className={cn(
            "md:hidden text-foreground flex items-center justify-center glass rounded-full border-white/5 transition-all",
            isScrolled ? "w-9 h-9" : "w-12 h-12"
          )}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={isScrolled ? 16 : 20} /> : <Menu size={isScrolled ? 16 : 20} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 top-0 left-0 w-full h-screen bg-black/98 backdrop-blur-3xl z-[110] md:hidden p-8 flex flex-col justify-center gap-10">
          <div className="flex justify-between items-center absolute top-10 left-10 right-10">
             <div className="relative w-14 h-14">
                {logoUrl && <Image src={logoUrl} alt="Logo" fill className="object-contain" />}
             </div>
            <button onClick={() => setIsMobileMenuOpen(false)} className="w-12 h-12 glass rounded-full flex items-center justify-center border-white/10">
              <X />
            </button>
          </div>
          <div className="flex flex-col gap-8 text-center">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-4xl font-black hover:text-primary transition-colors tracking-tighter"
              >
                {link.name}
              </Link>
            ))}
          </div>
          <Button className="rounded-full w-full py-10 text-xl font-black mt-10 bg-primary text-black" asChild onClick={() => setIsMobileMenuOpen(false)}>
            <Link href="#contact">Contact Strategy</Link>
          </Button>
        </div>
      )}
    </nav>
  );
}
