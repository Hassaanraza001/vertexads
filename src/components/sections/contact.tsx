
"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, MessageCircle, MapPin, Mail, Send, Loader2, CheckCircle2, X } from "lucide-react";
import { useFirestore } from "@/firebase";
import { doc, serverTimestamp } from "firebase/firestore";
import { setDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { useToast } from "@/hooks/use-toast";
import confetti from "canvas-confetti";
import { Dialog, DialogContent, DialogTitle, DialogDescription, DialogHeader } from "@/components/ui/dialog";
import { sendInquiryEmail } from "@/app/actions/send-inquiry-email";

export function Contact() {
  const firestore = useFirestore();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });

  const triggerBlast = () => {
    const duration = 3000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 1000 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const id = crypto.randomUUID();
    const inquiryRef = doc(firestore, "inquiries", id);
    
    const inquiryData = {
      ...formData,
      submittedAt: serverTimestamp(),
      isHandled: false,
      id: id
    };

    setDocumentNonBlocking(inquiryRef, inquiryData, { merge: false });

    try {
      await sendInquiryEmail(formData);
    } catch (err) {
      console.error("Email notification failed to send:", err);
    }

    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true);
      triggerBlast();
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
      
      toast({
        title: "Message Sent",
        description: "We have received your inquiry and will contact you soon.",
      });
    }, 800);
  };

  return (
    <section id="contact" className="py-24 relative">
      <div className="container px-6 mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className="max-w-xl text-left">
            <h2 className="text-primary font-bold tracking-widest uppercase text-sm mb-4">Contact Us</h2>
            <h3 className="font-headline text-4xl md:text-5xl font-bold mb-8 text-white">Let's Grow Your Business Together</h3>
            <p className="text-muted-foreground text-lg mb-10 leading-relaxed">
              Ready to take your brand to the next level? Whether you need a new website, premium reels, or a complete marketing plan, we are here to help. Contact us today for a custom growth strategy built just for your business. Our team is ready to discuss your goals and help you scale faster.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl glass flex items-center justify-center text-primary shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Call Us Directly</p>
                  <a href="tel:+917579015807" className="text-xl font-bold hover:text-primary transition-colors text-white">+91 7579015807</a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl glass flex items-center justify-center text-primary shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Email Support</p>
                  <a href="mailto:vertexads.in@gmail.com" className="text-xl font-bold hover:text-primary transition-colors text-white">vertexads.in@gmail.com</a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl glass flex items-center justify-center text-primary shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Main Office Location</p>
                  <p className="text-xl font-bold text-white">Khatima, Uttarakhand</p>
                </div>
              </div>
            </div>

            <div className="mt-12 flex gap-4">
              <Button size="lg" className="rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white px-8 h-14 font-bold" asChild>
                <a href="https://wa.me/917579015807" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 w-6 h-6 fill-current" /> WhatsApp Us
                </a>
              </Button>
            </div>
          </div>

          <div className="glass-card p-8 md:p-12 rounded-[2rem]">
            <h4 className="text-2xl font-bold mb-8 text-white">Send an Inquiry</h4>
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/80 ml-2">Full Name</label>
                  <Input 
                    required 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="John Doe" 
                    className="glass border-white/10 h-14 rounded-xl" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/80 ml-2">Email Address</label>
                  <Input 
                    required 
                    type="email" 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    placeholder="john@example.com" 
                    className="glass border-white/10 h-14 rounded-xl" 
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/80 ml-2">Contact Number</label>
                  <Input 
                    required 
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    placeholder="+91 00000 00000" 
                    className="glass border-white/10 h-14 rounded-xl" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/80 ml-2">Subject</label>
                  <Input 
                    required 
                    value={formData.subject}
                    onChange={(e) => setFormData({...formData, subject: e.target.value})}
                    placeholder="New Project Inquiry" 
                    className="glass border-white/10 h-14 rounded-xl" 
                  />
                </div>
              </div>
              <div className="space-y-2 text-left">
                <label className="text-sm font-medium text-white/80 ml-2">Message</label>
                <Textarea 
                  required 
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  placeholder="Tell us about your project or what help you need from us..." 
                  className="glass border-white/10 min-h-[150px] rounded-xl p-4" 
                />
              </div>
              <Button className="w-full h-16 rounded-2xl font-black text-lg bg-primary hover:glow-primary text-black transition-all" disabled={isSubmitting}>
                {isSubmitting ? (
                  <Loader2 className="w-6 h-6 animate-spin" />
                ) : (
                  <>
                    <Send className="mr-2 w-5 h-5" /> Send Inquiry
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>

      <Dialog open={showSuccess} onOpenChange={setShowSuccess}>
        <DialogContent className="glass border-primary/20 max-w-md p-0 overflow-hidden rounded-[3rem]">
          <DialogHeader className="p-0">
             <DialogTitle className="text-2xl font-black text-center pt-8">Success!</DialogTitle>
             <DialogDescription className="text-center px-8 pb-4">We have received your inquiry and will contact you soon.</DialogDescription>
          </DialogHeader>
          <div className="relative p-12 text-center pt-0">
            <div className="absolute top-4 right-4 cursor-pointer text-white/40 hover:text-white" onClick={() => setShowSuccess(false)}>
              <X className="w-6 h-6" />
            </div>
            <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-8 animate-reveal">
              <CheckCircle2 className="w-12 h-12 text-primary" />
            </div>
            <h4 className="text-3xl font-black text-white mb-4 tracking-tighter">Message Sent!</h4>
            <p className="text-muted-foreground mb-10 leading-relaxed font-medium">
              Thank you for reaching out to Vertex Ads. Our team will review your details and get back to you within 24 hours to discuss how we can help your brand grow.
            </p>
            <Button onClick={() => setShowSuccess(false)} className="w-full h-16 rounded-2xl bg-primary text-black font-black text-lg">
              Back to Website
            </Button>
            <div className="mt-6">
               <p className="text-[10px] text-white/20 uppercase tracking-[0.3em] font-black">Vertex Ads Agency Notification</p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
