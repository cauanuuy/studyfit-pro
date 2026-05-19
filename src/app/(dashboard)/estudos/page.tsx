'use client'

import { useState } from 'react'
import { Plus, BookOpen, Clock, Edit2, Trash2, MoreVertical, Filter, Search, CheckCircle, Circle, Play, TrendingUp, Target } from 'lucide-react'
import { Header } from '@/components/shared/header'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { StatCard } from '@/components/ui/stat-card'
import { Input } from '@/components/ui/input'
import { Pomodoro } from '@/components/estudos/Pomodoro'
import { ModalNovaRotina } from '@/components/estudos/ModalNovaRotina'
import { useAppStore } from '@/stores/appStore'
import { formatarDuracao, tipoEstudoLabel, diasSemanaNomes, CORES_PRIORIDADE } from '@/lib/utils'
import { toast } from 'sonner'
import type { RotaEstudo } from '@/types'

const DIAS_LABELS = diasSemanaNomes()

export default function EstudosPage() {
  const { rotasEstudo, removeRotaEstudo, updateRotaEstudo, sessoeEstudo } = useAppStore()
  const [modalAberto, setModalAberto] = useState(false)
  const [editando, setEditando] = useState<RotaEstudo | null>(null)
  const [busca, setBusca] = useState('')
  const [filtroStatus, setFiltroStatus] = useState<'todos' | 'ativo' | 'pausado'>('todos')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

  const rotasFiltradas = rotasEstudo.filter((r) => {
    const matchBusca = r.materia.toLowerCase().includes(busca.toLowerCase())
    const matchStatus = filtroStatus === 'todos' || r.status === filtroStatus
    return matchBusca && matchStatus
  })

  const totalHoras = sessoeEstudo.reduce((acc, s) => acc + s.duracaoReal / 60, 0)
  const hoje = new Date()
  const diaSemana = ['domingo', 'segunda', 'terca', 'quarta', 'quinta', 'sexta', 'sabado'][hoje.getDay()] as any
  const estudosHoje = rotasEstudo.filter((r) => r.status === 'ativo' && r.diasSemana.includes(diaSemana))

  function handleEditar(rotina: RotaEstudo) {
    setEditando(rotina)
    setModalAberto(true)
  }

  function handleExcluir(id: string) {
    removeRotaEstudo(id)
    toast.success('Rotina removida')
  }

  function handleToggleStatus(rotina: RotaEstudo) {
    const novoStatus = rotina.status === 'ativo' ? 'pausado' : 'ativo'
    updateRotaEstudo(rotina.id, { status: novoStatus })
    toast.success(novoStatus === 'ativo' ? 'Rotina ativada!' : 'Rotina pausada')
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header titulo="Estudos" subtitulo="Gerencie suas rotinas de estudo" />

      <div className="p-4 lg:p-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Matérias" value={rotasEstudo.filter((r) => r.status === 'ativo').length} subtitle="ativas" icon={<BookOpen size={18} />} color="blue" />
          <StatCard title="Horas Hoje" value={`${estudosHoje.reduce((a, r) => a + r.duracao, 0) / 60}h`} subtitle={`${estudosHoje.length} sessões`} icon={<Clock size={18} />} color="violet" />
          <StatCard title="Horas Total" value={`${totalHoras.toFixed(0)}h`} subtitle="acumuladas" icon={<TrendingUp size={18} />} color="pink" />
          <StatCard title="Concluídas" value={`${sessoeEstudo.filter((s) => s.completa).length}`} subtitle="sessões" icon={<Target size={18} />} color="emerald" />
        </div>

        {/* Layout principal */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Lista de rotinas */}
          <div className="xl:col-span-2 space-y-4">
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
                <input
                  type="text"
                  placeholder="Buscar matéria..."
                  value={busca}
                  onChange={(e) => setBusca(e.target.value)}
                  className="w-full h-10 pl-9 pr-4 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-violet-500/50"
                />
              </div>
              <div className="flex gap-2">
                {(['todos', 'ativo', 'pausado'] as const).map((s) => (
                  <button
                    key={s}
                    onClick={() => setFiltroStatus(s)}
                    className={`px-3 py-2 rounded-xl text-xs font-semibold transition-all capitalize ${
                      filtroStatus === s ? 'bg-violet-500/20 text-violet-300' : 'bg-white/5 text-white/40 hover:text-white'
                    }`}
                  >
                    {s === 'todos' ? 'Todos' : s === 'ativo' ? 'Ativos' : 'Pausados'}
                  </button>
                ))}
              </div>
              <Button onClick={() => { setEditando(null); setModalAberto(true) }} className="bg-gradient-to-r from-violet-600 to-pink-600 border-0 gap-2 shrink-0">
                <Plus size={16} />
                <span className="hidden sm:inline">Nova Rotina</span>
              </Button>
            </div>

            {/* Cards de rotinas */}
            {rotasFiltradas.length === 0 ? (
              <Card className="p-12 text-center">
                <BookOpen size={48} className="mx-auto text-white/10 mb-4" />
                <p className="text-white/30 font-medium">Nenhuma rotina encontrada</p>
                <p className="text-white/20 text-sm mt-1">Crie sua primeira rotina de estudo</p>
                <Button onClick={() => setModalAberto(true)} className="mt-4 bg-gradient-to-r from-violet-600 to-pink-600 border-0" size="sm">
                  <Plus size={14} className="mr-2" />
                  Criar agora
                </Button>
              </Card>
            ) : (
              <div className="space-y-3">
                {rotasFiltradas.map((rotina) => (
                  <Card key={rotina.id} className={`overflow-hidden transition-all hover:border-white/20 ${rotina.status === 'pausado' ? 'opacity-60' : ''}`} glow>
                    <div className="flex">
                      {/* Barra de cor */}
                      <div className="w-1 shrink-0 rounded-l-2xl" style={{ backgroundColor: rotina.cor }} />

                      <div className="flex-1 p-4">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <div className="flex items-center gap-2 flex-wrap mb-1">
                              <h3 className="font-bold text-white truncate">{rotina.materia}</h3>
                              <Badge variant={rotina.prioridade as any}>{rotina.prioridade}</Badge>
                              <Badge variant="secondary">{tipoEstudoLabel(rotina.tipoEstudo)}</Badge>
                            </div>
                            {rotina.descricao && (
                              <p className="text-xs text-white/40 mb-2 truncate">{rotina.descricao}</p>
                            )}
                            <div className="flex items-center gap-3 text-xs text-white/40 flex-wrap">
                              <span className="flex items-center gap-1">
                                <Clock size={12} />
                                {rotina.horario} · {formatarDuracao(rotina.duracao)}
                              </span>
                              <div className="flex gap-1">
                                {rotina.diasSemana.map((d) => (
                                  <span key={d} className="px-1.5 py-0.5 rounded bg-white/5 font-medium">
                                    {DIAS_LABELS[d]?.slice(0, 3)}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>

                          {/* Ações */}
                          <div className="flex items-center gap-1 shrink-0">
                            <Button
                              variant="ghost"
                              size="icon-sm"
                              onClick={() => handleToggleStatus(rotina)}
                              className={rotina.status === 'ativo' ? 'text-emerald-400' : 'text-white/30'}
                            >
                              {rotina.status === 'ativo' ? <CheckCircle size={14} /> : <Circle size={14} />}
                            </Button>
                            <Button variant="ghost" size="icon-sm" onClick={() => handleEditar(rotina)}>
                              <Edit2 size={14} />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon-sm"
                              onClick={() => handleExcluir(rotina.id)}
                              className="hover:text-red-400"
                            >
                              <Trash2 size={14} />
                            </Button>
                          </div>
                        </div>

                        {/* Progresso */}
                        {rotina.progresso > 0 && (
                          <div className="mt-3">
                            <Progress value={rotina.progresso} max={100} size="sm" showLabel />
                          </div>
                        )}
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {/* Sidebar direita: Pomodoro + Hoje */}
          <div className="space-y-4">
            <Pomodoro />

            {/* Estudos de hoje */}
            <Card glow>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <BookOpen size={15} className="text-blue-400" />
                  Hoje
                  {estudosHoje.length > 0 && (
                    <span className="ml-auto text-xs text-white/30">{estudosHoje.length} sessão{estudosHoje.length > 1 ? 'ões' : ''}</span>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {estudosHoje.length === 0 ? (
                  <p className="text-sm text-white/30 text-center py-4">Nenhum estudo planejado para hoje</p>
                ) : (
                  <div className="space-y-2">
                    {estudosHoje.map((r) => (
                      <div key={r.id} className="flex items-center gap-3 p-2.5 rounded-xl bg-white/3 hover:bg-white/5 transition-colors">
                        <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: r.cor }} />
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold text-white truncate">{r.materia}</p>
                          <p className="text-xs text-white/40">{r.horario} · {formatarDuracao(r.duracao)}</p>
                        </div>
                        <Button variant="ghost" size="icon-sm">
                          <Play size={12} className="text-violet-400" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <ModalNovaRotina
        open={modalAberto}
        onClose={() => { setModalAberto(false); setEditando(null) }}
        editando={editando}
      />
    </div>
  )
}
