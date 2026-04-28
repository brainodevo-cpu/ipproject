
"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { ShieldAlert, CheckCircle2, Loader2, Sparkles, BrainCircuit, Activity } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { explainFraudAnomaly } from "@/ai/flows/anomaly-explainer-flow"
import { cn } from "@/lib/utils"

const formSchema = z.object({
  amount: z.string().transform((v) => parseFloat(v) || 0),
  v1: z.string().transform((v) => parseFloat(v) || 0),
  v2: z.string().transform((v) => parseFloat(v) || 0),
  v3: z.string().transform((v) => parseFloat(v) || 0),
})

export function PredictionForm() {
  const [prediction, setPrediction] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [explanation, setExplanation] = useState<string | null>(null)
  const [isExplaining, setIsExplaining] = useState(false)

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      amount: "100" as any,
      v1: "0" as any,
      v2: "0" as any,
      v3: "0" as any,
    },
  })

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true)
    setPrediction(null)
    setExplanation(null)
    try {
      const response = await fetch("/api/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      })
      const data = await response.json()
      setPrediction(data)
    } finally {
      setIsLoading(false)
    }
  }

  async function getExplanation() {
    if (!prediction) return
    setIsExplaining(true)
    try {
      const result = await explainFraudAnomaly({
        transactionDetailsJson: JSON.stringify(form.getValues()),
        isFraud: prediction.prediction === "Fraud",
        fraudProbability: Math.round(prediction.probability * 100),
      })
      setExplanation(result.explanation)
    } finally {
      setIsExplaining(false)
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card className="shadow-lg border-primary/10">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BrainCircuit className="h-6 w-6 text-primary" />
            New Transaction Analysis
          </CardTitle>
          <CardDescription>Enter features from PCA transformation (V1-V3) and amount.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="amount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Transaction Amount ($)</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., 250.00" {...field} className="font-mono" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-3 gap-4">
                <FormField
                  control={form.control}
                  name="v1"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs">V1 Feature</FormLabel>
                      <FormControl>
                        <Input placeholder="0.0" {...field} className="font-mono" />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="v2"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs">V2 Feature</FormLabel>
                      <FormControl>
                        <Input placeholder="0.0" {...field} className="font-mono" />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="v3"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs">V3 Feature</FormLabel>
                      <FormControl>
                        <Input placeholder="0.0" {...field} className="font-mono" />
                      </FormControl>
                    </FormItem>
                  )}
                />
              </div>
              <Button type="submit" className="w-full bg-primary hover:bg-primary/90 py-6 text-lg font-headline" disabled={isLoading}>
                {isLoading ? <Loader2 className="h-5 w-5 animate-spin mr-2" /> : "Analyze Risk Profile"}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <div className="space-y-6">
        <Card className="shadow-lg min-h-[300px] flex flex-col border-primary/10 overflow-hidden bg-white">
          <CardHeader className="bg-muted/30 border-b py-4">
            <CardTitle className="text-base flex items-center gap-2">
              <Activity className="h-4 w-4 text-primary" />
              Real-time Engine Output
            </CardTitle>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col justify-center items-center p-8">
            {!prediction && !isLoading && (
              <div className="text-center text-muted-foreground">
                <div className="bg-secondary rounded-full p-8 inline-block mb-4">
                  <Activity className="h-16 w-16 opacity-10" />
                </div>
                <p className="max-w-xs mx-auto">Upload transaction metadata to perform high-fidelity fraud analysis using our ensemble models.</p>
              </div>
            )}
            
            {isLoading && (
              <div className="text-center space-y-4">
                <div className="relative">
                  <div className="h-20 w-20 rounded-full border-4 border-accent/20 border-t-accent animate-spin mx-auto" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <ShieldAlert className="h-8 w-8 text-accent animate-pulse" />
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="font-headline font-bold text-primary">SCANNING NETWORK</p>
                  <p className="text-xs text-muted-foreground animate-pulse">Consulting XGBoost, Random Forest, & Logistic Regression...</p>
                </div>
              </div>
            )}

            {prediction && (
              <div className="w-full space-y-8 animate-in zoom-in-95 duration-500">
                <div className="flex flex-col items-center">
                  {prediction.prediction === "Fraud" ? (
                    <div className="flex flex-col items-center">
                      <div className="bg-destructive/10 text-destructive rounded-full p-5 mb-4 border border-destructive/20 shadow-inner">
                        <ShieldAlert className="h-14 w-14" />
                      </div>
                      <Badge variant="destructive" className="text-xl px-6 py-2 shadow-sm uppercase tracking-wider font-headline">
                        HIGH RISK FRAUD 🚨
                      </Badge>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center">
                      <div className="bg-accent/10 text-accent rounded-full p-5 mb-4 border border-accent/20 shadow-inner">
                        <CheckCircle2 className="h-14 w-14" />
                      </div>
                      <Badge className="bg-accent text-white text-xl px-6 py-2 shadow-sm uppercase tracking-wider font-headline hover:bg-accent/90">
                        SECURE TRANSACTION ✅
                      </Badge>
                    </div>
                  )}
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-end">
                    <div className="space-y-1">
                      <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Confidence Score</p>
                      <p className="text-3xl font-headline font-black text-primary">{(prediction.probability * 100).toFixed(1)}%</p>
                    </div>
                    <p className={cn(
                      "text-xs font-bold px-2 py-1 rounded",
                      prediction.prediction === "Fraud" ? "text-destructive bg-destructive/5" : "text-accent bg-accent/5"
                    )}>
                      {prediction.prediction === "Fraud" ? "ACTION REQUIRED" : "CLEARED"}
                    </p>
                  </div>
                  <Progress 
                    value={prediction.probability * 100} 
                    className={cn(
                      "h-4 rounded-full bg-slate-100",
                      prediction.prediction === "Fraud" ? "[&>div]:bg-destructive" : "[&>div]:bg-accent"
                    )}
                  />
                </div>

                {!explanation && (
                  <Button 
                    variant="outline" 
                    className="w-full gap-2 border-accent text-accent hover:bg-accent hover:text-white transition-all h-12" 
                    onClick={getExplanation}
                    disabled={isExplaining}
                  >
                    {isExplaining ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                    Generate AI Risk Explanation
                  </Button>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {explanation && (
          <Card className="shadow-lg border-accent/20 bg-accent/5 animate-in slide-in-from-bottom-4 duration-500 overflow-hidden">
            <CardHeader className="pb-2 bg-accent/10 py-3">
              <CardTitle className="text-xs font-bold flex items-center gap-2 text-accent uppercase tracking-widest">
                <Sparkles className="h-3 w-3" />
                System Anomaly Analysis
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <p className="text-sm text-primary/80 font-medium leading-relaxed italic">
                "{explanation}"
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
