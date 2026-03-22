
"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useAuth, useUser } from "@/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Loader2, Lock, ArrowLeft, ShieldCheck } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function AdminLoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const auth = useAuth();
  const { user } = useUser();
  const router = useRouter();
  const { toast } = useToast();
  const logoImg = PlaceHolderImages.find(img => img.id === "logo");

  useEffect(() => {
    if (user) {
      router.push("/admin/dashboard");
    }
  }, [user, router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !password) {
      toast({
        variant: "destructive",
        title: "Fields Required",
        description: "Please enter both Credential ID and Access Key.",
      });
      return;
    }
    
    setLoading(true);

    // Ensure we use the domain if the user just typed the username
    const fullEmail = username.includes("@") ? username : `${username}@vertexads.com`;

    try {
      await signInWithEmailAndPassword(auth, fullEmail, password);
      toast({
        title: "Access Granted",
        description: "Welcome back, Executive.",
      });
      router.push("/admin/dashboard");
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Access Denied",
        description: "Invalid credentials or unauthorized terminal.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-primary/5 rounded-full blur-[200px] animate-pulse-soft" />
      
      <div className="w-full max-w-md relative z-10">
        <Link href="/" className="inline-flex items-center gap-2 text-primary/40 hover:text-primary mb-12 transition-all group font-black uppercase text-[10px] tracking-widest">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Exit Terminal
        </Link>
        
        <Card className="glass-card border-white/10 rounded-[3rem] overflow-hidden">
          <CardHeader className="text-center pt-12 pb-4">
            <div className="relative w-20 h-20 mx-auto mb-8 transition-transform hover:scale-110">
              <Image 
                src={logoImg?.imageUrl || "https://picsum.photos/seed/vertex-logo/200/200"} 
                alt="Vertex Ads Logo" 
                fill
                className="object-contain"
              />
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[8px] font-black uppercase tracking-[0.4em] mb-4">
              <ShieldCheck className="w-3 h-3" /> Secure Access
            </div>
            <CardTitle className="text-4xl font-black tracking-tighter text-white">Executive Login</CardTitle>
            <CardDescription className="text-white/30 text-[9px] font-bold uppercase tracking-[0.2em] mt-2">Vertex Ads Management Protocol v2.4</CardDescription>
          </CardHeader>
          <CardContent className="p-10 pt-6 space-y-8">
            <form onSubmit={handleLogin} className="space-y-8" autoComplete="off">
              <div className="space-y-3">
                <Label className="text-[9px] uppercase tracking-[0.4em] font-black opacity-30 ml-4">Credential ID</Label>
                <Input 
                  type="text" 
                  placeholder="name@vertexads.com" 
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  autoComplete="off"
                  name="vertex_credential_id"
                  className="glass h-16 rounded-2xl border-white/5 focus:border-primary/40 px-6 text-white text-lg transition-all"
                />
              </div>
              <div className="space-y-3">
                <Label className="text-[9px] uppercase tracking-[0.4em] font-black opacity-30 ml-4">Access Key</Label>
                <Input 
                  type="password" 
                  placeholder="••••••••" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="new-password"
                  name="vertex_access_key"
                  className="glass h-16 rounded-2xl border-white/5 focus:border-primary/40 px-6 text-white text-lg transition-all"
                />
              </div>
              <Button type="submit" className="w-full h-20 rounded-[2rem] bg-primary text-black font-black text-xl hover:glow-primary transition-all duration-700 shadow-2xl shadow-primary/10" disabled={loading}>
                {loading ? <Loader2 className="w-7 h-7 animate-spin" /> : <><Lock className="w-5 h-5 mr-3" /> Initialize Protocol</>}
              </Button>
            </form>

            <div className="pt-8 border-t border-white/5 text-center">
               <p className="text-[8px] text-white/10 uppercase tracking-[0.6em] font-black">Authorized Personnel Only</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
