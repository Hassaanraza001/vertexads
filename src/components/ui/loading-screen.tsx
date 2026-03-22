
'use client';

import React from 'react';
import { cn } from '@/lib/utils';

export function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-[9999] bg-black flex flex-col items-center justify-center overflow-hidden">
      {/* Background Layers */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.08)_0%,transparent_70%)]" />
      
      {/* Animated Scanning Beam */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-[40vh] bg-gradient-to-b from-primary/10 to-transparent opacity-20 -translate-y-full animate-scanning" />
      </div>

      {/* Futuristic Glow Points */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[120px] animate-pulse-soft" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-[120px] animate-pulse-soft delay-[2000ms]" />
      
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-4xl w-full">
        {/* Animated Vertex "V" Icon */}
        <div className="relative mb-12 group">
          <div className="absolute -inset-10 bg-primary/20 rounded-full blur-[60px] opacity-40 animate-pulse-glow" />
          <div className="relative w-28 h-28 md:w-36 md:h-36 flex items-center justify-center animate-in fade-in zoom-in-75 duration-1000">
            <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_20px_rgba(212,175,55,0.5)]">
              <path 
                d="M20,20 L50,85 L80,20" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="8" 
                strokeLinecap="round" 
                strokeLinejoin="round"
                className="text-primary animate-draw-v"
              />
              <path 
                d="M35,20 L50,55 L65,20" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="4" 
                strokeLinecap="round" 
                strokeLinejoin="round"
                className="text-primary/40 animate-draw-v [animation-delay:500ms]"
              />
            </svg>
          </div>
        </div>

        {/* Branding Title */}
        <div className="mb-10 overflow-hidden">
          <h2 className="font-headline text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter uppercase animate-reveal bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-primary/60">
            Vertex<span className="text-primary italic">Ads</span>
          </h2>
        </div>
        
        {/* Vision Lines with better spacing */}
        <div className="flex flex-col items-center gap-10 relative">
          <div className="overflow-hidden">
            <p className="text-xl md:text-3xl font-medium text-white/90 tracking-tight animate-reveal [animation-delay:400ms] leading-relaxed max-w-2xl">
              Elevating Premium Brands through <br className="hidden md:block" />
              <span className="text-primary italic font-black">Cinematic Storytelling</span>.
            </p>
          </div>
          
          <div className="flex items-center justify-center gap-6 animate-reveal [animation-delay:600ms]">
            <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-primary/40" />
            <div className="w-2 h-2 rounded-full bg-primary/80 animate-pulse shadow-[0_0_10px_rgba(212,175,55,0.6)]" />
            <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-primary/40" />
          </div>

          <div className="overflow-hidden">
            <p className="text-[10px] md:text-xs font-black text-white/30 uppercase tracking-[0.5em] animate-reveal [animation-delay:800ms] leading-loose">
              Your Partner in Strategic Digital Growth
            </p>
          </div>
        </div>
      </div>

      {/* Status Bar */}
      <div className="absolute bottom-12 left-0 right-0 flex flex-col items-center gap-3 opacity-20">
         <div className="flex items-center gap-3">
            <div className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" />
            <span className="text-[8px] font-black uppercase tracking-[0.4em] text-white/50">Terminal Connection Secured</span>
         </div>
         <p className="text-[7px] font-black uppercase tracking-[0.6em] text-white/10">Vertex Executive System v2.0</p>
      </div>

      <style jsx global>{`
        @keyframes draw-v {
          0% { stroke-dasharray: 200; stroke-dashoffset: 200; opacity: 0; }
          100% { stroke-dasharray: 200; stroke-dashoffset: 0; opacity: 1; }
        }
        .animate-draw-v {
          animation: draw-v 2.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </div>
  );
}
