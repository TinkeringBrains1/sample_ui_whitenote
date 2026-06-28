'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { signalDistribution } from '@/lib/mock-data'

export function AnalyticsView() {
  const total = signalDistribution.reduce((s, d) => s + d.count, 0)

  // Build conic-gradient stops for the donut chart.
  let acc = 0
  const stops = signalDistribution
    .map((d) => {
      const start = (acc / total) * 360
      acc += d.count
      const end = (acc / total) * 360
      return `${d.color} ${start}deg ${end}deg`
    })
    .join(', ')

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          Insights
        </p>
        <h2 className="text-2xl font-semibold tracking-tight">Analytics</h2>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Most-triggered fraud signals</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center gap-6 sm:flex-row sm:items-center sm:gap-8">
            <div className="relative size-44 shrink-0">
              <div
                className="size-44 rounded-full"
                style={{ background: `conic-gradient(${stops})` }}
                role="img"
                aria-label="Pie chart of most commonly triggered fraud signals"
              />
              <div className="absolute inset-6 flex flex-col items-center justify-center rounded-full bg-card">
                <span className="text-2xl font-bold tabular-nums">{total}</span>
                <span className="text-xs text-muted-foreground">signals</span>
              </div>
            </div>
            <ul className="flex-1 space-y-2.5">
              {signalDistribution.map((d) => (
                <li key={d.code} className="flex items-center gap-3 text-sm">
                  <span
                    className="size-3 shrink-0 rounded-sm"
                    style={{ background: d.color }}
                    aria-hidden
                  />
                  <span className="flex-1 font-mono text-xs font-medium">{d.code}</span>
                  <span className="font-semibold tabular-nums">{d.count}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Signal frequency</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {signalDistribution.map((d) => {
              const max = signalDistribution[0].count
              return (
                <div key={d.code} className="space-y-1.5">
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <div className="flex min-w-0 items-baseline gap-2">
                      <span className="shrink-0 font-mono text-xs font-semibold">{d.code}</span>
                      <span className="truncate text-xs text-muted-foreground">{d.label}</span>
                    </div>
                    <span className="shrink-0 text-xs text-muted-foreground">{d.count} hits</span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${(d.count / max) * 100}%`, background: d.color }}
                    />
                  </div>
                </div>
              )
            })}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
