'use client'

import { useEffect } from 'react'
import { Trophy, Star, Lock } from 'lucide-react'
import { Header } from '@/components/shared/header'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { StatCard } from '@/components/ui/stat-card'
import { useAppStore } from '@/stores/appStore'
import { CONQUISTAS_PADRAO } from '@/lib/data/conquistasData'

export default function ConquistasPage() {
  const { conquistas, setConquistas } = useAppStore()

  useEffect(() => {
    if (conquistas.length === 0) {
      setConquistas(CONQUISTAS_PADRAO)
    }
  }, [])

  const lista = conquistas.length > 0 ? conquistas : CONQUISTAS_PADRAO
  const desbloqueadas = lista.filter((c) => c.desbloqueada)
  const totalPontos = desbloqueadas.reduce((a, c) => a + c.pontos, 0)

  const porTipo = {
    estudo: lista.filter((c) => c.tipo === 'estudo'),
    treino: lista.filter((c) => c.tipo === 'treino'),
    nutricao: lista.filter((c) => c.tipo === 'nutricao'),
    sequencia: lista.filter((c) => c.tipo === 'sequencia'),
    especial: lista.filter((c) => c.tipo === 'especial'),
  }

  const categorias = [
    { key: 'estudo', label: '📚 Estudos', cor: 'blue' },
    { key: 'treino', label: '💪 Treinos', cor: 'emerald' },
    { key: 'sequencia', label: '🔥 Sequências', cor: 'amber' },
    { key: 'nutricao', label: '🥗 Nutrição', cor: 'orange' },
    { key: 'especial', label: '⭐ Especiais', cor: 'pink' },
  ] as const

  return (
    <div className="flex flex-col min-h-screen">
      <Header titulo="Conquistas" subtitulo="Suas medalhas e recompensas" />

      <div className="p-4 lg:p-6 space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Conquistadas" value={desbloqueadas.length} subtitle={`de ${lista.length}`} icon={<Trophy size={18} />} color="amber" />
          <StatCard title="Pontos XP" value={totalPontos} subtitle="acumulados" icon={<Star size={18} />} color="violet" />
          <StatCard title="Taxa" value={`${Math.round((desbloqueadas.length / lista.length) * 100)}%`} subtitle="completado" icon={<Trophy size={18} />} color="emerald" />
          <StatCard title="Especiais" value={lista.filter((c) => c.tipo === 'especial' && c.desbloqueada).length} subtitle={`de ${porTipo.especial.length}`} icon={<Star size={18} />} color="pink" />
        </div>

        {/* Progresso geral */}
        <Card glow>
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="font-bold text-white">Progresso Geral</h3>
                <p className="text-sm text-white/40">{desbloqueadas.length} de {lista.length} conquistas</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-black bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">{totalPontos} XP</p>
                <p className="text-xs text-white/30">pontos totais</p>
              </div>
            </div>
            <Progress value={desbloqueadas.length} max={lista.length} color="amber" size="lg" showLabel />
          </CardContent>
        </Card>

        {/* Por categoria */}
        {categorias.map(({ key, label }) => {
          const items = porTipo[key]
          if (!items.length) return null
          return (
            <Card key={key} glow>
              <CardHeader>
                <CardTitle className="text-base">{label}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {items.map((c) => (
                    <div
                      key={c.id}
                      className={`relative p-4 rounded-xl border transition-all ${
                        c.desbloqueada
                          ? 'bg-gradient-to-br from-amber-500/10 to-orange-500/10 border-amber-500/20'
                          : 'bg-white/3 border-white/5 opacity-50'
                      }`}
                    >
                      {!c.desbloqueada && (
                        <div className="absolute inset-0 flex items-center justify-center rounded-xl bg-black/20">
                          <Lock size={20} className="text-white/30" />
                        </div>
                      )}
                      <div className="flex items-start gap-3">
                        <div className={`text-3xl ${c.desbloqueada ? '' : 'grayscale'}`}>{c.icone}</div>
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-white">{c.titulo}</p>
                          <p className="text-xs text-white/40 mt-0.5 leading-relaxed">{c.descricao}</p>
                          <div className="flex items-center justify-between mt-2">
                            <Badge variant={c.desbloqueada ? 'success' : 'secondary'} className="text-[10px]">
                              {c.desbloqueada ? '✓ Desbloqueada' : 'Bloqueada'}
                            </Badge>
                            <span className="text-xs font-bold text-amber-400">{c.pontos} XP</span>
                          </div>
                          {c.dataDesbloqueio && (
                            <p className="text-[10px] text-white/25 mt-1">
                              {new Date(c.dataDesbloqueio).toLocaleDateString('pt-BR')}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
