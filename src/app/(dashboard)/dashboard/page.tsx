'use client'

import { BookOpen, Dumbbell, Flame, Clock, TrendingUp, Trophy, Play, CheckCircle2, Target, Calendar, Zap } from 'lucide-react'
import { Header } from '@/components/shared/header'
import { StatCard } from '@/components/ui/stat-card'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useAppStore } from '@/stores/appStore'
import { formatarDuracao, tipoEstudoLabel, diasSemanaNomes } from '@/lib/utils'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'

const horasData = [
  { dia: 'Seg', horas: 2.5, treino: 1 },
  { dia: 'Ter', horas: 1.8, treino: 0 },
  { dia: 'Qua', horas: 3.2, treino: 1.5 },
  { dia: 'Qui', horas: 2.1, treino: 0 },
  { dia: 'Sex', horas: 4.0, treino: 1.2 },
  { dia: 'Sáb', horas: 1.5, treino: 2 },
  { dia: 'Dom', horas: 0.8, treino: 0 },
]

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#1a1a2e] border border-white/10 rounded-xl px-3 py-2 text-xs">
        <p className="text-white/60 mb-1">{label}</p>
        {payload.map((p: any) => (
          <p key={p.name} style={{ color: p.color }}>
            {p.name}: {p.value}h
          </p>
        ))}
      </div>
    )
  }
  return null
}

