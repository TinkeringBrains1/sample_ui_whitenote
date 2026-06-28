'use client'

import { MessageCircle, CheckCheck } from 'lucide-react'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { whatsappAlerts } from '@/lib/mock-data'

export function AlertsView() {
  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Notifications
          </p>
          <h2 className="text-2xl font-semibold tracking-tight">Alerts</h2>
        </div>
        <Badge variant="destructive">{whatsappAlerts.length} dispatched today</Badge>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <MessageCircle className="size-4 text-secondary" />
            Recently dispatched WhatsApp security alerts
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {whatsappAlerts.map((a, i) => (
            <div
              key={i}
              className="flex items-start gap-3 rounded-lg border border-border bg-muted/30 p-4"
            >
              <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary/15 text-secondary">
                <MessageCircle className="size-4" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-medium">{a.vendor}</p>
                  <span className="font-mono text-xs text-muted-foreground">{a.phone}</span>
                </div>
                <p className="mt-1 text-sm text-foreground/80">{a.message}</p>
                <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                  <CheckCheck className="size-3.5 text-secondary" />
                  Delivered · {a.time}
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
