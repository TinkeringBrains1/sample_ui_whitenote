'use client'

import { cn } from '@/lib/utils'
import { Card, CardContent } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { vendors, formatINR } from '@/lib/mock-data'

function trustColor(score: number) {
  if (score >= 80) return 'text-secondary'
  if (score >= 50) return 'text-accent'
  return 'text-destructive'
}

export function VendorsView() {
  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          Directory
        </p>
        <h2 className="text-2xl font-semibold tracking-tight">Vendors</h2>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead>Vendor Name</TableHead>
                <TableHead>GSTIN</TableHead>
                <TableHead className="text-right">Transaction Volume</TableHead>
                <TableHead className="w-56">Trust Score</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {vendors.map((v) => (
                <TableRow key={v.gstin}>
                  <TableCell className="font-medium">{v.name}</TableCell>
                  <TableCell className="font-mono text-xs text-muted-foreground">
                    {v.gstin}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {formatINR(v.volume)}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Progress value={v.trustScore} className="h-2 flex-1" />
                      <span
                        className={cn('w-8 text-right text-sm font-semibold tabular-nums', trustColor(v.trustScore))}
                      >
                        {v.trustScore}
                      </span>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