export default function DashboardPage() {
  const { usuario, rotasEstudo, planoTreino, sessoeEstudo, sessoesTreino } = useAppStore()

  const hoje = new Date()
  const diaSemana = ['domingo', 'segunda', 'terca', 'quarta', 'quinta', 'sexta', 'sabado'][hoje.getDay()]
  const diasNomes = diasSemanaNomes()

  const estudosHoje = rotasEstudo.filter(
    (r) => r.status === 'ativo' && r.diasSemana.includes(diaSemana as any)
  )

  const treinoHoje = planoTreino?.diasTreino.find((d) => d.diaSemana === diaSemana)

  const saudacao = () => {
    const h = hoje.getHours()
    if (h < 12) return 'Bom dia'
    if (h < 18) return 'Boa tarde'
    return 'Boa noite'
  }

  const totalHorasHoje = sessoeEstudo
    .filter((s) => s.dataHora.startsWith(hoje.toISOString().slice(0, 10)))
    .reduce((acc, s) => acc + s.duracaoReal / 60, 0)

  return (
    <div className="flex flex-col min-h-screen">
      <Header titulo="Dashboard" subtitulo={`${diasNomes[diaSemana]}, ${hoje.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long' })}`} />

      <div className="p-4 lg:p-6 space-y-6 flex-1">
        {/* Saudação */}
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-2xl font-black text-white">
              {saudacao()}, {usuario?.nome?.split(' ')[0] || 'Atleta'} 👋
            </h2>
            <p className="text-white/40 mt-1 text-sm">
              {usuario?.diasConsecutivos
                ? `🔥 ${usuario.diasConsecutivos} dias consecutivos! Continue assim.`
                : 'Vamos começar sua jornada hoje!'}
            </p>
          </div>
          <div className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500/10 border border-amber-500/20">
            <Flame size={16} className="text-amber-400" />
            <span className="text-amber-300 font-bold text-sm">{usuario?.diasConsecutivos || 0} dias</span>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Horas Estudadas"
            value={`${(usuario?.estatisticas?.totalHorasEstudadas || 0).toFixed(0)}h`}
            subtitle="total acumulado"
            icon={<BookOpen size={20} />}
            color="blue"
            trend={{ value: 12, label: 'esta semana' }}
          />
          <StatCard
            title="Treinos Feitos"
            value={usuario?.estatisticas?.totalTreinosCompletos || 0}
            subtitle="total completos"
            icon={<Dumbbell size={20} />}
            color="emerald"
            trend={{ value: 8, label: 'este mês' }}
          />
          <StatCard
            title="Sequência"
            value={`${usuario?.diasConsecutivos || 0}d`}
            subtitle="dias consecutivos"
            icon={<Flame size={20} />}
            color="amber"
          />
          <StatCard
            title="Calorias"
            value={`${((usuario?.estatisticas?.totalCaloriasQueimadas || 0) / 1000).toFixed(1)}k`}
            subtitle="kcal queimadas"
            icon={<Zap size={20} />}
            color="pink"
          />
        </div>

        {/* Gráfico + Atividades Hoje */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Gráfico */}
          <Card className="lg:col-span-2" glow>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Evolução da Semana</CardTitle>
                <div className="flex items-center gap-3 text-xs">
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-0.5 bg-violet-400 rounded" />
                    <span className="text-white/40">Estudo</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-0.5 bg-emerald-400 rounded" />
                    <span className="text-white/40">Treino</span>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={horasData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="estudoGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#a78bfa" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#a78bfa" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="treinoGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#34d399" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#34d399" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="dia" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 12 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="horas" name="Estudo" stroke="#a78bfa" strokeWidth={2} fill="url(#estudoGrad)" />
                  <Area type="monotone" dataKey="treino" name="Treino" stroke="#34d399" strokeWidth={2} fill="url(#treinoGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Agenda Hoje */}
          <Card glow>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar size={16} className="text-violet-400" />
                Hoje
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {estudosHoje.length === 0 && !treinoHoje ? (
                <div className="text-center py-4">
                  <p className="text-white/30 text-sm">Nenhuma atividade hoje</p>
                  <Button variant="outline" size="sm" className="mt-3">
                    Adicionar
                  </Button>
                </div>
              ) : (
                <>
                  {treinoHoje && (
                    <div className="flex items-start gap-3 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                      <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center shrink-0">
                        <Dumbbell size={14} className="text-emerald-400" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-white truncate">{treinoHoje.nome}</p>
                        <p className="text-xs text-emerald-400">{formatarDuracao(treinoHoje.duracaoEstimada)}</p>
                      </div>
                      <Button size="icon-sm" variant="ghost" className="shrink-0 ml-auto">
                        <Play size={12} className="text-emerald-400" />
                      </Button>
                    </div>
                  )}
                  {estudosHoje.slice(0, 3).map((r) => (
                    <div key={r.id} className="flex items-start gap-3 p-3 rounded-xl bg-blue-500/10 border border-blue-500/20">
                      <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center shrink-0" style={{ backgroundColor: r.cor + '20' }}>
                        <BookOpen size={14} className="text-blue-400" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-white truncate">{r.materia}</p>
                        <p className="text-xs text-blue-400">{r.horario} · {formatarDuracao(r.duracao)}</p>
                      </div>
                    </div>
                  ))}
                </>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Metas + Conquistas Recentes */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Meta Semanal */}
          <Card glow>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target size={16} className="text-violet-400" />
                Meta Semanal
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <BookOpen size={14} className="text-blue-400" />
                    <span className="text-sm text-white/70">Horas de estudo</span>
                  </div>
                  <span className="text-sm font-bold text-white">8 / 20h</span>
                </div>
                <Progress value={8} max={20} color="blue" showLabel size="md" />
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Dumbbell size={14} className="text-emerald-400" />
                    <span className="text-sm text-white/70">Treinos completos</span>
                  </div>
                  <span className="text-sm font-bold text-white">2 / 4</span>
                </div>
                <Progress value={2} max={4} color="emerald" showLabel size="md" />
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Flame size={14} className="text-amber-400" />
                    <span className="text-sm text-white/70">Dias ativos</span>
                  </div>
                  <span className="text-sm font-bold text-white">3 / 5</span>
                </div>
                <Progress value={3} max={5} color="amber" showLabel size="md" />
              </div>
            </CardContent>
          </Card>

          {/* Próximas Conquistas */}
          <Card glow>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy size={16} className="text-amber-400" />
                Próximas Conquistas
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { emoji: '🔥', titulo: 'Semana Perfeita', desc: '7 dias seguidos', progresso: 5, total: 7 },
                { emoji: '📚', titulo: '10 Horas de Foco', desc: 'Horas acumuladas', progresso: 8, total: 10 },
                { emoji: '💪', titulo: 'Atleta Dedicado', desc: '10 treinos completos', progresso: 7, total: 10 },
              ].map((c) => (
                <div key={c.titulo} className="flex items-center gap-3 p-3 rounded-xl bg-white/3 hover:bg-white/5 transition-colors">
                  <div className="text-2xl shrink-0">{c.emoji}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-sm font-semibold text-white">{c.titulo}</p>
                      <span className="text-xs text-white/40">{c.progresso}/{c.total}</span>
                    </div>
                    <Progress value={c.progresso} max={c.total} color="amber" size="sm" />
                    <p className="text-xs text-white/30 mt-1">{c.desc}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
