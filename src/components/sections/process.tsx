
"use client";

import React from "react";
import { Search, PenTool, Rocket, BarChart4 } from "lucide-react";

const steps = [
  {
    title: "Plan",
    description: "Deep dive into your industry, audience, and competitors to build a winning strategy.",
    icon: Search,
  },
  {
    title: "Create",
    description: "Design premium assets, write high-converting copy, and build fast digital solutions.",
    icon: PenTool,
  },
  {
    title: "Execute",
    description: "Launch targeted campaigns across platforms to capture your ideal customer's attention.",
    icon: Rocket,
  },
  {
    title: "Grow",
    description: "Analyze performance data and optimize continuously to maximize your return on investment.",
    icon: BarChart4,
  },
];

export function Process() {
  return (
    <section id="process" className="py-24">
      <div className="container px-6 mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-primary font-bold tracking-widest uppercase text-sm mb-4">How we work</h2>
          <h3 className="font-headline text-4xl md:text-5xl font-bold">Our Proven Growth Framework</h3>
        </div>

        <div className="relative">
          {/* Connector Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-y-1/2" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {steps.map((step, index) => (
              <div key={step.title} className="relative flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full glass border border-white/20 flex items-center justify-center text-primary mb-6 z-10 bg-background group hover:scale-110 transition-transform">
                  <step.icon className="w-6 h-6" />
                  <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center border-4 border-background">
                    0{index + 1}
                  </div>
                </div>
                <h4 className="text-2xl font-bold mb-4">{step.title}</h4>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
