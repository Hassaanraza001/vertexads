"use client"

import React from "react"
import { Area, AreaChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { TrendingUp, ArrowUpRight, Zap, Target, BarChart3, PieChart } from "lucide-react"

const data = [
  { month: "Jan", growth: 100, reach: 50 },
  { month: "Feb", growth: 125, reach: 80 },
  { month: "Mar", growth: 180, reach: 150 },
  { month: "Apr", growth: 260, reach: 300 },
  { month: "May", growth: 340, reach: 450 },
  { month: "Jun", growth: 490, reach: 700 },
  { month: "Jul", growth: 650, reach: 950 },
  { month: "Aug", growth: 880, reach: 1200 },
]

export function GrowthVisual() {
  return (
    <section className="py-24 md:py-32 relative overflow-hidden bg-black/60">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-primary/5 rounded-full blur-[120px] animate-pulse-soft opacity-20 pointer-events-none" />
      
      <div className="container px-6 mx-auto relative z-10">
        <div className="glass-card rounded-[4rem] p-8 md:p-20 border-primary/20 bg-white/[0.01] shadow-[0_0_100px_-20px_rgba(212,175,55,0.1)]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            
            <div className="space-y-10 animate-in fade-in slide-in-from-left-8 duration-1000">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-[0.3em]">
                  <TrendingUp className="w-3.5 h-3.5" /> ROI Visualization
                </div>
                <h3 className="font-headline text-5xl md:text-7xl font-black tracking-tighter text-white leading-[0.9] mb-8">
                  Data Driven <span className="text-primary italic">Success</span>
                </h3>
                <p className="text-muted-foreground text-lg md:text-xl font-medium opacity-70 leading-relaxed max-w-lg">
                  We don't just guess; we use advanced analytics to track every click, view, and conversion. Watch your business scale with our precision-engineered marketing terminal.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-8 border-t border-white/5">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-primary">
                    <Zap className="w-4 h-4" />
                    <p className="text-2xl font-black tracking-tighter">8.8x</p>
                  </div>
                  <p className="text-[9px] text-white/30 uppercase font-black tracking-[0.2em]">ROI Multiplier</p>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-white">
                    <Target className="w-4 h-4" />
                    <p className="text-2xl font-black tracking-tighter">94%</p>
                  </div>
                  <p className="text-[9px] text-white/30 uppercase font-black tracking-[0.2em]">Ad Accuracy</p>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-white/80">
                    <BarChart3 className="w-4 h-4" />
                    <p className="text-2xl font-black tracking-tighter">1.2M+</p>
                  </div>
                  <p className="text-[9px] text-white/30 uppercase font-black tracking-[0.2em]">Monthly Impressions</p>
                </div>
              </div>
            </div>
            
            <div className="relative h-[400px] md:h-[500px] w-full animate-in fade-in slide-in-from-right-8 duration-[1500ms]">
              <div className="absolute inset-0 bg-primary/5 blur-[120px] rounded-full opacity-30 animate-pulse-soft" />
              
              <div className="relative h-full w-full glass rounded-[3rem] p-8 border-white/5 overflow-hidden">
                <div className="absolute top-6 left-8 flex items-center gap-3">
                   <div className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse" />
                   <span className="text-[10px] font-black uppercase tracking-widest text-primary/60">Live Performance Analytics</span>
                </div>
                
                <ChartContainer 
                  config={{ 
                    growth: { label: "Growth", color: "hsl(var(--primary))" },
                    reach: { label: "Reach", color: "rgba(255,255,255,0.2)" }
                  }}
                  className="h-full w-full pt-12"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorGrowth" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.4}/>
                          <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                        </linearGradient>
                        <linearGradient id="colorReach" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="rgba(255,255,255,0.1)" stopOpacity={0.1}/>
                          <stop offset="95%" stopColor="rgba(255,255,255,0.1)" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <XAxis 
                        dataKey="month" 
                        stroke="rgba(255,255,255,0.1)" 
                        fontSize={10} 
                        tickLine={false} 
                        axisLine={false}
                        tick={{ fill: 'rgba(255,255,255,0.2)', fontWeight: 800 }}
                        dy={15}
                      />
                      <YAxis hide />
                      <Tooltip content={<ChartTooltipContent hideLabel />} />
                      <Area 
                        type="monotone" 
                        dataKey="reach" 
                        stroke="rgba(255,255,255,0.1)" 
                        strokeWidth={2}
                        fillOpacity={1} 
                        fill="url(#colorReach)" 
                      />
                      <Area 
                        type="monotone" 
                        dataKey="growth" 
                        stroke="hsl(var(--primary))" 
                        strokeWidth={4}
                        fillOpacity={1} 
                        fill="url(#colorGrowth)" 
                        animationDuration={4000}
                        animationEasing="ease-in-out"
                        strokeLinecap="round"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </ChartContainer>

                <div className="absolute bottom-8 right-8 glass p-4 rounded-2xl border-white/10 animate-float-3d">
                   <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center text-primary">
                        <ArrowUpRight className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-[8px] font-black text-white/30 uppercase tracking-[0.2em]">Peak Performance</p>
                        <p className="text-lg font-black text-white">+880% ROI</p>
                      </div>
                   </div>
                </div>
              </div>

              {/* Decorative Floaters */}
              <div className="absolute -top-10 -right-10 w-32 h-32 glass rounded-[2.5rem] flex items-center justify-center border-white/10 hidden xl:flex animate-float-3d">
                <PieChart className="w-12 h-12 text-primary/40" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
