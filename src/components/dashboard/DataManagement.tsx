"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Loader2, Database, Sparkles, Trash2, CheckCircle2, FileUp } from "lucide-react"
import { cleanDataset } from "@/ai/flows/data-cleaner-flow"
import { useToast } from "@/hooks/use-toast"

export function DataManagement() {
  const [rawData, setRawData] = useState("")
  const [isCleaning, setIsCleaning] = useState(false)
  const [cleanedResult, setCleanedResult] = useState<any>(null)
  const [isImporting, setIsImporting] = useState(false)
  const { toast } = useToast()

  async function handleClean() {
    if (!rawData.trim()) {
      toast({ variant: "destructive", title: "Input Required", description: "Please paste some raw data first." })
      return
    }

    setIsCleaning(true)
    try {
      const result = await cleanDataset({ rawData })
      setCleanedResult(result)
    } catch (error) {
      toast({ variant: "destructive", title: "Cleaning Failed", description: "AI could not parse your data format." })
    } finally {
      setIsCleaning(false)
    }
  }

  async function handleImport() {
    if (!cleanedResult?.cleanedData) return

    setIsImporting(true)
    try {
      const response = await fetch("/api/import", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          records: cleanedResult.cleanedData,
          clearFirst: false
        })
      })
      
      if (response.ok) {
        toast({ title: "Import Successful", description: `${cleanedResult.cleanedData.length} records added to the live log.` })
        setRawData("")
        setCleanedResult(null)
      }
    } finally {
      setIsImporting(false)
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileUp className="h-5 w-5 text-primary" />
            Raw Data Input
          </CardTitle>
          <CardDescription>Paste your CSV or JSON transaction data here for AI cleaning.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea 
            placeholder="time,v1,v2,v3,amount&#10;0,-1.35,0.07,2.5,149.62&#10;1,1.19,0.26,0.16,2.69" 
            className="min-h-[300px] font-mono text-xs"
            value={rawData}
            onChange={(e) => setRawData(e.target.value)}
          />
          <div className="flex gap-2">
            <Button className="flex-1 gap-2" onClick={handleClean} disabled={isCleaning}>
              {isCleaning ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
              AI Clean & Format
            </Button>
            <Button variant="outline" size="icon" onClick={() => setRawData("")}>
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-6">
        <Card className="shadow-lg min-h-[400px]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="h-5 w-5 text-accent" />
              Processing Output
            </CardTitle>
            <CardDescription>Preview of structured data ready for analysis.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col h-full">
            {!cleanedResult && !isCleaning && (
              <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground py-10">
                <Database className="h-12 w-12 opacity-10 mb-4" />
                <p className="text-sm">Wait for AI cleaning to see result preview.</p>
              </div>
            )}

            {isCleaning && (
              <div className="flex-1 flex flex-col items-center justify-center py-10">
                <Loader2 className="h-10 w-10 animate-spin text-accent mb-4" />
                <p className="font-medium animate-pulse">Analyzing columns and data types...</p>
              </div>
            )}

            {cleanedResult && (
              <div className="space-y-6 animate-in fade-in zoom-in-95 duration-500">
                <div className="bg-accent/5 p-4 rounded-lg border border-accent/10">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-accent mb-2">Cleaning Summary</h4>
                  <p className="text-sm italic text-primary/80">{cleanedResult.summary}</p>
                </div>

                <div className="max-h-[200px] overflow-auto rounded-md border text-[10px] font-mono p-2 bg-slate-950 text-slate-50">
                  <pre>{JSON.stringify(cleanedResult.cleanedData, null, 2)}</pre>
                </div>

                <Button className="w-full h-12 gap-2 bg-accent hover:bg-accent/90" onClick={handleImport} disabled={isImporting}>
                  {isImporting ? <Loader2 className="h-4 w-4 animate-spin" /> : <CheckCircle2 className="h-4 w-4" />}
                  Import to Live Database
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
