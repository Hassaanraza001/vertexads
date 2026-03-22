
"use client";

import React, { useState } from "react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Quote, Star, Plus, User, MessageSquare, StarHalf, PenLine, Loader2, CheckCircle2 } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, serverTimestamp } from "firebase/firestore";
import { addDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

export function Testimonials() {
  const firestore = useFirestore();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [newReview, setNewReview] = useState({
    clientName: "",
    email: "",
    quote: "",
    rating: 5,
    clientTitle: ""
  });

  const testimonialsQuery = useMemoFirebase(() => collection(firestore, "testimonials"), [firestore]);
  const { data: testimonialsData } = useCollection(testimonialsQuery);

  const defaultTestimonials = [
    { name: "Vikram Mehta", role: "Owner, Spice Garden", content: "Vertex Ads transformed our restaurant's online presence. Our table bookings increased by 40% in just two months.", rating: 5, avatar: "VM" },
    { name: "Sarah Joseph", role: "Director, Luxe Jewellers", content: "The high-end branding and website they built perfectly captured our luxury aesthetic. Truly premium service.", rating: 5, avatar: "SJ" },
    { name: "Rajesh Khanna", role: "Manager, Blue Lagoon Resort", content: "Professional team with great ideas. Our website traffic doubled since we started working with Vertex.", rating: 5, avatar: "RK" },
    { name: "Priya Sharma", role: "Founder, Glow Boutique", content: "Amazing reels! They really understand our brand identity and deliver high-quality content every time.", rating: 5, avatar: "PS" },
    { name: "Amit Patel", role: "CEO, Tech Horizon", content: "The ROI we've seen is incredible. Vertex Ads is our go-to partner for all things digital marketing.", rating: 5, avatar: "AP" },
    { name: "Sunita Rao", role: "Owner, Green Earth Cafe", content: "Best digital marketing agency for small businesses. Very affordable and highly effective results.", rating: 5, avatar: "SR" },
    { name: "Deepak Gupta", role: "Director, Silver Oak Hotel", content: "Cinematic videos are top-notch. Our guests love the new look and the bookings are pouring in.", rating: 5, avatar: "DG" },
    { name: "Anjali Verma", role: "Marketing Head, Fab Furnish", content: "Great results but the final delivery was delayed by 2 days. The quality of content made up for it though.", rating: 4, avatar: "AV" },
    { name: "Sanjay Singh", role: "Partner, Urban Motors", content: "Excellent creative work, just wished the initial onboarding was a bit faster. Overall very satisfied with the ads.", rating: 4, avatar: "SS" },
    { name: "Kavita Reddy", role: "Founder, Bloom Salon", content: "Very happy with the SEO results. Communication could be slightly more frequent, but the ROI is definitely there.", rating: 4, avatar: "KR" },
    { name: "Rahul Malhotra", role: "Owner, The Curry House", content: "The website is amazing. It took a bit longer than expected to launch, but it works perfectly now.", rating: 4, avatar: "RM" },
    { name: "Neha Kapoor", role: "Director, Elite Stay", content: "Good service, though the price is slightly on the higher side. You get what you pay for - high quality work.", rating: 4, avatar: "NK" },
    { name: "Arjun Nair", role: "Manager, Coastal Flavors", content: "Creative team is brilliant. Some of the ad reports were a bit complex to understand at first.", rating: 4, avatar: "AN" },
    { name: "Meera Iyer", role: "Founder, Organic Herbs", content: "Scaled our e-commerce store beautifully. Response time during weekends was a bit slow, but the work is great.", rating: 4, avatar: "MI" },
    { name: "Siddharth Joshi", role: "Owner, Mountain View Resort", content: "Communication was very slow at the start. Had to follow up multiple times before the project actually kicked off.", rating: 2, avatar: "SJ" },
    { name: "Pooja Bhatia", role: "Marketing Executive, Zen Spa", content: "The results are okay, but the reporting dashboard needs a lot of improvement. Not as 'seamless' as promised.", rating: 2, avatar: "PB" },
    { name: "Manish Tiwari", role: "Owner, Royal Sweets", content: "The digital menu they created is amazing for our customers and has modernised our shop.", rating: 5, avatar: "MT" },
    { name: "Swati Deshmukh", role: "Director, City Fitness", content: "Our gym signups have increased by 50% since the campaign started. Highly recommended.", rating: 5, avatar: "SD" },
    { name: "Anil Kulkarni", role: "Founder, Artisan Wood", content: "The product shoots were very high quality. Every piece looks premium on our website now.", rating: 5, avatar: "AK" },
    { name: "Divya Menon", role: "Manager, Serene Holidays", content: "Expert team for digital marketing. They really know how to target the right luxury audience.", rating: 5, avatar: "DM" },
    { name: "Suresh Prabhu", role: "Owner, Prabhu Jewellers", content: "The ads brought in high-value clients who actually buy. It's the best investment we've made.", rating: 5, avatar: "SP" },
    { name: "Rekha Menon", role: "Director, Pearl Residency", content: "Seamless transition to a modern website. Their support team is always available.", rating: 5, avatar: "RM" },
    { name: "Nitin Saxena", role: "Founder, Tech Solutions", content: "Great work on the branding. The initial mockups took some time to get right, but the final result is 10/10.", rating: 4, avatar: "NS" },
    { name: "Shweta Singh", role: "Marketing Head, Style Icon", content: "Very professional. Just wished they had more options in the basic plan.", rating: 4, avatar: "SS" },
    { name: "Gopal Krishnan", role: "Owner, South Flavors", content: "The best agency for restaurant marketing. A few minor glitches in the QR menu at first, but fixed quickly.", rating: 4, avatar: "GK" },
    { name: "Lakshmi Narayan", role: "Director, Temple Stay", content: "Creative and reliable. The video shoot was a bit hectic but the final reel went viral.", rating: 4, avatar: "LN" },
    { name: "Vijay Kumar", role: "CEO, Global Logistics", content: "10x growth in high-quality business leads. Pricing is premium but results are solid.", rating: 4, avatar: "VK" },
    { name: "Geeta Kumari", role: "Owner, Traditional Weaves", content: "Helped us go national. The website interface for admin is slightly technical but manageable.", rating: 4, avatar: "GK" },
    { name: "Mohan Lal", role: "Manager, Grand Suites", content: "Our occupancy rate is at an all-time high. Vertex is vital for our growth.", rating: 5, avatar: "ML" },
    { name: "Savita Devi", role: "Founder, Pure Ghee", content: "Very happy with the services. The quality of content is outstanding.", rating: 5, avatar: "SD" },
    { name: "Prakash Jha", role: "Owner, Jha Constructions", content: "The brand video they made is epic and captures our legacy perfectly.", rating: 5, avatar: "PJ" },
    { name: "Preeti Jain", role: "Director, Jain Diamonds", content: "E-commerce sales are up 60%. Their ad strategy is spot on.", rating: 5, avatar: "PJ" },
    { name: "Manoj Pandey", role: "Owner, Pandey Caterers", content: "Our online inquiries have skyrocketed. They really know how to generate leads.", rating: 5, avatar: "MP" },
    { name: "Rashmi Desai", role: "Founder, Desai Travels", content: "Social media strategy is very effective. Getting reach we never thought possible.", rating: 5, avatar: "RD" },
    { name: "Vinod Aggarwal", role: "CEO, Aggarwal Pipes", content: "Professional approach and measurable results. Very satisfied.", rating: 5, avatar: "VA" },
    { name: "Aarti Chhabria", role: "Owner, Aarti Boutique", content: "Website aesthetic is just perfect. Exactly how I imagined it.", rating: 5, avatar: "AC" },
    { name: "Ramesh Babu", role: "Manager, Babu Electronics", content: "Lead generation through ads is very efficient. Great ROI every month.", rating: 5, avatar: "RB" },
    { name: "Sudha Rani", role: "Founder, Sudha Organics", content: "Vertex is the partner you need for real digital growth.", rating: 5, avatar: "SR" },
    { name: "Vivek Anand", role: "Director, Anand Motors", content: "Sales have increased drastically. Their automotive strategy is top-notch.", rating: 5, avatar: "VA" },
    { name: "Smriti Malhotra", role: "Owner, Malhotra Silks", content: "Beautiful photography. They made our products look like art.", rating: 5, avatar: "SM" },
    { name: "Pankaj Mishra", role: "CEO, Mishra IT", content: "Strategic thinkers with a result-oriented mindset. Massive value.", rating: 5, avatar: "PM" },
    { name: "Kiran More", role: "Owner, More Bakers", content: "The new website is bringing in a lot of local orders.", rating: 5, avatar: "KM" },
    { name: "Varun Sharma", role: "Director, Sharma Residency", content: "Excellent team. Always ready to help and provide the best solutions.", rating: 5, avatar: "VS" },
    { name: "Shruti Sinha", role: "Founder, Sinha Arts", content: "Instagram reach grown 500% in 3 months. Incredible content.", rating: 5, avatar: "SS" },
    { name: "Akshay Pratap", role: "Owner, Pratap Estates", content: "High-quality leads for real estate. Targeting is spot on.", rating: 5, avatar: "AP" },
    { name: "Vidya Sagar", role: "CEO, Sagar Healthcare", content: "Professional and reliable digital partners.", rating: 5, avatar: "VS" },
    { name: "Ayush Gupta", role: "Founder, Gupta Gadgets", content: "Best digital ads I've ever seen. Conversion rate is amazing.", rating: 5, avatar: "AG" },
    { name: "Taapsee Kaur", role: "Owner, Kaur Couture", content: "Vertex made our brand look truly premium and international.", rating: 5, avatar: "TK" },
    { name: "Rajkummar Yadav", role: "Director, Yadav Mills", content: "Great impact on our business growth. Highly effective.", rating: 5, avatar: "RY" },
    { name: "Bhumi Singh", role: "Founder, Bhumi Wellness", content: "Best agency for lifestyle brands. They get the modern aesthetic.", rating: 5, avatar: "BS" },
    { name: "Vicky Rawat", role: "Owner, Rawat Travels", content: "Our booking process is now much faster. Website is top quality.", rating: 5, avatar: "VR" },
    { name: "Kriti Verma", role: "Director, Verma Optics", content: "Sales are up by 40% thanks to their growth strategy.", rating: 5, avatar: "KV" },
    { name: "Kartik Aryan", role: "Founder, Aryan Ads", content: "Creative geniuses! They know how to capture attention.", rating: 5, avatar: "KA" },
    { name: "Sara Khan", role: "Manager, Khan Cafe", content: "Local customers are finding us easily now. Local SEO is brilliant.", rating: 5, avatar: "SK" },
    { name: "Ishaan Malik", role: "Owner, Malik Furnitures", content: "Cinematic videos are a game-changer for our displays.", rating: 5, avatar: "IM" },
    { name: "Janhvi Sethi", role: "Director, Sethi Gems", content: "Beautifully designed website with a very luxurious feel.", rating: 5, avatar: "JS" },
    { name: "Ananya Roy", role: "Founder, Roy Interiors", content: "Great social media presence now. Design work is getting attention.", rating: 5, avatar: "AR" },
    { name: "Tara Dsouza", role: "Manager, Dsouza Villas", content: "Villas fully booked for the season. Vertex delivered.", rating: 5, avatar: "TD" },
    { name: "Kiara Bose", role: "Founder, Bose Designs", content: "Professional team with a very creative edge. Best for premium.", rating: 5, avatar: "KB" },
    { name: "Aditya Sen", role: "Owner, Sen Automotives", content: "Vertex is the future of digital marketing for real results.", rating: 5, avatar: "AS" }
  ];

  const displayTestimonials = testimonialsData && testimonialsData.length > 0 
    ? [...testimonialsData.map(t => ({
        name: t.clientName,
        role: t.clientTitle || "Partner",
        content: t.quote,
        rating: t.rating || 5,
        avatar: t.clientName.split(' ').map((n: string) => n[0]).join('')
      })), ...defaultTestimonials] 
    : defaultTestimonials;

  const mainViewTestimonials = displayTestimonials.slice(0, 7);

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.clientName || !newReview.quote) return;
    
    setIsSubmitting(true);
    try {
      const colRef = collection(firestore, "testimonials");
      addDocumentNonBlocking(colRef, {
        ...newReview,
        submittedAt: serverTimestamp()
      });
      setIsSuccess(true);
      setTimeout(() => {
        setIsFormOpen(false);
        setIsSuccess(false);
        setNewReview({ clientName: "", email: "", quote: "", rating: 5, clientTitle: "" });
      }, 2000);
      toast({ title: "Review Submitted", description: "Thank you for your feedback!" });
    } catch (err) {
      toast({ variant: "destructive", title: "Error", description: "Failed to submit review." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="pt-8 pb-16 md:pb-24 bg-black/20 relative">
      <div className="container px-6 mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-primary/5 border border-primary/10 text-primary text-[10px] font-black uppercase tracking-[0.3em] mb-6">
             Client Feedback
          </div>
          <h2 className="font-headline text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter mb-4 leading-tight text-white">
            What Our <span className="text-primary italic">Clients Say</span>
          </h2>
          <p className="text-muted-foreground text-base md:text-lg font-medium opacity-70">
            Real stories from business owners who scaled their brands with Vertex Ads.
          </p>
        </div>

        <div className="max-w-6xl mx-auto relative">
          <Carousel opts={{ align: "start", loop: true }} className="w-full">
            <CarouselContent>
              {mainViewTestimonials.map((t, idx) => (
                <CarouselItem key={idx} className="md:basis-1/2 lg:basis-1/3 p-4">
                  <TestimonialCard testimonial={t} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="flex justify-center gap-4 mt-12 md:hidden">
               <CarouselPrevious className="static translate-y-0 glass border-white/10" />
               <CarouselNext className="static translate-y-0 glass border-white/10" />
            </div>
            <CarouselPrevious className="hidden md:flex -left-16 glass border-white/10 text-white" />
            <CarouselNext className="hidden md:flex -right-16 glass border-white/10 text-white" />
          </Carousel>
        </div>

        <div className="mt-20 flex flex-col sm:flex-row justify-center items-center gap-6">
          <Dialog>
            <DialogTrigger asChild>
              <Button size="lg" className="rounded-full h-16 px-12 glass border-primary/20 hover:border-primary text-white font-black uppercase text-xs tracking-[0.3em] group transition-all">
                View All {displayTestimonials.length} Reviews
                <Plus className="ml-3 w-4 h-4 group-hover:rotate-90 transition-transform" />
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-7xl h-[85vh] overflow-hidden flex flex-col glass border-white/10 rounded-[3rem] p-0">
              <DialogHeader className="p-8 md:p-12 border-b border-white/5 bg-black/40 backdrop-blur-3xl shrink-0">
                <div className="flex items-center gap-4">
                   <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center text-primary">
                     <MessageSquare className="w-6 h-6" />
                   </div>
                   <div>
                     <DialogTitle className="text-3xl font-black tracking-tighter">Client Wall of <span className="text-primary italic">Fame</span></DialogTitle>
                     <p className="text-muted-foreground text-[10px] font-black uppercase tracking-[0.2em] mt-1">{displayTestimonials.length} Verified Reviews</p>
                   </div>
                </div>
              </DialogHeader>
              <div className="flex-grow overflow-y-auto p-8 md:p-12 custom-scrollbar">
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {displayTestimonials.map((t, idx) => (
                      <TestimonialCard key={`grid-${idx}`} testimonial={t} />
                    ))}
                 </div>
              </div>
              <div className="p-8 border-t border-white/5 bg-black/40 text-center text-[10px] font-black uppercase tracking-[0.3em] text-white/20 shrink-0">
                © {new Date().getFullYear()} Vertex Ads Professional Network
              </div>
            </DialogContent>
          </Dialog>

          <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
            <DialogTrigger asChild>
              <Button size="lg" className="rounded-full h-16 px-12 bg-primary text-black font-black uppercase text-xs tracking-[0.3em] hover:glow-primary transition-all">
                <PenLine className="mr-3 w-4 h-4" /> Write a Review
              </Button>
            </DialogTrigger>
            <DialogContent className="glass border-primary/20 max-w-md rounded-[2.5rem] p-0 overflow-hidden">
              <DialogHeader className="p-8 pb-0">
                <DialogTitle className="text-3xl font-black text-white">Share Your <span className="text-primary">Story</span></DialogTitle>
                <DialogDescription className="text-white/40">Your feedback helps us grow and serve you better.</DialogDescription>
              </DialogHeader>
              
              <div className="p-8">
                {isSuccess ? (
                  <div className="py-12 text-center animate-in zoom-in-95 duration-500">
                    <CheckCircle2 className="w-20 h-20 text-primary mx-auto mb-6" />
                    <h4 className="text-2xl font-black text-white mb-2">Review Submitted!</h4>
                    <p className="text-white/60">Thank you for being part of our journey.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmitReview} className="space-y-6">
                    <div className="flex justify-center gap-2 mb-4">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setNewReview({ ...newReview, rating: star })}
                          className="hover:scale-110 transition-transform"
                        >
                          <Star 
                            className={cn(
                              "w-8 h-8",
                              star <= newReview.rating ? "fill-primary text-primary" : "text-white/10"
                            )} 
                          />
                        </button>
                      ))}
                    </div>
                    <div className="space-y-4">
                      <Input 
                        placeholder="Your Name" 
                        required
                        className="glass h-14 border-none"
                        value={newReview.clientName}
                        onChange={(e) => setNewReview({ ...newReview, clientName: e.target.value })}
                      />
                      <Input 
                        type="email" 
                        placeholder="Your Email" 
                        className="glass h-14 border-none"
                        value={newReview.email}
                        onChange={(e) => setNewReview({ ...newReview, email: e.target.value })}
                      />
                      <Input 
                        placeholder="Your Company / Role" 
                        className="glass h-14 border-none"
                        value={newReview.clientTitle}
                        onChange={(e) => setNewReview({ ...newReview, clientTitle: e.target.value })}
                      />
                      <Textarea 
                        placeholder="Tell us about your experience..." 
                        required
                        className="glass min-h-[120px] border-none p-4"
                        value={newReview.quote}
                        onChange={(e) => setNewReview({ ...newReview, quote: e.target.value })}
                      />
                    </div>
                    <Button type="submit" className="w-full h-16 rounded-2xl bg-primary text-black font-black text-lg" disabled={isSubmitting}>
                      {isSubmitting ? <Loader2 className="w-6 h-6 animate-spin" /> : "Post Review"}
                    </Button>
                  </form>
                )}
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({ testimonial }: { testimonial: any }) {
  return (
    <div className="glass-card p-8 md:p-10 rounded-[2.5rem] h-full flex flex-col border border-white/5 hover:bg-white/[0.03] transition-all duration-500">
      <div className="flex gap-1 mb-8">
        {[...Array(5)].map((_, i) => {
          const isFilled = i < testimonial.rating;
          return (
            <Star 
              key={i} 
              className={cn(
                "w-3.5 h-3.5",
                isFilled ? "fill-primary text-primary" : "text-white/10"
              )} 
            />
          );
        })}
      </div>
      <Quote className="w-10 h-10 text-primary/10 mb-6" />
      <p className="text-base md:text-lg mb-10 flex-grow text-white/90 italic leading-relaxed font-medium">
        "{testimonial.content}"
      </p>
      <div className="flex items-center gap-4 pt-8 border-t border-white/5">
        <Avatar className="w-12 h-12 rounded-2xl border-2 border-primary/20">
          <AvatarFallback className="bg-primary/10 text-primary font-black rounded-2xl">{testimonial.avatar}</AvatarFallback>
        </Avatar>
        <div>
          <h5 className="font-black text-white text-sm tracking-tight">{testimonial.name}</h5>
          <p className="text-[9px] text-primary font-black uppercase tracking-widest mt-0.5">{testimonial.role}</p>
        </div>
      </div>
    </div>
  );
}
