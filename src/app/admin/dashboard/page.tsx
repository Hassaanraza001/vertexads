"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useAuth, useUser, useFirestore, useDoc, useCollection, useMemoFirebase } from "@/firebase";
import { signOut } from "firebase/auth";
import { collection, doc, serverTimestamp } from "firebase/firestore";
import { 
  setDocumentNonBlocking, 
  deleteDocumentNonBlocking, 
  addDocumentNonBlocking, 
  updateDocumentNonBlocking 
} from "@/firebase/non-blocking-updates";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { 
  LogOut, 
  Briefcase, 
  Sparkles, 
  IndianRupee, 
  MessageSquare, 
  Trash2, 
  Edit3, 
  Loader2,
  ShieldAlert,
  Fingerprint,
  Upload,
  Settings as SettingsIcon,
  Layout as LayoutIcon,
  Image as ImageIcon,
  Video as VideoIcon,
  Plus
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Image from "next/image";
import { cn } from "@/lib/utils";
import Cropper from 'react-easy-crop';

export default function AdminDashboard() {
  const auth = useAuth();
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();

  const adminDocRef = useMemoFirebase(() => (user ? doc(firestore, "roles_admin", user.uid) : null), [user, firestore]);
  const { data: adminRole, isLoading: isAdminChecking } = useDoc(adminDocRef);

  const isSpecialAdmin = user?.email === 'hassaan7818@vertexads.com' || user?.email === 'vertexads.in@gmail.com';
  const isAuthorized = !!adminRole || isSpecialAdmin;

  const portfolioQuery = useMemoFirebase(() => isAuthorized ? collection(firestore, "portfolioItems") : null, [firestore, isAuthorized]);
  const servicesQuery = useMemoFirebase(() => isAuthorized ? collection(firestore, "services") : null, [firestore, isAuthorized]);
  const pricingQuery = useMemoFirebase(() => isAuthorized ? collection(firestore, "pricingPlans") : null, [firestore, isAuthorized]);
  const inquiriesQuery = useMemoFirebase(() => isAuthorized ? collection(firestore, "inquiries") : null, [firestore, isAuthorized]);

  const { data: portfolioItems } = useCollection(portfolioQuery);
  const { data: servicesList } = useCollection(servicesQuery);
  const { data: pricingPlansList } = useCollection(pricingQuery);
  const { data: inquiriesList } = useCollection(inquiriesQuery);

  const [activeTab, setActiveTab] = useState("hero");

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push("/admin/login");
    }
  }, [user, isUserLoading, router]);

  const handleLogout = async () => {
    await signOut(auth);
    router.push("/admin/login");
  };

  if (isUserLoading || (user && isAdminChecking && !isSpecialAdmin)) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center gap-6">
        <Loader2 className="w-16 h-16 text-primary animate-spin" />
        <p className="text-primary font-black uppercase text-[10px] tracking-widest">Checking access...</p>
      </div>
    );
  }

  if (user && !isAuthorized) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center p-6 text-center">
        <ShieldAlert className="w-24 h-24 text-destructive mb-8 animate-bounce" />
        <h1 className="text-5xl font-black text-white mb-6 tracking-tighter">Unauthorized</h1>
        <p className="text-white/40 mb-10 max-w-md">You do not have permission to access this area.</p>
        <Button onClick={handleLogout} variant="outline" className="glass h-14 px-10 rounded-2xl">Go Back</Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white selection:bg-primary/30 relative">
      <div className="relative z-10 p-6 md:p-16 max-w-7xl mx-auto">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12 mb-20">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-3 px-4 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-[0.3em]">
              <Fingerprint className="w-4 h-4" /> Admin Panel
            </div>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-white leading-none">
              Admin <span className="text-primary italic">Panel</span>
            </h1>
          </div>
          <div className="flex flex-col md:items-end gap-6">
            <div className="glass p-5 rounded-3xl border-white/5 bg-white/[0.02] flex items-center gap-4">
               <div>
                 <p className="text-xs font-bold text-white/90">{user?.email}</p>
                 <p className="text-[10px] text-primary font-black uppercase tracking-widest">Admin Session Active</p>
               </div>
               <Button variant="ghost" size="icon" className="hover:text-destructive hover:bg-destructive/10 rounded-xl" onClick={handleLogout}>
                 <LogOut className="w-5 h-5" />
               </Button>
            </div>
          </div>
        </header>

        <main>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-16">
            <TabsList className="glass border-white/5 bg-white/[0.01] h-20 p-2 rounded-[2rem] gap-2 overflow-x-auto flex w-full max-w-fit md:mx-auto">
              {[
                { val: "hero", icon: LayoutIcon, label: "Hero" },
                { val: "portfolio", icon: Briefcase, label: "Work" },
                { val: "services", icon: Sparkles, label: "Services" },
                { val: "pricing", icon: IndianRupee, label: "Pricing" },
                { val: "inquiries", icon: MessageSquare, label: "Leads" },
                { val: "branding", icon: SettingsIcon, label: "Branding" }
              ].map((tab) => (
                <TabsTrigger 
                  key={tab.val} 
                  value={tab.val} 
                  className="data-[state=active]:bg-primary data-[state=active]:text-black h-16 rounded-[1.5rem] px-8 font-black uppercase text-[10px] tracking-[0.2em] transition-all"
                >
                  <tab.icon className="w-4 h-4 mr-3" /> {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>

            <div className="min-h-[600px]">
              <TabsContent value="portfolio" className="space-y-12">
                <PortfolioManager items={portfolioItems || []} firestore={firestore} />
              </TabsContent>
              <TabsContent value="services">
                <ServicesManager items={servicesList || []} firestore={firestore} />
              </TabsContent>
              <TabsContent value="pricing">
                <PricingManager items={pricingPlansList || []} firestore={firestore} />
              </TabsContent>
              <TabsContent value="inquiries">
                <InquiryManager items={inquiriesList || []} firestore={firestore} />
              </TabsContent>
              <TabsContent value="branding">
                <BrandingManager firestore={firestore} />
              </TabsContent>
              <TabsContent value="hero">
                <HeroFeatureManager firestore={firestore} />
              </TabsContent>
            </div>
          </Tabs>
        </main>
      </div>
    </div>
  );
}

// Helper functions for image processing
async function compressImage(base64Str: string, maxWidth = 1200, quality = 0.5): Promise<string> {
  return new Promise((resolve) => {
    const img = new window.Image();
    img.src = base64Str;
    img.onload = () => {
      const canvas = document.createElement('canvas');
      let width = img.width;
      let height = img.height;
      if (width > maxWidth) {
        height = Math.round((height * maxWidth) / width);
        width = maxWidth;
      }
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      ctx?.drawImage(img, 0, 0, width, height);
      resolve(canvas.toDataURL('image/jpeg', quality));
    };
  });
}

async function getCroppedImg(imageSrc: string, pixelCrop: any): Promise<string> {
  const image = await new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new window.Image();
    img.addEventListener('load', () => resolve(img));
    img.addEventListener('error', (error) => reject(error));
    img.src = imageSrc;
  });
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';
  canvas.width = pixelCrop.width;
  canvas.height = pixelCrop.height;
  ctx.drawImage(image, pixelCrop.x, pixelCrop.y, pixelCrop.width, pixelCrop.height, 0, 0, pixelCrop.width, pixelCrop.height);
  return canvas.toDataURL('image/png');
}

