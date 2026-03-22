
"use client";

import React from "react";
import { ArrowUpRight, Palette, Layers, Sparkles, Instagram, Code, Shield, Cpu, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import { useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection } from "firebase/firestore";

const ICON_MAP: Record<string, any> = {
  Palette,
  Layers,
  Instagram,
  Sparkles,
  Code,
  Shield,
  Cpu,
  Zap
};

export function Services() {
  const firestore = useFirestore();
  const servicesQuery = useMemoFirebase(() => collection(firestore, "services"), [firestore]);
  const { data: services } = useCollection(servicesQuery);

  const defaultServices = [
    {
      id: "def-ux",
      title: "Premium Web Design",
      description: "We build fast, beautiful, and mobile-friendly websites that showcase your brand's unique quality. Every design is custom-made to attract your target audience and turn simple visitors into loyal paying customers. We ensure your site looks great on phones, tablets, and computers.",
      icon: "Palette",
      color: "from-primary to-accent",
      features: ["Custom UI/UX", "Mobile First", "SEO Ready", "Fast Loading"],
      delay: "delay-0"
    },
    {
      id: "def-eco",
      title: "Smart Digital Tools",
      description: "We create smart tools like digital QR menus and automated systems that make your business run much smoother. These modern tools help you save time, improve customer service, and modernise your daily operations for better growth and efficiency in the long run.",
      icon: "Layers",
      color: "from-accent to-primary",
      features: ["Smart QR Menus", "Sales Automation", "Digital Order Tracking", "CRM Setup"],
      delay: "delay-[150ms]"
    },
    {
      id: "def-prod",
      title: "Cinematic Video",
      description: "Tell your brand's story with professional cinematic videos, premium Instagram reels, and high-quality photography. We capture the true essence of your brand to grab attention on social media and build instant trust with your clients through visual storytelling.",
      icon: "Instagram",
      color: "from-primary via-accent to-primary",
      features: ["4K Cinema Reels", "Brand Storytelling", "Product Shoots", "Drone Coverage"],
      delay: "delay-[300ms]"
    },
    {
      id: "def-growth",
      title: "Business Growth Ads",
      description: "Grow your sales with data-driven ad strategies and targeted marketing campaigns. We find the right people for your business and use high-converting ads on Google, Instagram, and Facebook to ensure you get the best return on your investment every single month.",
      icon: "Sparkles",
      color: "from-accent to-primary",
      features: ["FB/IG Paid Ads", "Google Search Ads", "Analytics Reports", "Retargeting"],
      delay: "delay-[450ms]"
    }
  ];

  const displayServices = services && services.length > 0 ? services.map((s, i) => ({
    id: s.id,
    title: s.name,
    description: s.description,
    icon: s.iconUrl || (i % 4 === 0 ? "Palette" : i % 4 === 1 ? "Layers" : i % 4 === 2 ? "Instagram" : "Sparkles"),
    color: i % 2 === 0 ? "from-primary to-accent" : "from-accent to-primary",
    features: s.features || [],
    delay: `delay-[${(i % 5) * 100}ms]`
  })) : defaultServices;

  return (
    <section id="services" className="pt-24 md:pt-40 pb-16 relative overflow-hidden bg-background border-y border-white/5">
      <div className="absolute inset-y-0 left-1/4 w-px bg-white/5 hidden lg:block" />
      <div className="absolute inset-y-0 left-2/4 w-px bg-white/5 hidden lg:block" />
      <div className="absolute inset-y-0 left-3/4 w-px bg-white/5 hidden lg:block" />

      <div className="container px-6 mx-auto relative z-10">
        <div className="flex flex-col items-center text-center mb-24 md:mb-32">
          <div className="inline-flex items-center gap-2.5 px-5 py-1.5 rounded-full bg-primary/5 border border-primary/10 text-primary text-[10px] font-black uppercase tracking-[0.3em] mb-8">
            What We Do
          </div>
          <h2 className="font-headline text-4xl md:text-6xl lg:text-7xl font-black mb-6 tracking-tighter leading-tight text-white">
            Modern Marketing <span className="text-white/60 italic">Services</span>
          </h2>
          <p className="text-muted-foreground text-base md:text-lg lg:text-xl leading-relaxed max-w-2xl font-medium opacity-70">
            We build digital tools that don't just work—they help your brand stand out and grow in a competitive market. Our team focuses on results that matter for your business.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {displayServices.map((service) => {
            const IconComponent = ICON_MAP[service.icon] || Sparkles;
            return (
              <div 
                key={service.id}
                className={cn(
                  "group relative p-8 md:p-10 glass-card rounded-[2.5rem] flex flex-col h-full transition-all duration-[700ms] hover:-translate-y-3 animate-in fade-in slide-in-from-bottom-8 duration-[700ms]",
                  service.delay
                )}
              >
                <div className="flex items-center justify-between mb-10">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} p-[1px] group-hover:rotate-12 group-hover:scale-110 transition-all duration-[500ms] shadow-lg group-hover:shadow-primary/20`}>
                    <div className="w-full h-full bg-background/90 backdrop-blur-3xl rounded-[inherit] flex items-center justify-center">
                      <IconComponent className="w-6 h-6 text-primary group-hover:text-accent group-hover:scale-110 transition-all duration-[500ms]" />
                    </div>
                  </div>
                  <div className="w-9 h-9 glass rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-[500ms] translate-x-2 group-hover:translate-x-0">
                    <ArrowUpRight className="w-4 h-4 text-primary" />
                  </div>
                </div>
                
                <h4 className="text-xl md:text-2xl font-black mb-4 tracking-tight group-hover:text-primary transition-colors duration-[500ms] text-white text-left">{service.title}</h4>
                <p className="text-muted-foreground/80 mb-8 flex-grow text-sm md:text-base leading-relaxed font-medium text-left">{service.description}</p>
                
                <ul className="space-y-3 pt-6 border-t border-white/5">
                  {service.features && service.features.map((feature: string, fIdx: number) => (
                    <li key={`${service.id}-f-${fIdx}`} className="flex items-center gap-3 text-[11px] font-black uppercase tracking-widest text-white/70 group-hover:text-primary transition-colors">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary/30 group-hover:bg-primary group-hover:scale-150 transition-all duration-[500ms]" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
