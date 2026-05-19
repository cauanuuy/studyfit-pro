'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'

interface ProgressProps {
  value: number
  max?: number
  className?: string
  barClassName?: string
  showLabel?: boolean
  size?: 'sm' | 'md' | 'lg'
  color?: 'violet' | 'emerald' | 'amber' | 'red' | 'blue' | 'pink'
  animated?: boolean
}

export function Progress({
  value,
  max = 100,
  className,
  barClassName,
  showLabel = false,
  size = 'md',
  color = 'violet',
  animated = false,
}: ProgressProps) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100))

  const heights = { sm: 'h-1.5', md: 'h-2.5', lg: 'h-4' }
  const colors = {
    violet: 'bg-gradient-to-r from-violet-500 to-purple-600',
    emerald: 'bg-gradient-to-r from-emerald-500 to-green-600',
    amber: 'bg-gradient-to-r from-amber-500 to-orange-600',
    red: 'bg-gradient-to-r from-red-500 to-rose-600',
    blue: 'bg-gradient-to-r from-blue-500 to-cyan-600',
    pink: 'bg-gradient-to-r from-pink-500 to-rose-600',
  }

  return (
    <div className={cn('w-full', className)}>
      {showLabel && (
        <div className="flex justify-between mb-1">
          <span className="text-xs text-white/50">Progresso</span>
          <span className="text-xs font-semibold text-white">{Math.round(pct)}%</span>
        </div>
      )}
      <div className={cn('w-full rounded-full bg-white/10 overflow-hidden', heights[size])}>
        <div
          className={cn(
            'h-full rounded-full transition-all duration-700 ease-out',
            colors[color],
            animated && 'animate-pulse',
            barClassName
          )}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}