function HeroFeatureManager({ firestore }: { firestore: any }) {
  const heroDocRef = useMemoFirebase(() => doc(firestore, "settings", "heroFeature"), [firestore]);
  const { data: heroData } = useDoc(heroDocRef);
  const [formData, setFormData] = useState({ title: "", subheading: "", label: "", imageUrl: "" });
  const [isSyncing, setIsSyncing] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (heroData) {
      setFormData({
        title: heroData.title || "Grow your business with Vertex Ads",
        subheading: heroData.subheading || "Modern marketing and creative designs that help you scale.",
        label: heroData.label || "Our Best Work",
        imageUrl: heroData.imageUrl || ""
      });
    }
  }, [heroData]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploading(true);
    const reader = new FileReader();
    reader.onloadend = async () => {
      const compressed = await compressImage(reader.result as string);
      setFormData({ ...formData, imageUrl: compressed });
      setIsUploading(false);
      toast({ title: "Image Ready" });
    };
    reader.readAsDataURL(file);
  };

  const handleSave = async () => {
    setIsSyncing(true);
    const docRef = doc(firestore, "settings", "heroFeature");
    setDocumentNonBlocking(docRef, { ...formData, updatedAt: serverTimestamp() }, { merge: true });
    setTimeout(() => {
      setIsSyncing(false);
      toast({ title: "Hero Updated" });
    }, 1000);
  };

  return (
    <Card className="glass border-primary/20 bg-primary/[0.02] p-8 md:p-12 rounded-[3rem]">
      <div className="flex flex-col gap-10">
        <h3 className="text-4xl font-black text-white">Hero Section</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div onClick={() => fileInputRef.current?.click()} className="glass aspect-video rounded-[2rem] flex flex-col items-center justify-center cursor-pointer relative overflow-hidden group">
            {formData.imageUrl ? <Image src={formData.imageUrl} alt="Hero" fill className="object-cover group-hover:scale-105 transition-transform duration-[4000ms]" /> : <Upload />}
            <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileChange} />
          </div>
          <div className="space-y-6">
             <Input className="glass h-14 rounded-xl border-none" value={formData.label} onChange={(e) => setFormData({...formData, label: e.target.value})} placeholder="Section Label" />
             <Input className="glass h-14 rounded-xl border-none" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} placeholder="Headline" />
             <Textarea className="glass rounded-xl min-h-[150px] border-none" value={formData.subheading} onChange={(e) => setFormData({...formData, subheading: e.target.value})} placeholder="Subheading" />
          </div>
        </div>
        <Button onClick={handleSave} disabled={isSyncing} className="h-20 w-full rounded-[2rem] bg-primary text-black font-black text-xl hover:glow-primary">
          {isSyncing ? "Saving..." : "Save Changes"}
        </Button>
      </div>
    </Card>
  );
}

