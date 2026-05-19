'use client'

import { TrendingUp, Scale, Flame, BookOpen, Dumbbell, Target, Calendar } from 'lucide-react'
import { Header } from '@/components/shared/header'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { StatCard } from '@/components/ui/stat-card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { useAppStore } from '@/stores/appStore'
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend
} from 'recharts'

const pesoData = [
  { semana: 'Sem 1', peso: 82 },
  { semana: 'Sem 2', peso: 81.5 },
  { semana: 'Sem 3', peso: 81 },
  { semana: 'Sem 4', peso: 80.3 },
  { semana: 'Sem 5', peso: 79.8 },
  { semana: 'Sem 6', peso: 79.2 },
  { semana: 'Sem 7', peso: 78.9 },
  { semana: 'Sem 8', peso: 78.4 },
]

const evolucaoMensal = [
  { mes: 'Nov', horas: 28, treinos: 12 },
  { mes: 'Dez', horas: 34, treinos: 14 },
  { mes: 'Jan', horas: 42, treinos: 16 },
  { mes: 'Fev', horas: 38, treinos: 15 },
  { mes: 'Mar', horas: 51, treinos: 18 },
  { mes: 'Abr', horas: 47, treinos: 17 },
  { mes: 'Mai', horas: 55, treinos: 20 },
]

const radarData = [
  { skill: 'Consistência', valor: 75 },
  { skill: 'Força', valor: 60 },
  { skill: 'Resistência', valor: 70 },
  { skill: 'Flexibilidade', valor: 45 },
  { skill: 'Nutrição', valor: 55 },
  { skill: 'Estudo', valor: 80 },
]

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div className="bg-[#1a1a2e] border border-white/10 rounded-xl px-3 py-2 text-xs">
        <p className="text-white/60 mb-1">{label}</p>
        {payload.map((p: any) => (
          <p key={p.name} style={{ color: p.color }}>{p.name}: {p.value}</p>
        ))}
      </div>
    )
  }
  return null
}

