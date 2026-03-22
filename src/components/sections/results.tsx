"use client";

import React from "react";
import { StatCounter } from "@/components/ui/stat-counter";
import { Users, TrendingUp, Globe2, Award } from "lucide-react";

const stats = [
  { label: "Elite Clients", value: 100, suffix: "+", icon: Users },
  { label: "Global Reach", value: 1, suffix: "M+", icon: Globe2 },
  { label: "Avg. ROI Growth", value: 300, suffix: "%", icon: TrendingUp },
  { label: "Live Campaigns", value: 500, suffix: "+", icon: Award },
];

export function Results() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-primary/[0.03] -skew-y-2 origin-right" />
      <div className="container relative z-10 px-6 mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
          {stats.map((stat, index) => (
            <div key={stat.label} className="flex flex-col items-center group">
              <div className="w-14 h-14 bg-white/[0.03] glass rounded-2xl flex items-center justify-center text-primary mb-8 group-hover:scale-110 transition-transform duration-500">
                <stat.icon className="w-6 h-6" />
              </div>
              <div className="font-headline text-5xl md:text-7xl font-black mb-3 tracking-tighter">
                <StatCounter end={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-muted-foreground font-black uppercase tracking-widest text-xs opacity-60">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}