function BrandingManager({ firestore }: { firestore: any }) {
  const brandingDocRef = useMemoFirebase(() => doc(firestore, "settings", "branding"), [firestore]);
  const { data: branding } = useDoc(brandingDocRef);
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [tempImage, setTempImage] = useState<string | null>(null);
  const [isCropping, setIsCropping] = useState(false);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const onCropComplete = useCallback((_croppedArea: any, croppedAreaPixels: any) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setTempImage(reader.result as string);
      setIsCropping(true);
    };
    reader.readAsDataURL(file);
  };

  const handleApplyCrop = async () => {
    if (!tempImage || !croppedAreaPixels) return;
    const croppedImage = await getCroppedImg(tempImage, croppedAreaPixels);
    setLogoPreview(croppedImage);
    setIsCropping(false);
  };

  const saveBranding = () => {
    const docRef = doc(firestore, "settings", "branding");
    setDocumentNonBlocking(docRef, { logoUrl: logoPreview || branding?.logoUrl || "", updatedAt: serverTimestamp() }, { merge: true });
    toast({ title: "Branding Saved" });
  };

  return (
    <Card className="glass border-primary/20 bg-primary/[0.02] p-12 rounded-[3rem]">
      <div className="max-w-xl space-y-10">
        <h3 className="text-4xl font-black text-white">Site Logo</h3>
        <div onClick={() => fileInputRef.current?.click()} className="glass h-64 rounded-[2rem] flex items-center justify-center cursor-pointer relative overflow-hidden">
          {(logoPreview || branding?.logoUrl) ? <Image src={logoPreview || branding?.logoUrl} alt="Logo" fill className="object-contain p-8" /> : <Upload />}
          <input type="file" ref={fileInputRef} className="hidden" onChange={handleLogoUpload} />
        </div>
        <Button onClick={saveBranding} className="h-20 w-full rounded-2xl bg-primary text-black font-black text-xl">Save Logo</Button>
      </div>
      <Dialog open={isCropping} onOpenChange={setIsCropping}>
        <DialogContent className="glass border-primary/20 max-w-2xl h-[600px] flex flex-col">
          <DialogHeader><DialogTitle className="text-2xl font-black">Crop Logo</DialogTitle></DialogHeader>
          <div className="relative flex-grow bg-black/50 rounded-2xl overflow-hidden">
            {tempImage && <Cropper image={tempImage} crop={crop} zoom={zoom} onCropChange={setCrop} onCropComplete={onCropComplete} onZoomChange={setZoom} />}
          </div>
          <DialogFooter className="gap-4">
            <Button variant="ghost" onClick={() => setIsCropping(false)}>Cancel</Button>
            <Button onClick={handleApplyCrop} className="bg-primary text-black font-black flex-grow">Apply</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  );
}