export default function EvolucaoPage() {
  const { usuario, sessoeEstudo, sessoesTreino, perfilFitness } = useAppStore()

  const pesoAtual = perfilFitness?.peso || 78.4
  const pesoInicial = 82
  const difPeso = (pesoAtual - pesoInicial).toFixed(1)

  return (
    <div className="flex flex-col min-h-screen">
      <Header titulo="Evolução" subtitulo="Acompanhe todo o seu progresso" />

      <div className="p-4 lg:p-6 space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Peso Atual" value={`${pesoAtual}kg`} subtitle={`${difPeso}kg desde o início`} icon={<Scale size={18} />} color="violet" trend={{ value: -4.4, label: 'mudança' }} />
          <StatCard title="Horas Estudo" value={`${usuario?.estatisticas.totalHorasEstudadas || 47}h`} subtitle="total acumulado" icon={<BookOpen size={18} />} color="blue" trend={{ value: 15, label: 'este mês' }} />
          <StatCard title="Calorias" value={`${((usuario?.estatisticas.totalCaloriasQueimadas || 8400) / 1000).toFixed(1)}k`} subtitle="kcal queimadas" icon={<Flame size={18} />} color="amber" />
          <StatCard title="Treinos" value={usuario?.estatisticas.totalTreinosCompletos || 23} subtitle="completos" icon={<Dumbbell size={18} />} color="emerald" trend={{ value: 8, label: 'este mês' }} />
        </div>

        {/* Gráficos */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Peso */}
          <Card glow>
            <CardHeader>
              <CardTitle className="text-base flex items-center justify-between">
                Evolução do Peso
                <Badge variant="success">-{Math.abs(parseFloat(difPeso))}kg</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={pesoData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="pesoGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#a78bfa" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#a78bfa" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="semana" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis domain={['dataMin - 1', 'dataMax + 0.5']} tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Line type="monotone" dataKey="peso" name="Peso (kg)" stroke="#a78bfa" strokeWidth={2.5} dot={{ fill: '#a78bfa', strokeWidth: 0, r: 4 }} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Evolução mensal */}
          <Card glow>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Histórico Mensal</CardTitle>
                <div className="flex items-center gap-3 text-xs">
                  <div className="flex items-center gap-1"><div className="w-3 h-0.5 bg-blue-400 rounded" /><span className="text-white/40">Horas</span></div>
                  <div className="flex items-center gap-1"><div className="w-3 h-0.5 bg-emerald-400 rounded" /><span className="text-white/40">Treinos</span></div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={evolucaoMensal} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="mes" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="horas" name="Horas" fill="#60a5fa" radius={[4, 4, 0, 0]} fillOpacity={0.8} />
                  <Bar dataKey="treinos" name="Treinos" fill="#34d399" radius={[4, 4, 0, 0]} fillOpacity={0.8} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Radar + Heatmap */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Radar de habilidades */}
          <Card glow>
            <CardHeader>
              <CardTitle className="text-base">Perfil de Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <RadarChart data={radarData}>
                  <PolarGrid stroke="rgba(255,255,255,0.1)" />
                  <PolarAngleAxis dataKey="skill" tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 11 }} />
                  <PolarRadiusAxis angle={90} domain={[0, 100]} tick={false} axisLine={false} />
                  <Radar name="Performance" dataKey="valor" stroke="#a78bfa" fill="#a78bfa" fillOpacity={0.2} strokeWidth={2} />
                </RadarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Metas */}
          <Card glow>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Target size={14} className="text-violet-400" />
                Metas do Mês
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              {[
                { label: 'Horas de Estudo', atual: 47, meta: 80, cor: 'blue' as const, emoji: '📚' },
                { label: 'Treinos Completos', atual: 17, meta: 20, cor: 'emerald' as const, emoji: '💪' },
                { label: 'Dias Consecutivos', atual: 5, meta: 30, cor: 'amber' as const, emoji: '🔥' },
                { label: 'Calorias Queimadas', atual: 8400, meta: 15000, cor: 'pink' as const, emoji: '⚡' },
              ].map((m) => (
                <div key={m.label}>
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <span className="text-sm">{m.emoji}</span>
                      <span className="text-sm text-white/70">{m.label}</span>
                    </div>
                    <span className="text-sm font-bold text-white">{m.atual.toLocaleString()} / {m.meta.toLocaleString()}</span>
                  </div>
                  <Progress value={m.atual} max={m.meta} color={m.cor} size="sm" />
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Calendário de atividade (heatmap simplificado) */}
        <Card glow>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Calendar size={14} className="text-violet-400" />
              Calendário de Atividade — Maio 2026
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-7 gap-1.5">
              {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map((d, i) => (
                <div key={i} className="text-center text-xs text-white/30 mb-1 font-medium">{d}</div>
              ))}
              {/* Espaço inicial para Maio 2026 (começa na sexta) */}
              {Array.from({ length: 5 }).map((_, i) => <div key={`e${i}`} />)}
              {Array.from({ length: 31 }).map((_, i) => {
                const day = i + 1
                const intensity = Math.random()
                const hoje = new Date().getDate()
                const isFuture = day > hoje
                const isToday = day === hoje
                return (
                  <div
                    key={day}
                    title={`${day}/05`}
                    className={`aspect-square rounded-md flex items-center justify-center text-[10px] font-medium transition-all cursor-pointer tooltip ${
                      isToday ? 'ring-2 ring-violet-400' :
                      isFuture ? '' : ''
                    }`}
                    style={{
                      backgroundColor: isFuture ? 'rgba(255,255,255,0.03)' :
                        intensity > 0.7 ? 'rgba(124,58,237,0.6)' :
                        intensity > 0.4 ? 'rgba(124,58,237,0.35)' :
                        intensity > 0.1 ? 'rgba(124,58,237,0.15)' :
                        'rgba(255,255,255,0.05)',
                    }}
                    data-tip={`${day}/05`}
                  >
                    <span className={isFuture ? 'text-white/15' : 'text-white/50'}>{day}</span>
                  </div>
                )
              })}
            </div>
            <div className="flex items-center gap-2 mt-4 justify-end">
              <span className="text-xs text-white/30">Menos</span>
              {['rgba(255,255,255,0.05)', 'rgba(124,58,237,0.15)', 'rgba(124,58,237,0.35)', 'rgba(124,58,237,0.6)'].map((c, i) => (
                <div key={i} className="w-4 h-4 rounded" style={{ backgroundColor: c }} />
              ))}
              <span className="text-xs text-white/30">Mais</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
