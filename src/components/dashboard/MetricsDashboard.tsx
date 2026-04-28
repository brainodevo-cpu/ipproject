
"use client"

import React, { useEffect, useState } from "react"
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as ReTooltip, 
  ResponsiveContainer, 
  Cell, 
  PieChart, 
  Pie,
  Legend,
  AreaChart,
  Area,
  Line
} from "recharts"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { rocCurveData } from "@/lib/models-data"
import { Badge } from "@/components/ui/badge"
import { Trophy, Target, ShieldAlert, Zap, Search, Activity, RefreshCcw } from "lucide-react"
import { Button } from "@/components/ui/button"

export function MetricsDashboard() {
  const [isMounted, setIsMounted] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [stats, setStats] = useState<any>(null)

  const fetchMetrics = async () => {
    setIsLoading(true)
    try {
      const res = await fetch('/api/metrics')
      const data = await res.json()
      setStats(data)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    setIsMounted(true)
    fetchMetrics()
  }, [])

  if (!isMounted || !stats) return <div className="h-[400px] flex items-center justify-center">Loading Live Analytics...</div>

  const metricCards = [
    {
      title: "Precision",
      value: (stats.precision * 100).toFixed(2) + "%",
      description: "Integrity of alerts.",
      icon: <Target className="h-5 w-5 text-emerald-500" />,
    },
    {
      title: "Recall",
      value: (stats.recall * 100).toFixed(2) + "%",
      description: "Total fraud captured.",
      icon: <Search className="h-5 w-5 text-orange-500" />,
    },
    {
      title: "F1 Score",
      value: (stats.f1 * 100).toFixed(2) + "%",
      description: "The safety balance.",
      icon: <Zap className="h-5 w-5 text-purple-500" />,
    },
    {
      title: "AUC-ROC",
      value: "98.2%",
      description: "Model capability.",
      icon: <Activity className="h-5 w-5 text-blue-500" />,
    }
  ]

  // Prepare data for the comparison chart
  const comparisonData = [
    { name: 'Live Engine', precision: stats.precision, recall: stats.recall, f1: stats.f1 },
    { name: 'Random Forest', precision: 0.92, recall: 0.78, f1: 0.84 },
    { name: 'Logistic Reg', precision: 0.88, recall: 0.61, f1: 0.72 },
  ]

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-4xl font-headline font-black text-primary tracking-tight">System Performance</h3>
          <p className="text-muted-foreground">Real-time metrics updated from your latest transactions.</p>
        </div>
        <Button variant="outline" size="sm" onClick={fetchMetrics} disabled={isLoading} className="rounded-full gap-2">
          <RefreshCcw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
          Refresh Stats
        </Button>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {metricCards.map((metric) => (
          <Card key={metric.title} className="border-none shadow-lg bg-white overflow-hidden group hover:shadow-xl transition-shadow">
            <CardContent className="pt-8 px-6 pb-8">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-slate-50 rounded-xl group-hover:scale-110 transition-transform">
                  {metric.icon}
                </div>
                <span className="text-3xl font-headline font-black tracking-tighter text-primary">{metric.value}</span>
              </div>
              <h4 className="font-headline font-black text-xs uppercase tracking-widest mb-1">{metric.title}</h4>
              <p className="text-[10px] text-muted-foreground font-medium">{metric.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Model Performance Comparison Bar Chart */}
        <Card className="shadow-2xl border-none rounded-[2rem] overflow-hidden bg-white">
          <CardHeader className="bg-slate-50/50 border-b p-8">
            <CardTitle className="flex items-center gap-3 text-2xl font-headline font-black">
              <Activity className="h-7 w-7 text-primary" />
              Engine Comparison
            </CardTitle>
            <CardDescription className="text-base">Your live engine vs legacy architectures.</CardDescription>
          </CardHeader>
          <CardContent className="h-[400px] pt-8 px-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={comparisonData} margin={{ top: 20, right: 30, left: 0, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700 }} />
                <YAxis domain={[0, 1]} axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700 }} />
                <ReTooltip cursor={{ fill: 'rgba(0,0,0,0.02)' }} contentStyle={{ borderRadius: '12px', border: 'none' }} />
                <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px', fontWeight: 'bold', fontSize: '11px' }} />
                <Bar dataKey="precision" fill="#1F4A73" radius={[6, 6, 0, 0]} name="Precision" />
                <Bar dataKey="recall" fill="#17BFBF" radius={[6, 6, 0, 0]} name="Recall" />
                <Bar dataKey="f1" fill="#f87171" radius={[6, 6, 0, 0]} name="F1-Score" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Outcome Distribution Pie Chart */}
        <Card className="shadow-2xl border-none rounded-[2rem] overflow-hidden bg-white">
          <CardHeader className="bg-slate-50/50 border-b p-8">
            <CardTitle className="flex items-center gap-3 text-2xl font-headline font-black">
              <ShieldAlert className="h-7 w-7 text-accent" />
              Outcome Distribution
            </CardTitle>
            <CardDescription className="text-base">Breakdown of model decisions including your inputs.</CardDescription>
          </CardHeader>
          <CardContent className="h-[350px] pt-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 h-full">
              <div className="h-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={stats.confusionMatrix}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {stats.confusionMatrix.map((entry: any, index: number) => (
                        <Cell key={`cell-${index}`} fill={entry.color} strokeWidth={0} />
                      ))}
                    </Pie>
                    <ReTooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex flex-col justify-center gap-4 px-8 border-l border-slate-100">
                {stats.confusionMatrix.map((item: any) => (
                  <div key={item.name} className="flex flex-col">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full" style={{ backgroundColor: item.color }} />
                      <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">
                        {item.name === 'TP' ? 'Fraud Caught' : item.name === 'TN' ? 'Safe Verified' : item.name === 'FP' ? 'False Alarms' : 'Missed Fraud'}
                      </span>
                    </div>
                    <span className="text-2xl font-headline font-black tracking-tighter">{item.value.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* ROC Curve Chart */}
        <Card className="shadow-2xl border-none rounded-[2rem] overflow-hidden bg-white">
          <CardHeader className="bg-slate-50/50 border-b p-8">
            <CardTitle className="flex items-center gap-3 text-2xl font-headline font-black">
              <Activity className="h-7 w-7 text-accent" />
              ROC Curve
            </CardTitle>
            <CardDescription className="text-base">Model discriminative power snapshot.</CardDescription>
          </CardHeader>
          <CardContent className="h-[400px] pt-8 px-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={rocCurveData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorTpr" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#17BFBF" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#17BFBF" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="fpr" tick={{ fontSize: 10, fontWeight: 700 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fontWeight: 700 }} axisLine={false} tickLine={false} />
                <ReTooltip contentStyle={{ borderRadius: '12px', border: 'none' }} />
                <Area type="monotone" dataKey="tpr" stroke="#17BFBF" strokeWidth={3} fillOpacity={1} fill="url(#colorTpr)" name="Sensitivity" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Best Model Summary */}
        <Card className="border-accent border-2 bg-accent/5 rounded-[2rem] overflow-hidden shadow-xl shadow-accent/10 flex flex-col justify-center">
          <CardContent className="p-10 space-y-6">
            <div className="space-y-2">
              <Badge className="bg-accent gap-1 animate-pulse px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.2em]">
                <Trophy className="h-3 w-3" /> Gold Standard Engine
              </Badge>
              <h3 className="text-4xl font-headline font-black text-primary">Winning Model: XGBoost</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Your live transactions are being processed by our <b>XGBoost</b> architecture, currently maintaining an F1 stability of <b>{(stats.f1 * 100).toFixed(1)}%</b>.
              </p>
            </div>
            <div className="flex gap-12 pt-4">
              <div>
                <p className="text-[10px] font-black uppercase text-muted-foreground mb-1">Live Precision</p>
                <p className="text-4xl font-headline font-black text-accent tracking-tighter">{(stats.precision * 100).toFixed(1)}%</p>
              </div>
              <div>
                <p className="text-[10px] font-black uppercase text-muted-foreground mb-1">Live Recall</p>
                <p className="text-4xl font-headline font-black text-primary tracking-tighter">{(stats.recall * 100).toFixed(1)}%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
