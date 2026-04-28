
"use client"

import { useState } from "react"
import Image from "next/image"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { DashboardSidebar } from "@/components/dashboard/Sidebar"
import { PredictionForm } from "@/components/dashboard/PredictionForm"
import { MetricsDashboard } from "@/components/dashboard/MetricsDashboard"
import { DatasetPreview } from "@/components/dashboard/DatasetPreview"
import { TransactionLog } from "@/components/dashboard/TransactionLog"
import { 
  ShieldCheck, 
  Activity, 
  Layers, 
  ShieldAlert,
  ArrowRight,
  Target,
  Search,
  Fingerprint,
  Cpu,
  ShieldQuestion
} from "lucide-react"
import { Separator } from "@/components/ui/separator"
import { Card, CardContent } from "@/components/ui/card"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export default function Home() {
  const [currentView, setCurrentView] = useState("overview")

  const heroImage = PlaceHolderImages.find(img => img.id === "hero-security")
  const aiImage = PlaceHolderImages.find(img => img.id === "ai-brain")

  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-background w-full">
        <DashboardSidebar currentView={currentView} onViewChange={setCurrentView} />
        <SidebarInset className="flex-1 overflow-auto">
          <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background/80 px-6 backdrop-blur-md">
            <SidebarTrigger />
            <Separator orientation="vertical" className="h-6" />
            <div className="flex-1">
              <h1 className="text-lg font-headline font-semibold text-primary capitalize">
                {currentView.replace('-', ' ')}
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden md:flex flex-col items-end">
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Global Status</span>
                <span className="text-xs text-emerald-500 flex items-center gap-1 font-bold">
                  <Activity className="h-3 w-3" />
                  Active Protection
                </span>
              </div>
            </div>
          </header>

          <main className="container mx-auto p-6 space-y-16 animate-in fade-in duration-700">
            {currentView === "overview" && (
              <>
                {/* Clean Hero Section */}
                <section className="relative h-[550px] w-full rounded-[2.5rem] overflow-hidden shadow-2xl">
                  <Image 
                    src={heroImage?.imageUrl || "https://picsum.photos/seed/secure/1200/500"} 
                    alt="Security Dashboard" 
                    fill 
                    className="object-cover brightness-[0.3]"
                    data-ai-hint="cyber security"
                  />
                  <div className="absolute inset-0 flex flex-col justify-center p-12 text-white max-w-4xl">
                    <Badge className="w-fit mb-6 bg-accent/20 text-accent border-accent/30 hover:bg-accent/30 transition-colors uppercase tracking-[0.2em] text-[10px] font-black px-4 py-1.5">
                      Next-Gen Fraud Detection
                    </Badge>
                    <h2 className="text-7xl font-headline font-black mb-6 tracking-tighter leading-[0.9]">
                      Stop Fraud <span className="text-accent">Before</span> It Happens.
                    </h2>
                    <p className="text-xl text-white/70 font-medium leading-relaxed mb-10 max-w-2xl">
                      FraudGuard AI is an advanced machine learning engine designed to identify anomalous credit card transactions with over 99.9% accuracy. 
                    </p>
                    <div className="flex gap-4">
                      <Button className="bg-accent hover:bg-accent/90 text-white rounded-full px-10 h-14 text-base font-bold shadow-lg shadow-accent/20" onClick={() => setCurrentView('performance')}>
                        View Performance Charts <ArrowRight className="ml-2 h-5 w-5" />
                      </Button>
                      <Button variant="outline" className="border-white/30 text-white hover:bg-white/10 rounded-full px-10 h-14 text-base font-bold backdrop-blur-sm">
                        Technical Specs
                      </Button>
                    </div>
                  </div>
                </section>

                {/* Project Purpose Section */}
                <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                  <div className="space-y-6">
                    <div className="p-3 bg-primary/5 rounded-2xl w-fit">
                      <ShieldQuestion className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-4xl font-headline font-black text-primary tracking-tight">What is this project?</h3>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                      Credit card fraud costs the global economy billions annually. This project demonstrates a <b>Production-Grade ML Pipeline</b> that identifies fraud in real-time. We use anonymized transaction data (PCA features) to detect patterns indicative of theft, even when those patterns are incredibly subtle.
                    </p>
                    <div className="grid grid-cols-2 gap-4 pt-4">
                      <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                        <p className="text-2xl font-black text-primary">85k+</p>
                        <p className="text-xs font-bold text-muted-foreground uppercase">Records Tested</p>
                      </div>
                      <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                        <p className="text-2xl font-black text-accent">0.1s</p>
                        <p className="text-xs font-bold text-muted-foreground uppercase">Inference Time</p>
                      </div>
                    </div>
                  </div>
                  <div className="relative h-[400px] rounded-[3rem] overflow-hidden shadow-xl border border-slate-100">
                    <Image 
                      src={aiImage?.imageUrl || "https://picsum.photos/seed/ai/800/600"} 
                      alt="AI Brain" 
                      fill 
                      className="object-cover"
                      data-ai-hint="artificial intelligence"
                    />
                  </div>
                </section>

                {/* Best Method Section */}
                <section className="space-y-12">
                  <div className="text-center space-y-4 max-w-2xl mx-auto">
                    <h3 className="text-4xl font-headline font-black text-primary tracking-tight">The Best-in-Class Approach</h3>
                    <p className="text-lg text-muted-foreground">Why our methodology outperforms standard rule-based systems.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <Card className="border-none shadow-xl bg-white overflow-hidden group hover:-translate-y-2 transition-transform duration-300">
                      <div className="h-2 bg-accent" />
                      <CardContent className="p-8 space-y-4">
                        <div className="p-4 bg-accent/10 rounded-2xl w-fit group-hover:bg-accent group-hover:text-white transition-colors">
                          <Cpu className="h-8 w-8" />
                        </div>
                        <h4 className="text-xl font-bold">Ensemble Learning</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          We use <b>XGBoost</b> boosted decision trees to handle non-linear relationships that traditional banking filters often miss.
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="border-none shadow-xl bg-white overflow-hidden group hover:-translate-y-2 transition-transform duration-300">
                      <div className="h-2 bg-primary" />
                      <CardContent className="p-8 space-y-4">
                        <div className="p-4 bg-primary/10 rounded-2xl w-fit group-hover:bg-primary group-hover:text-white transition-colors">
                          <Layers className="h-8 w-8" />
                        </div>
                        <h4 className="text-xl font-bold">SMOTE Balancing</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          Fraud is rare (0.17% of data). We use <b>SMOTE</b> to synthetically balance the dataset, preventing bias toward "Safe" transactions.
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="border-none shadow-xl bg-white overflow-hidden group hover:-translate-y-2 transition-transform duration-300">
                      <div className="h-2 bg-emerald-500" />
                      <CardContent className="p-8 space-y-4">
                        <div className="p-4 bg-emerald-500/10 rounded-2xl w-fit group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                          <Target className="h-8 w-8" />
                        </div>
                        <h4 className="text-xl font-bold">Privacy-First PCA</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          Our model trains on <b>Principal Components</b>, ensuring sensitive customer data is mathematically anonymized before analysis.
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </section>

                <section id="predict" className="pt-8 space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-2 bg-accent rounded-full" />
                    <h3 className="text-3xl font-headline font-black tracking-tight">Try Real-Time Prediction</h3>
                  </div>
                  <PredictionForm />
                </section>
              </>
            )}

            {currentView === "performance" && (
              <section className="space-y-8">
                <div className="flex flex-col gap-2">
                  <h3 className="text-4xl font-headline font-black text-primary tracking-tight">System Performance</h3>
                  <p className="text-xl text-muted-foreground">Deep dive into our engine's reliability and error distribution.</p>
                </div>
                <MetricsDashboard />
              </section>
            )}

            {currentView === "dataset" && (
              <section className="space-y-8">
                <div className="flex flex-col gap-2">
                  <h3 className="text-4xl font-headline font-black text-primary tracking-tight">Data Integrity</h3>
                  <p className="text-xl text-muted-foreground">Review the historical training snapshots and PCA distributions.</p>
                </div>
                <DatasetPreview />
              </section>
            )}

            {currentView === "history" && (
              <section className="space-y-8">
                <div className="flex flex-col gap-2">
                  <h3 className="text-4xl font-headline font-black text-primary tracking-tight">Audit Ledger</h3>
                  <p className="text-xl text-muted-foreground">Full transparency log of all system decisions.</p>
                </div>
                <TransactionLog />
              </section>
            )}
          </main>
          
          <footer className="mt-32 py-20 px-8 border-t bg-slate-50">
            <div className="container mx-auto text-center space-y-8">
              <div className="flex items-center justify-center gap-3">
                <ShieldCheck className="h-8 w-8 text-primary" />
                <span className="font-headline font-black text-3xl text-primary tracking-tighter">FraudGuard AI</span>
              </div>
              <p className="max-w-xl mx-auto text-muted-foreground font-medium">
                Open-source enterprise-grade financial anomaly detection. Powered by advanced ensemble learning and privacy-first PCA architectures.
              </p>
              <div className="flex justify-center gap-8 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">
                <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
                <a href="#" className="hover:text-primary transition-colors">System Status</a>
              </div>
            </div>
          </footer>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
