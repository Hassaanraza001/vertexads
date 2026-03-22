"use client";

import React, { useState } from "react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ExternalLink, Play, Video as VideoIcon, ImageIcon } from "lucide-react";
import { useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection } from "firebase/firestore";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export function Portfolio() {
  const firestore = useFirestore();
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  
  const portfolioQuery = useMemoFirebase(() => collection(firestore, "portfolioItems"), [firestore]);
  const { data: portfolioItems } = useCollection(portfolioQuery);

  const getYouTubeId = (url: string) => {
    return url.match(/(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/|v\/)|youtu\.be\/)([^& \n?]+)/)?.[1];
  };

  const defaultItems = [
    {
      id: "def-port-1",
      title: "Le Bistro Elite",
      category: "Restaurant Site",
      imageUrl: PlaceHolderImages.find(img => img.id === "restaurant-1")?.imageUrl,
      type: 'image'
    },
    {
      id: "def-port-2",
      title: "Vivid Diamonds",
      category: "Online Shop",
      imageUrl: PlaceHolderImages.find(img => img.id === "jewellery-1")?.imageUrl,
      type: 'image'
    },
    {
      id: "def-port-3",
      title: "Azure Residences",
      category: "Hotel Brand",
      imageUrl: PlaceHolderImages.find(img => img.id === "hotel-luxury")?.imageUrl,
      type: 'image'
    }
  ];

  const items = portfolioItems && portfolioItems.length > 0 ? portfolioItems : defaultItems;
  const videoItems = items.filter(item => item.type === 'video');
  const imageItems = items.filter(item => item.type === 'image' || !item.type);

  return (
    <section id="portfolio" className="pt-16 pb-0 relative overflow-hidden bg-background">
      <div className="container px-6 mx-auto relative z-10">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/5 border border-accent/10 text-accent text-[10px] font-black uppercase tracking-[0.2em] mb-6">
            Portfolio Gallery
          </div>
          <h2 className="font-headline text-5xl md:text-7xl font-black tracking-tighter text-white mb-4">
            Our Latest <span className="text-primary italic">Work</span>
          </h2>
          <p className="text-muted-foreground text-base md:text-lg font-medium opacity-70 max-w-2xl text-center leading-relaxed">
            Explore our curated projects. We bring brands to life with cinematic visuals and premium digital experiences.
          </p>
        </div>

        {/* Video Subsection */}
        {videoItems.length > 0 && (
          <div className="mb-20">
            <div className="flex flex-col items-center text-center mb-10 animate-in fade-in slide-in-from-bottom-8 duration-1000">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[8px] font-black uppercase tracking-[0.3em] mb-4">
                Visual Excellence
              </div>
              <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-white">Our <span className="text-primary italic">Work</span></h3>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {videoItems.map((item) => {
                const ytId = getYouTubeId(item.youtubeUrl || "");
                return (
                  <div 
                    key={item.id} 
                    className="group relative rounded-[2.5rem] overflow-hidden glass aspect-video cursor-pointer border border-white/5 hover:border-primary/40 transition-all duration-500 hover:scale-[1.02]"
                    onClick={() => setActiveVideo(item.youtubeUrl)}
                  >
                    <Image 
                      src={item.imageUrl || `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-[4000ms] group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all flex items-center justify-center">
                       <div className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center text-black shadow-2xl scale-90 group-hover:scale-100 transition-all duration-500">
                         <Play className="w-6 h-6 fill-current ml-1" />
                       </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/90 via-black/40 to-transparent">
                      <span className="text-primary font-black uppercase tracking-[0.2em] text-[8px] mb-2 inline-block">{item.category}</span>
                      <h4 className="text-lg font-black tracking-tight text-white leading-tight">{item.title}</h4>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Image Portfolio Subsection */}
        <div className="mt-20 pb-16">
          <div className="flex flex-col items-center text-center mb-12 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <h2 className="font-headline text-5xl md:text-7xl font-black tracking-tighter text-white mb-4 uppercase text-center animate-reveal">
              Our Happy <span className="text-primary italic">Clients</span>
            </h2>
            <div className="w-24 h-1 bg-primary/30 rounded-full mt-2 mx-auto" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {imageItems.map((item, index) => (
              <div 
                key={item.id} 
                className="group relative rounded-3xl overflow-hidden glass aspect-square cursor-pointer border border-white/5 hover:border-primary/30 transition-all duration-500"
              >
                <div className="relative w-full h-full p-4">
                  <Image 
                    src={item.imageUrl || `https://picsum.photos/seed/port-${index}/400/400`}
                    alt={item.title}
                    fill
                    className="object-contain p-6 transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-6 backdrop-blur-sm">
                  <span className="text-primary font-black uppercase tracking-[0.2em] text-[8px] mb-2">{item.category}</span>
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-xs font-black tracking-tight text-white leading-tight truncate">{item.title}</h4>
                    <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-background">
                      <ExternalLink className="w-3 h-3" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Video Modal */}
      <Dialog open={!!activeVideo} onOpenChange={() => setActiveVideo(null)}>
        <DialogContent className="max-w-5xl p-0 bg-black border-none overflow-hidden aspect-video">
           <DialogHeader className="sr-only"><DialogTitle>Video Preview</DialogTitle></DialogHeader>
           {activeVideo && (
             <iframe 
               width="100%" 
               height="100%" 
               src={`https://www.youtube.com/embed/${getYouTubeId(activeVideo)}?autoplay=1`} 
               title="YouTube video player" 
               frameBorder="0" 
               allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
               allowFullScreen
               className="w-full h-full"
             />
           )}
        </DialogContent>
      </Dialog>
    </section>
  );
}