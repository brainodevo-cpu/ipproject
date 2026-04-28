
"use client"

import { useEffect, useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TransactionRecord } from "@/lib/db-simulation"
import { format } from "date-fns"
import { History, RefreshCcw } from "lucide-react"
import { Button } from "@/components/ui/button"

export function TransactionLog() {
  const [history, setHistory] = useState<TransactionRecord[]>([])
  const [isLoading, setIsLoading] = useState(true)

  const fetchHistory = async () => {
    setIsLoading(true)
    try {
      const res = await fetch('/api/history')
      const data = await res.json()
      setHistory(data)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchHistory()
  }, [])

  return (
    <Card className="shadow-md border-primary/5">
      <CardHeader className="flex flex-row items-center justify-between space-y-0">
        <div>
          <CardTitle className="flex items-center gap-2">
            <History className="h-5 w-5 text-primary" />
            Historical Transaction Log
          </CardTitle>
          <CardDescription>Recently analyzed transactions stored in the database.</CardDescription>
        </div>
        <Button variant="ghost" size="icon" onClick={fetchHistory} disabled={isLoading}>
          <RefreshCcw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
        </Button>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead>Timestamp</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>V1</TableHead>
                <TableHead>V2</TableHead>
                <TableHead>V3</TableHead>
                <TableHead>Outcome</TableHead>
                <TableHead className="text-right">Probability</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {history.length === 0 && !isLoading ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-10 text-muted-foreground italic">
                    No records found in database.
                  </TableCell>
                </TableRow>
              ) : (
                history.map((record) => (
                  <TableRow key={record.id} className="animate-in fade-in duration-500">
                    <TableCell className="text-xs font-medium">
                      {format(new Date(record.timestamp), "MMM d, HH:mm:ss")}
                    </TableCell>
                    <TableCell className="font-mono text-xs">${record.amount.toFixed(2)}</TableCell>
                    <TableCell className="font-mono text-xs text-muted-foreground">{record.v1.toFixed(2)}</TableCell>
                    <TableCell className="font-mono text-xs text-muted-foreground">{record.v2.toFixed(2)}</TableCell>
                    <TableCell className="font-mono text-xs text-muted-foreground">{record.v3.toFixed(2)}</TableCell>
                    <TableCell>
                      {record.prediction === "Fraud" ? (
                        <Badge variant="destructive" className="text-[10px] h-5">FRAUD 🚨</Badge>
                      ) : (
                        <Badge variant="secondary" className="text-[10px] h-5 bg-accent/10 text-accent border-accent/20">SAFE ✅</Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-right font-mono font-bold text-xs">
                      {(record.probability * 100).toFixed(1)}%
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
