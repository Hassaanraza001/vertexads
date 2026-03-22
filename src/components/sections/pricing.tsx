"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { Check, Sparkles, Diamond, Zap, Crown } from "lucide-react";
import { cn } from "@/lib/utils";
import { useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection } from "firebase/firestore";

const ICON_MAP: Record<string, any> = {
  Zap,
  Diamond,
  Crown
};

export function Pricing() {
  const firestore = useFirestore();
  const pricingQuery = useMemoFirebase(() => collection(firestore, "pricingPlans"), [firestore]);
  const { data: pricingPlans } = useCollection(pricingQuery);

  const defaultPlans = [
    {
      id: "default-foundation",
      name: "Basic",
      price: "8,000",
      description: "Perfect for small shops and startups looking to build an online presence without a big budget.",
      features: ["Social Setup", "2 Premium Reels", "Landing Page", "Monthly Report", "Email Support"],
      isPopular: false,
      icon: "Zap",
    },
    {
      id: "default-architect",
      name: "Standard",
      price: "15,000",
      description: "The best choice for growing businesses that need serious marketing and better digital tools.",
      features: ["FB & IG Paid Ads", "4 Premium Reels", "Full SEO Setup", "QR Menu Integration", "Marketing Strategy", "Priority Support"],
      isPopular: true,
      icon: "Diamond",
    },
    {
      id: "default-signature",
      name: "Premium",
      price: "30,000",
      description: "Complete marketing and digital management for luxury brands who want the absolute best results.",
      features: ["Full Marketing Plan", "8+ Cinema Reels", "Custom Sales Tool", "24/7 Priority Support", "Total ROI Growth", "Business Dashboard"],
      isPopular: false,
      icon: "Crown",
    },
  ];

  const formatPrice = (p: any) => {
    const val = Number(p);
    if (isNaN(val)) return p;
    return `₹${val.toLocaleString()}`;
  };

  const displayPlans = pricingPlans && pricingPlans.length > 0 ? pricingPlans.map(plan => ({
    id: plan.id,
    name: plan.name,
    price: formatPrice(plan.price),
    description: plan.description,
    features: plan.features || [],
    isPopular: plan.isHighlighted,
    icon: plan.name === "Premium" ? "Crown" : plan.name === "Standard" ? "Diamond" : "Zap"
  })) : defaultPlans;

  return (
    <section id="pricing" className="pt-24 pb-12 md:pb-16 bg-black/60 relative overflow-hidden">
      <div className="container px-6 mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-primary/5 border border-primary/10 text-primary text-[10px] font-black uppercase tracking-[0.3em] mb-6">
             Our Pricing
          </div>
          <h2 className="font-headline text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter mb-4 leading-tight text-white">
            Choose Your <span className="text-primary italic">Plan</span>
          </h2>
          <p className="text-muted-foreground text-base md:text-lg font-medium opacity-70">
            We offer clear and simple pricing plans built to help your business grow and reach more customers without any hidden costs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end">
          {displayPlans.map((plan) => {
            const Icon = ICON_MAP[plan.icon] || Zap;
            return (
              <div 
                key={plan.id}
                className={cn(
                  "group relative p-8 md:p-10 rounded-[3rem] transition-all duration-700 flex flex-col h-full overflow-hidden border border-white/5",
                  "hover:scale-[1.02] hover:-translate-y-2 hover:border-primary/30 hover:bg-white/[0.03] hover:shadow-primary/5",
                  plan.isPopular 
                    ? "bg-white/[0.02] border-primary/20 py-12 shadow-primary/10" 
                    : "bg-white/[0.01]"
                )}
              >
                {plan.isPopular && (
                  <div className="absolute top-6 right-8 bg-primary text-black text-[9px] uppercase font-black px-4 py-1.5 rounded-full flex items-center gap-2 shadow-lg">
                    <Sparkles className="w-3 h-3" /> Most Popular
                  </div>
                )}
                
                <div className="mb-10">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-8 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg md:text-xl font-black mb-4 tracking-tight uppercase group-hover:text-primary transition-colors text-white">{plan.name}</h4>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter text-white">{plan.price}</span>
                    <span className="text-muted-foreground text-[10px] font-bold uppercase tracking-widest">/mo</span>
                  </div>
                  <p className="mt-4 text-muted-foreground leading-relaxed font-medium text-sm opacity-80 italic">"{plan.description}"</p>
                </div>

                <ul className="space-y-4 mb-12 flex-grow">
                  {plan.features.map((feature: string, idx: number) => (
                    <li key={`${plan.id}-feat-${idx}`} className="flex items-center gap-3 text-sm font-bold">
                      <div className="w-4.5 h-4.5 rounded-full bg-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-black transition-all">
                        <Check className="w-2.5 h-2.5" />
                      </div>
                      <span className="text-white/80 group-hover:text-white transition-colors">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button 
                  variant={plan.isPopular ? "default" : "outline"} 
                  className={cn(
                    "w-full h-16 rounded-2xl text-lg font-black transition-all duration-500",
                    plan.isPopular ? "bg-primary text-black" : "glass border-white/10 hover:border-primary/40"
                  )}
                >
                  Choose Plan
                </Button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}