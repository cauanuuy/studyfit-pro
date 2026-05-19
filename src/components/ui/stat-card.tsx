import * as React from 'react'
import { cn } from '@/lib/utils'
import { Card } from './card'

interface StatCardProps {
  title: string
  value: string | number
  subtitle?: string
  icon: React.ReactNode
  color?: 'violet' | 'emerald' | 'amber' | 'red' | 'blue' | 'pink' | 'cyan' | 'orange'
  trend?: { value: number; label: string }
  className?: string
}

const colorMap = {
  violet: { bg: 'bg-violet-500/20', text: 'text-violet-400', border: 'border-violet-500/20', glow: 'shadow-violet-500/10' },
  emerald: { bg: 'bg-emerald-500/20', text: 'text-emerald-400', border: 'border-emerald-500/20', glow: 'shadow-emerald-500/10' },
  amber: { bg: 'bg-amber-500/20', text: 'text-amber-400', border: 'border-amber-500/20', glow: 'shadow-amber-500/10' },
  red: { bg: 'bg-red-500/20', text: 'text-red-400', border: 'border-red-500/20', glow: 'shadow-red-500/10' },
  blue: { bg: 'bg-blue-500/20', text: 'text-blue-400', border: 'border-blue-500/20', glow: 'shadow-blue-500/10' },
  pink: { bg: 'bg-pink-500/20', text: 'text-pink-400', border: 'border-pink-500/20', glow: 'shadow-pink-500/10' },
  cyan: { bg: 'bg-cyan-500/20', text: 'text-cyan-400', border: 'border-cyan-500/20', glow: 'shadow-cyan-500/10' },
  orange: { bg: 'bg-orange-500/20', text: 'text-orange-400', border: 'border-orange-500/20', glow: 'shadow-orange-500/10' },
}

export function StatCard({ title, value, subtitle, icon, color = 'violet', trend, className }: StatCardProps) {
  const c = colorMap[color]
  return (
    <Card className={cn('p-5 hover:scale-[1.02] cursor-default transition-transform', className)} glow>
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <p className="text-sm text-white/50 font-medium truncate">{title}</p>
          <p className="text-2xl font-bold text-white mt-1">{value}</p>
          {subtitle && <p className="text-xs text-white/40 mt-0.5">{subtitle}</p>}
          {trend && (
            <div className={cn('flex items-center gap-1 mt-2 text-xs font-medium', trend.value >= 0 ? 'text-emerald-400' : 'text-red-400')}>
              <span>{trend.value >= 0 ? '↑' : '↓'} {Math.abs(trend.value)}%</span>
              <span className="text-white/30">{trend.label}</span>
            </div>
          )}
        </div>
        <div className={cn('p-3 rounded-xl ml-3 shrink-0', c.bg)}>
          <div className={c.text}>{icon}</div>
        </div>
      </div>
    </Card>
  )
}
