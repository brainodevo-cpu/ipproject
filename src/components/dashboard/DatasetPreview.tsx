"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { datasetSample } from "@/lib/models-data"
import { Badge } from "@/components/ui/badge"

export function DatasetPreview() {
  return (
    <Card className="shadow-md border-primary/5">
      <CardHeader>
        <CardTitle>Dataset Snapshot</CardTitle>
        <CardDescription>Displaying top rows of preprocessed transaction data</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Time</TableHead>
              <TableHead>V1</TableHead>
              <TableHead>V2</TableHead>
              <TableHead>V3</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead className="text-right">Class</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {datasetSample.map((row, i) => (
              <TableRow key={i}>
                <TableCell className="font-mono text-xs">{row.time}</TableCell>
                <TableCell className="font-mono text-xs">{row.v1.toFixed(4)}</TableCell>
                <TableCell className="font-mono text-xs">{row.v2.toFixed(4)}</TableCell>
                <TableCell className="font-mono text-xs">{row.v3.toFixed(4)}</TableCell>
                <TableCell className="font-mono text-xs">${row.amount.toFixed(2)}</TableCell>
                <TableCell className="text-right">
                  {row.class === 1 ? (
                    <Badge variant="destructive" className="text-[10px] h-5">FRAUD</Badge>
                  ) : (
                    <Badge variant="secondary" className="text-[10px] h-5">SAFE</Badge>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}