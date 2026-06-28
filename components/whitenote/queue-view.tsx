'use client'

import { useState } from 'react'
import { Search } from 'lucide-react'

import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { invoiceQueue, formatINR, type RiskVerdict } from '@/lib/mock-data'

function verdictBadge(verdict: RiskVerdict) {
  if (verdict === 'Block payment')
    return <Badge variant="destructive">Block</Badge>
  if (verdict === 'Manual review')
    return (
      <Badge variant="outline" className="border-accent/40 text-accent">
        Review
      </Badge>
    )
  return <Badge variant="secondary">Approve</Badge>
}

function scoreColor(score: number) {
  if (score >= 80) return 'text-destructive'
  if (score >= 60) return 'text-accent'
  return 'text-secondary'
}

function statusBadge(status: string) {
  const map: Record<string, string> = {
    Blocked: 'border-destructive/40 text-destructive',
    'In review': 'border-accent/40 text-accent',
    Cleared: 'border-secondary/40 text-secondary',
  }
  return (
    <Badge variant="outline" className={map[status]}>
      {status}
    </Badge>
  )
}

export function QueueView() {
  const [query, setQuery] = useState('')

  const q = query.trim().toLowerCase()
  const rows = q
    ? invoiceQueue.filter(
        (row) =>
          row.vendor.toLowerCase().includes(q) ||
          row.id.toLowerCase().includes(q) ||
          row.status.toLowerCase().includes(q) ||
          row.verdict.toLowerCase().includes(q),
      )
    : invoiceQueue

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Processing
          </p>
          <h2 className="text-2xl font-semibold tracking-tight">Invoice Queue</h2>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search invoices…"
            className="pl-9"
            aria-label="Search invoices"
          />
        </div>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead>Invoice / Date</TableHead>
                <TableHead>Vendor</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead className="text-center">Risk Score</TableHead>
                <TableHead className="text-center">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.length === 0 && (
                <TableRow className="hover:bg-transparent">
                  <TableCell colSpan={5} className="py-10 text-center text-sm text-muted-foreground">
                    No invoices match &ldquo;{query}&rdquo;.
                  </TableCell>
                </TableRow>
              )}
              {rows.map((row) => (
                <TableRow key={row.id}>
                  <TableCell>
                    <span className="font-mono text-sm font-medium">{row.id}</span>
                    <span className="block text-xs text-muted-foreground">{row.date}</span>
                  </TableCell>
                  <TableCell className="font-medium">{row.vendor}</TableCell>
                  <TableCell className="text-right tabular-nums">
                    {formatINR(row.amount)}
                  </TableCell>
                  <TableCell className="text-center">
                    <div className="flex items-center justify-center gap-2">
                      <span className={`font-bold tabular-nums ${scoreColor(row.riskScore)}`}>
                        {row.riskScore}
                      </span>
                      {verdictBadge(row.verdict)}
                    </div>
                  </TableCell>
                  <TableCell className="text-center">{statusBadge(row.status)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