function PortfolioManager({ items, firestore }: { items: any[], firestore: any }) {
  const [isAdding, setIsAdding] = useState(false);
  const [itemType, setItemType] = useState<'image' | 'video'>('image');
  const [newItem, setNewItem] = useState({ 
    title: "", 
    category: "", 
    imageUrl: "", 
    description: "", 
    youtubeUrl: "",
    type: 'image'
  });
  const [tempImage, setTempImage] = useState<string | null>(null);
  const [isCropping, setIsCropping] = useState(false);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const onCropComplete = useCallback((_croppedArea: any, croppedAreaPixels: any) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => { setTempImage(reader.result as string); setIsCropping(true); };
    reader.readAsDataURL(file);
  };

  const handleApplyCrop = async () => {
    if (!tempImage || !croppedAreaPixels) return;
    const croppedImage = await getCroppedImg(tempImage, croppedAreaPixels);
    const compressed = await compressImage(croppedImage);
    setNewItem({ ...newItem, imageUrl: compressed });
    setIsCropping(false);
  };

  const getYouTubeId = (url: string) => {
    return url.match(/(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/|v\/)|youtu\.be\/)([^& \n?]+)/)?.[1];
  };

  const handleAdd = () => {
    if (!newItem.title) return;
    
    let dataToSave = { ...newItem, type: itemType };
    
    if (itemType === 'video') {
      const ytId = getYouTubeId(newItem.youtubeUrl);
      if (!ytId) {
        toast({ variant: "destructive", title: "Invalid YouTube URL" });
        return;
      }
      // Use YouTube thumbnail if no image provided
      if (!newItem.imageUrl) {
        dataToSave.imageUrl = `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`;
      }
    } else if (!newItem.imageUrl) {
      toast({ variant: "destructive", title: "Image is required" });
      return;
    }

    const colRef = collection(firestore, "portfolioItems");
    addDocumentNonBlocking(colRef, { ...dataToSave, createdAt: serverTimestamp() });
    setIsAdding(false);
    setNewItem({ title: "", category: "", imageUrl: "", description: "", youtubeUrl: "", type: 'image' });
    toast({ title: "Item Added Successfully" });
  };

  const handleDelete = (id: string) => {
    deleteDocumentNonBlocking(doc(firestore, "portfolioItems", id));
    toast({ title: "Deleted" });
  };

  return (
    <div className="space-y-12">
      <div className="flex justify-between items-end">
        <div className="flex items-center gap-4">
          <ImageIcon className="w-8 h-8 text-primary" />
          <h3 className="text-4xl font-black text-white">Work Portfolio</h3>
        </div>
        <div className="flex gap-4">
          <Button onClick={() => { setItemType('image'); setIsAdding(true); }} className="h-16 px-10 rounded-2xl bg-primary text-black font-black uppercase text-[10px] tracking-widest">
            <Plus className="w-4 h-4 mr-2" /> New Image
          </Button>
          <Button onClick={() => { setItemType('video'); setIsAdding(true); }} className="h-16 px-10 rounded-2xl border-primary text-primary font-black uppercase text-[10px] tracking-widest" variant="outline">
            <VideoIcon className="w-4 h-4 mr-2" /> New Video
          </Button>
        </div>
      </div>

      {isAdding && (
        <Card className="glass border-primary/20 bg-primary/[0.02] p-12 rounded-[3rem] grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 text-primary text-[8px] font-black uppercase tracking-widest">
              {itemType === 'image' ? <ImageIcon className="w-3 h-3" /> : <VideoIcon className="w-3 h-3" />} Adding {itemType}
            </div>
            <Input className="glass h-16 border-none" placeholder="Project Title" value={newItem.title} onChange={(e) => setNewItem({...newItem, title: e.target.value})} />
            <Input className="glass h-16 border-none" placeholder="Category" value={newItem.category} onChange={(e) => setNewItem({...newItem, category: e.target.value})} />
            
            {itemType === 'video' ? (
              <Input className="glass h-16 border-none" placeholder="YouTube URL (e.g. https://youtube.com/watch?v=...)" value={newItem.youtubeUrl} onChange={(e) => setNewItem({...newItem, youtubeUrl: e.target.value})} />
            ) : (
              <div onClick={() => fileInputRef.current?.click()} className="glass h-40 rounded-xl border-dashed border-white/20 flex flex-col items-center justify-center cursor-pointer relative overflow-hidden">
                {newItem.imageUrl ? <Image src={newItem.imageUrl} alt="Preview" fill className="object-contain p-4" /> : <div className="flex flex-col items-center"><Upload /><span className="text-[10px] mt-2 font-bold uppercase tracking-widest">Upload Image</span></div>}
                <input type="file" ref={fileInputRef} className="hidden" onChange={handleFileChange} />
              </div>
            )}
          </div>
          <div className="space-y-6 flex flex-col">
            <Textarea className="glass flex-grow border-none p-6" placeholder="Project Description" value={newItem.description} onChange={(e) => setNewItem({...newItem, description: e.target.value})} />
            <div className="flex gap-4">
              <Button onClick={() => setIsAdding(false)} variant="ghost" className="h-20 flex-grow rounded-xl text-white/40">Cancel</Button>
              <Button onClick={handleAdd} className="h-20 flex-[2] bg-primary text-black font-black rounded-xl">Add to Portfolio</Button>
            </div>
          </div>
        </Card>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
        {items.map((item) => (
          <div key={item.id} className="group relative glass rounded-2xl overflow-hidden aspect-square border border-white/5">
            <Image src={item.imageUrl} alt={item.title} fill className="object-cover transition-transform group-hover:scale-110" />
            <div className="absolute top-2 left-2 z-20">
              {item.type === 'video' ? (
                <div className="p-2 bg-black/60 rounded-lg text-primary"><VideoIcon className="w-3 h-3" /></div>
              ) : (
                <div className="p-2 bg-black/60 rounded-lg text-white/40"><ImageIcon className="w-3 h-3" /></div>
              )}
            </div>
            <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-all p-4 flex flex-col justify-between backdrop-blur-sm">
              <Button size="icon" variant="destructive" className="self-end" onClick={() => handleDelete(item.id)}><Trash2 className="w-4 h-4" /></Button>
              <div><p className="text-primary text-[8px] font-black uppercase">{item.category}</p><h4 className="text-xs font-black truncate">{item.title}</h4></div>
            </div>
          </div>
        ))}
      </div>

      <Dialog open={isCropping} onOpenChange={setIsCropping}>
        <DialogContent className="glass border-primary/20 max-w-2xl h-[600px] flex flex-col">
          <DialogHeader><DialogTitle className="text-2xl font-black">Crop Image</DialogTitle></DialogHeader>
          <div className="relative flex-grow bg-black/50 overflow-hidden">
            {tempImage && <Cropper image={tempImage} crop={crop} zoom={zoom} onCropChange={setCrop} onCropComplete={onCropComplete} onZoomChange={setZoom} />}
          </div>
          <DialogFooter><Button onClick={handleApplyCrop} className="bg-primary text-black font-black w-full">Apply</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function ServicesManager({ items, firestore }: { items: any[], firestore: any }) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editData, setEditData] = useState<any>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [newService, setNewService] = useState({ name: "", description: "", iconUrl: "Sparkles", features: "" });
  const { toast } = useToast();

  const handleUpdate = () => {
    const docRef = doc(firestore, "services", editingId!);
    updateDocumentNonBlocking(docRef, { ...editData, features: typeof editData.features === 'string' ? editData.features.split(',').map((f: any) => f.trim()) : editData.features });
    setEditingId(null);
    toast({ title: "Updated" });
  };

  const handleAdd = () => {
    addDocumentNonBlocking(collection(firestore, "services"), { ...newService, features: newService.features.split(',').map(f => f.trim()), createdAt: serverTimestamp() });
    setIsAdding(false);
    toast({ title: "Added" });
  };

  return (
    <div className="space-y-12">
      <div className="flex justify-between items-end">
        <h3 className="text-4xl font-black text-white">Services</h3>
        <Button onClick={() => setIsAdding(!isAdding)} className="h-16 px-10 rounded-2xl bg-primary text-black font-black uppercase text-[10px] tracking-widest">{isAdding ? "Cancel" : "New Service"}</Button>
      </div>
      {isAdding && (
        <Card className="glass p-10 rounded-[2rem] space-y-6">
          <Input className="glass h-16 border-none" placeholder="Name" value={newService.name} onChange={(e) => setNewService({...newService, name: e.target.value})} />
          <Textarea className="glass border-none p-6 min-h-[100px]" placeholder="Description" value={newService.description} onChange={(e) => setNewService({...newService, description: e.target.value})} />
          <Input className="glass h-16 border-none" placeholder="Features (comma separated)" value={newService.features} onChange={(e) => setNewService({...newService, features: e.target.value})} />
          <Button onClick={handleAdd} className="w-full h-20 bg-primary text-black font-black rounded-xl">Add Service</Button>
        </Card>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {items.map((service) => (
          <Card key={service.id} className="glass-card p-10 rounded-[3rem]">
            {editingId === service.id ? (
              <div className="space-y-6">
                <Input className="glass h-14 border-none" value={editData.name} onChange={(e) => setEditData({...editData, name: e.target.value})} />
                <Textarea className="glass border-none p-4" value={editData.description} onChange={(e) => setEditData({...editData, description: e.target.value})} />
                <Button onClick={handleUpdate} className="w-full bg-primary text-black h-14 rounded-xl">Save</Button>
              </div>
            ) : (
              <div>
                <div className="flex justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary"><Sparkles /></div>
                  <div className="flex gap-2">
                    <Button size="icon" variant="ghost" onClick={() => { setEditingId(service.id); setEditData(service); }}><Edit3 /></Button>
                    <Button size="icon" variant="ghost" onClick={() => deleteDocumentNonBlocking(doc(firestore, "services", service.id))}><Trash2 /></Button>
                  </div>
                </div>
                <h4 className="text-2xl font-black mb-4">{service.name}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}

function PricingManager({ items, firestore }: { items: any[], firestore: any }) {
  const [isAdding, setIsAdding] = useState(false);
  const [newPlan, setNewPlan] = useState({ name: "", price: 0, description: "", features: "", isHighlighted: false });
  const { toast } = useToast();

  const handleAdd = () => {
    addDocumentNonBlocking(collection(firestore, "pricingPlans"), { ...newPlan, price: Number(newPlan.price), features: newPlan.features.split(',').map(f => f.trim()), createdAt: serverTimestamp() });
    setIsAdding(false);
    toast({ title: "Plan Added" });
  };

  return (
    <div className="space-y-12">
      <div className="flex justify-between items-end"><h3 className="text-4xl font-black text-white">Pricing Plans</h3><Button onClick={() => setIsAdding(!isAdding)} className="h-16 px-10 rounded-2xl bg-primary text-black">New Plan</Button></div>
      {isAdding && (
        <Card className="glass p-10 rounded-[2rem] space-y-6">
          <Input className="glass h-16 border-none" placeholder="Name" value={newPlan.name} onChange={(e) => setNewPlan({...newPlan, name: e.target.value})} />
          <Input type="number" className="glass h-16 border-none" placeholder="Price" value={newPlan.price} onChange={(e) => setNewPlan({...newPlan, price: Number(e.target.value)})} />
          <Input className="glass h-16 border-none" placeholder="Features (comma separated)" value={newPlan.features} onChange={(e) => setNewPlan({...newPlan, features: e.target.value})} />
          <Button onClick={handleAdd} className="w-full h-20 bg-primary text-black font-black">Add Plan</Button>
        </Card>
      )}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {items.map((plan) => (
          <Card key={plan.id} className={cn("glass-card p-10 rounded-[3rem]", plan.isHighlighted && "border-primary")}>
            <div className="flex justify-between mb-6">
              <h4 className="text-2xl font-black">{plan.name}</h4>
              <Button size="icon" variant="ghost" onClick={() => deleteDocumentNonBlocking(doc(firestore, "pricingPlans", plan.id))}><Trash2 className="w-4 h-4" /></Button>
            </div>
            <div className="text-4xl font-black mb-6">₹{plan.price.toLocaleString()}</div>
            <Button variant="ghost" className={cn("h-8 rounded-full text-[9px] font-black uppercase tracking-widest px-4 border", plan.isHighlighted ? "bg-primary/20 border-primary text-primary" : "border-white/10")} onClick={() => updateDocumentNonBlocking(doc(firestore, "pricingPlans", plan.id), { isHighlighted: !plan.isHighlighted })}>{plan.isHighlighted ? "Highlighted" : "Set Highlighted"}</Button>
          </Card>
        ))}
      </div>
    </div>
  );
}

function InquiryManager({ items, firestore }: { items: any[], firestore: any }) {
  return (
    <div className="space-y-8">
      {items.length === 0 && <div className="py-20 text-center glass rounded-3xl opacity-20">No active leads.</div>}
      {items.sort((a,b) => (b.submittedAt?.seconds || 0) - (a.submittedAt?.seconds || 0)).map((inquiry) => (
        <Card key={inquiry.id} className={cn("glass-card p-10 rounded-[2rem]", inquiry.isHandled && "opacity-30")}>
          <div className="flex justify-between items-center">
            <div className="space-y-2">
              <h4 className="text-2xl font-black">{inquiry.name}</h4>
              <p className="text-primary font-bold">{inquiry.email} | {inquiry.phone}</p>
              <p className="text-white/70 italic">"{inquiry.message}"</p>
            </div>
            <div className="flex gap-4">
              {!inquiry.isHandled && <Button onClick={() => updateDocumentNonBlocking(doc(firestore, "inquiries", inquiry.id), { isHandled: true })} className="bg-primary text-black">Solved</Button>}
              <Button size="icon" variant="ghost" onClick={() => deleteDocumentNonBlocking(doc(firestore, "inquiries", inquiry.id))}><Trash2 /></Button>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
