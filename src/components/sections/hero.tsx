
"use client";

import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Sparkles, Crown, Globe, Loader2 } from "lucide-react";
import { useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { doc } from "firebase/firestore";

export function Hero() {
  const firestore = useFirestore();
  const heroDocRef = useMemoFirebase(() => doc(firestore, "settings", "heroFeature"), [firestore]);
  const { data: heroData, isLoading } = useDoc(heroDocRef);
  
  const heroImg = heroData?.imageUrl;
  const heading = heroData?.title || "Grow your business with Vertex Ads";
  const subheading = heroData?.subheading || "We help hotels, restaurants, and premium brands get more customers with high-quality websites, cinematic video production, and smart digital tools. Our goal is to make your business look professional, attract a premium audience, and help you scale faster in today's digital world. We focus on delivering real growth through modern technology and creative marketing strategies.";
  const label = heroData?.label || "Our Best Work";

  const renderHeading = () => {
    if (heading.includes('Vertex Ads')) {
      const parts = heading.split('Vertex Ads');
      return (
        <>
          {parts[0]} <span className="text-primary italic">Vertex Ads</span> {parts[1]}
        </>
      );
    }
    return heading;
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-32 pb-20">
      <div className="absolute top-[-10%] left-[-5%] w-[60%] h-[60%] bg-primary/5 rounded-full blur-[150px] animate-pulse-soft" />
      <div className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[40%] bg-accent/5 rounded-full blur-[150px] animate-pulse-soft delay-[2000ms]" />

      <div className="container relative z-10 px-6 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          <div className="flex flex-col items-start text-left max-w-2xl animate-in fade-in slide-in-from-left-12 duration-[1000ms]">
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full glass border border-white/5 text-primary text-[9px] font-black uppercase tracking-[0.4em] mb-10">
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              {label}
            </div>

            <h1 className="font-headline text-5xl sm:text-6xl md:text-7xl font-black mb-8 leading-[0.95] tracking-tighter text-white">
              {renderHeading()}
            </h1>
            
            <p className="text-base md:text-lg lg:text-xl text-muted-foreground/80 mb-12 leading-relaxed font-medium max-w-lg">
              {subheading}
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-5 w-full sm:w-auto">
              <Button size="lg" className="rounded-full px-10 h-16 text-lg font-black group bg-primary text-black hover:glow-primary shadow-xl shadow-primary/10 transition-all duration-[700ms] w-full sm:w-auto">
                Get Started <ArrowRight className="ml-2.5 w-6 h-6 group-hover:translate-x-1.5 transition-transform" />
              </Button>
              <Button variant="ghost" size="lg" className="rounded-full px-10 h-16 text-lg font-black glass hover:bg-white/5 group border-white/5 text-white w-full sm:w-auto">
                <div className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center mr-3 group-hover:bg-primary/10 transition-colors">
                  <Play className="w-4 h-4 fill-primary text-primary" />
                </div>
                Watch Showreel
              </Button>
            </div>
          </div>

          <div className="relative animate-in fade-in zoom-in-95 duration-[1500ms] delay-[300ms]">
            <div className="absolute -inset-10 bg-primary/5 blur-[100px] rounded-full opacity-30 animate-pulse-soft" />
            <div className="relative glass rounded-[2.5rem] md:rounded-[3.5rem] p-2 overflow-hidden border border-white/5 group shadow-2xl shadow-black/50">
              <div className="relative aspect-[4/3] w-full rounded-[2rem] md:rounded-[3rem] overflow-hidden bg-black/40 flex items-center justify-center">
                {heroImg ? (
                  <Image 
                    src={heroImg} 
                    alt="Vertex Premium Experience"
                    fill
                    className="object-cover transition-transform duration-[4000ms] group-hover:scale-105"
                    priority
                  />
                ) : isLoading ? (
                  <Loader2 className="w-12 h-12 text-primary animate-spin" />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-white/[0.05] to-transparent flex items-center justify-center">
                    <Crown className="w-24 h-24 text-primary/10" />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </div>
            </div>
            
            <div className="absolute -top-6 -right-6 w-24 h-24 glass rounded-[2rem] rotate-12 flex items-center justify-center border-white/10 hidden xl:flex animate-float-3d">
              <Sparkles className="w-10 h-10 text-primary" />
            </div>
            <div className="absolute -bottom-6 -left-6 w-20 h-20 glass rounded-full flex items-center justify-center border-white/10 hidden xl:flex animate-float-3d delay-[1000ms]">
              <Globe className="w-8 h-8 text-primary" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
