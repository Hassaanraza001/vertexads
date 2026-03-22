"use client";

import React, { useState } from "react";
import { generateAdHeadlineSuggestions } from "@/ai/flows/generate-ad-headline-suggestions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2, Wand2, Copy, Sparkles, Zap, BrainCircuit, Rocket, Cpu, Layers } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

export function AIAdGenerator() {
  const [loading, setLoading] = useState(false);
  const [headlines, setHeadlines] = useState<string[]>([]);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    businessName: "",
    industry: "Restaurant",
    productService: "",
    keyBenefit: "",
    tone: "Luxurious",
    targetAudience: "Customers"
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setHeadlines([]);
    try {
      const result = await generateAdHeadlineSuggestions({
        ...formData,
        numberOfHeadlines: 5
      });
      setHeadlines(result.headlines);
      toast({
        title: "Done!",
        description: "Your ad headlines are ready.",
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Something went wrong. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      description: "Copied to clipboard.",
    });
  };

  return (
    <section className="section-padding bg-black/40 relative overflow-hidden">
      <div className="container px-6 mx-auto relative z-10">
        <div className="text-center mb-24">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-primary/5 border border-primary/10 text-primary text-[10px] font-black uppercase tracking-[0.3em] mb-8">
            Creative AI Tool
          </div>
          <h2 className="font-headline text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter mb-6 leading-tight text-white">
            AI Ad <span className="text-primary italic">Generator</span>
          </h2>
          <p className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto font-medium opacity-70">
            Use our AI tool to get catchy ad headlines for your brand instantly. Just fill in your details below.
          </p>
        </div>

        <div className="glass-card rounded-[3.5rem] overflow-hidden grid grid-cols-1 lg:grid-cols-2 relative">
          {/* Form Side */}
          <div className="p-8 md:p-16 bg-white/[0.01] border-r border-white/5">
            <form onSubmit={handleSubmit} className="space-y-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <Label className="text-[10px] font-black uppercase tracking-[0.3em] opacity-30 flex items-center gap-2"><Cpu className="w-3 h-3" /> Brand Name</Label>
                  <Input 
                    placeholder="e.g. Zenith Suites" 
                    value={formData.businessName}
                    onChange={(e) => setFormData({...formData, businessName: e.target.value})}
                    required
                    className="glass border-white/5 h-16 rounded-2xl text-lg px-6"
                  />
                </div>
                <div className="space-y-4">
                  <Label className="text-[10px] font-black uppercase tracking-[0.3em] opacity-30 flex items-center gap-2"><Layers className="w-3 h-3" /> Business Sector</Label>
                  <Select value={formData.industry} onValueChange={(v) => setFormData({...formData, industry: v})}>
                    <SelectTrigger className="glass border-white/5 h-16 rounded-2xl text-lg px-6">
                      <SelectValue placeholder="Select Sector" />
                    </SelectTrigger>
                    <SelectContent className="glass border-white/10">
                      <SelectItem value="Restaurant">Fine Dining</SelectItem>
                      <SelectItem value="Jewellery">High Jewelry</SelectItem>
                      <SelectItem value="Hotel">Luxury Hospitality</SelectItem>
                      <SelectItem value="Real Estate">Real Estate</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-4">
                <Label className="text-[10px] font-black uppercase tracking-[0.3em] opacity-30">Main Service</Label>
                <Input 
                  placeholder="e.g. Best Food in Town" 
                  value={formData.productService}
                  onChange={(e) => setFormData({...formData, productService: e.target.value})}
                  required
                  className="glass border-white/5 h-16 rounded-2xl text-lg px-6"
                />
              </div>

              <Button type="submit" className="w-full h-20 rounded-[2rem] text-xl font-black bg-primary text-black hover:glow-primary transition-all duration-700 disabled:opacity-50 relative overflow-hidden" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="mr-3 h-6 w-6 animate-spin" />
                    Working...
                    <div className="absolute inset-0 bg-white/5 animate-scanning" />
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-3 h-6 w-6" /> 
                    Generate Headlines
                  </>
                )}
              </Button>
            </form>
          </div>

          {/* Results Side */}
          <div className="p-8 md:p-16 bg-gradient-to-br from-primary/[0.03] to-transparent flex flex-col justify-center relative min-h-[500px]">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-primary/5 rounded-full blur-[120px] animate-pulse-soft" />
            
            {headlines.length > 0 ? (
              <div className="space-y-6 relative z-10">
                <div className="flex items-center gap-4 mb-10 animate-in fade-in slide-in-from-left-6 duration-700">
                  <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center text-primary shadow-lg shadow-primary/5">
                    <Zap className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-2xl font-black tracking-tight">Your Headlines</h4>
                    <p className="text-primary/50 text-[9px] font-black uppercase tracking-[0.2em]">Ready to use</p>
                  </div>
                </div>
                {headlines.map((headline, idx) => (
                  <div 
                    key={idx} 
                    className="group p-6 glass rounded-2xl border border-white/5 hover:border-primary/40 transition-all flex items-center justify-between gap-6 hover:bg-white/[0.04] animate-in fade-in slide-in-from-right-8 duration-700"
                  >
                    <p className="font-bold text-lg md:text-xl italic leading-tight text-foreground/90 tracking-tight group-hover:text-primary transition-colors">"{headline}"</p>
                    <Button size="icon" variant="ghost" className="shrink-0 hover:text-primary h-12 w-12 glass rounded-xl group-hover:scale-105 transition-transform" onClick={() => copyToClipboard(headline)}>
                      <Copy className="w-5 h-5" />
                    </Button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center opacity-25 relative z-10 group cursor-default">
                <div className="w-28 h-28 bg-white/[0.02] border border-white/5 rounded-[2.5rem] flex items-center justify-center mx-auto mb-10 transition-all duration-1000 group-hover:rotate-12">
                  <Wand2 className="w-12 h-12 text-primary" />
                </div>
                <p className="text-3xl font-black tracking-tighter mb-4">Awaiting Input</p>
                <p className="text-base font-medium max-w-sm mx-auto opacity-70">Fill in the form to get your custom ad headlines.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
