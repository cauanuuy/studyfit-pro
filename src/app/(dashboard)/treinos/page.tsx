'use client'

import { useState, useEffect } from 'react'
import { Dumbbell, Plus, Play, Clock, Flame, Target, ChevronRight, Info, CheckCircle, RotateCcw, TrendingUp, Award } from 'lucide-react'
import { Header } from '@/components/shared/header'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { StatCard } from '@/components/ui/stat-card'
import { Modal } from '@/components/ui/modal'
import { Select } from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { useAppStore } from '@/stores/appStore'
import { formatarDuracao, diasSemanaNomes, nivelLabel, objetivoLabel, gerarId, calcularIMC } from '@/lib/utils'
import { gerarPlanoHipertrofia, gerarPlanoEmagrecimento } from '@/lib/data/planosTreino'
import { toast } from 'sonner'
import type { ObjetivoFitness, NivelFisico, LocalTreino, Equipamento, PerfilFitness, PlanoTreino } from '@/types'

const DIAS_LABELS = diasSemanaNomes()

export default function TreinosPage() {
  const { planoTreino, setPlanoTreino, setPerfilFitness, perfilFitness, sessoesTreino, usuario } = useAppStore()
  const [modalOnboarding, setModalOnboarding] = useState(false)
  useEffect(() => { setModalOnboarding(!perfilFitness) }, [perfilFitness])
  const [modalExercicio, setModalExercicio] = useState<any>(null)
  const [step, setStep] = useState(1)
  const totalSteps = 4

  // Form onboarding
  const [peso, setPeso] = useState('')
  const [altura, setAltura] = useState('')
  const [nivel, setNivel] = useState<NivelFisico>('iniciante')
  const [objetivo, setObjetivo] = useState<ObjetivoFitness>('hipertrofia')
  const [diasDisponiveis, setDiasDisponiveis] = useState(3)
  const [local, setLocal] = useState<LocalTreino>('academia')
  const [equipamentos, setEquipamentos] = useState<Equipamento[]>(['halteres', 'barra', 'banco'])
  const [restricoes, setRestricoes] = useState('')

  const hoje = new Date()
  const diaSemana = ['domingo', 'segunda', 'terca', 'quarta', 'quinta', 'sexta', 'sabado'][hoje.getDay()] as any
  const treinoHoje = planoTreino?.diasTreino.find((d) => d.diaSemana === diaSemana)

  function gerarPlano() {
    const p = peso ? parseFloat(peso) : 70
    const h = altura ? parseFloat(altura) : 170

    const perfil: PerfilFitness = {
      id: gerarId(),
      usuarioId: usuario?.id || '',
      altura: h,
      peso: p,
      imc: calcularIMC(p, h),
      nivel,
      objetivos: [objetivo],
      diasDisponiveis: [],
      tempoDisponivel: 60,
      horariosPreferidos: [],
      restricoes: restricoes ? [{ tipo: 'restricao_medica', descricao: restricoes }] : [],
      local,
      equipamentos,
      criadoEm: new Date().toISOString(),
      atualizadoEm: new Date().toISOString(),
    }
    setPerfilFitness(perfil)

    const dadosPlano = objetivo === 'hipertrofia' || objetivo === 'definicao_muscular'
      ? gerarPlanoHipertrofia(diasDisponiveis)
      : gerarPlanoEmagrecimento(diasDisponiveis)

    const plano: PlanoTreino = {
      id: gerarId(),
      usuarioId: usuario?.id || '',
      semanaAtual: 1,
      ativo: true,
      nivel,
      criadoEm: new Date().toISOString(),
      atualizadoEm: new Date().toISOString(),
      ...dadosPlano,
    } as PlanoTreino

    setPlanoTreino(plano)
    setModalOnboarding(false)
    toast.success('Plano de treino gerado com IA! 💪')
  }

  const totalTreinos = sessoesTreino.filter((s) => s.completa).length
  const semana = sessoesTreino.filter((s) => {
    const data = new Date(s.dataHora)
    const diff = (hoje.getTime() - data.getTime()) / (1000 * 60 * 60 * 24)
    return diff <= 7 && s.completa
  }).length

  return (
    <div className="flex flex-col min-h-screen">
      <Header titulo="Treinos" subtitulo="Seu personal trainer com IA" />

      <div className="p-4 lg:p-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Treinos Totais" value={totalTreinos} subtitle="completos" icon={<Dumbbell size={18} />} color="emerald" />
          <StatCard title="Esta Semana" value={semana} subtitle="treinos" icon={<Flame size={18} />} color="amber" />
          <StatCard title="Plano Atual" value={`Sem. ${planoTreino?.semanaAtual || 1}`} subtitle={planoTreino?.nome || 'Sem plano'} icon={<Target size={18} />} color="violet" />
          <StatCard title="Tempo Total" value={formatarDuracao(sessoesTreino.reduce((a, s) => a + s.duracaoReal, 0))} subtitle="treinado" icon={<Clock size={18} />} color="blue" />
        </div>

        {!planoTreino ? (
          /* CTA para criar plano */
          <Card className="p-12 text-center" glow>
            <div className="w-20 h-20 mx-auto mb-6 rounded-3xl bg-gradient-to-br from-emerald-500/20 to-teal-500/20 border border-emerald-500/20 flex items-center justify-center">
              <Dumbbell size={36} className="text-emerald-400" />
            </div>
            <h2 className="text-2xl font-black text-white mb-3">Crie seu plano personalizado</h2>
            <p className="text-white/40 max-w-md mx-auto mb-8 text-sm leading-relaxed">
              Nossa IA vai gerar um plano baseado em evidências científicas reais, adaptado ao seu objetivo e disponibilidade.
            </p>
            <Button onClick={() => setModalOnboarding(true)} className="bg-gradient-to-r from-emerald-600 to-teal-600 border-0 gap-2 font-bold" size="lg">
              <Dumbbell size={18} />
              Criar Plano com IA
            </Button>
          </Card>
        ) : (
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Treino de Hoje */}
            <div className="xl:col-span-2 space-y-4">
              {treinoHoje ? (
                <Card glow>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-lg">{treinoHoje.nome}</CardTitle>
                        <p className="text-sm text-white/40 mt-0.5">
                          {treinoHoje.gruposMusculares.join(' · ')} · {formatarDuracao(treinoHoje.duracaoEstimada)}
                        </p>
                      </div>
                      <Button className="bg-gradient-to-r from-emerald-600 to-teal-600 border-0 gap-2">
                        <Play size={14} />
                        Iniciar
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {treinoHoje.exercicios.map((ex, i) => (
                        <div
                          key={ex.id}
                          className="flex items-center gap-3 p-3.5 rounded-xl bg-white/3 hover:bg-white/6 transition-colors cursor-pointer group"
                          onClick={() => setModalExercicio(ex)}
                        >
                          <div className="w-8 h-8 rounded-lg bg-emerald-500/15 flex items-center justify-center shrink-0 text-sm font-bold text-emerald-400">
                            {i + 1}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-white">{ex.nome}</p>
                            <p className="text-xs text-white/40">
                              {ex.series}x{ex.repeticoes} · {ex.descanso}s descanso
                              {ex.cargaSugerida && ` · ${ex.cargaSugerida}`}
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge variant="secondary" className="text-[10px]">{ex.grupoMuscular}</Badge>
                            <ChevronRight size={14} className="text-white/20 group-hover:text-white/50 transition-colors" />
                          </div>
                        </div>
                      ))}

                      {treinoHoje.cardio && (
                        <div className="flex items-center gap-3 p-3.5 rounded-xl bg-orange-500/10 border border-orange-500/20">
                          <div className="w-8 h-8 rounded-lg bg-orange-500/20 flex items-center justify-center shrink-0">
                            <Flame size={14} className="text-orange-400" />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-white">{treinoHoje.cardio.tipo}</p>
                            <p className="text-xs text-orange-400">
                              {formatarDuracao(treinoHoje.cardio.duracao)} · {treinoHoje.cardio.intensidade}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <Card className="p-10 text-center" glow>
                  <p className="text-3xl mb-3">🛌</p>
                  <p className="text-white/50 font-medium">Hoje é dia de descanso</p>
                  <p className="text-white/30 text-sm mt-1">Recuperação é parte do treino!</p>
                </Card>
              )}

              {/* Plano semanal resumo */}
              <Card glow>
                <CardHeader>
                  <CardTitle className="text-base">Plano Semanal</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-7 gap-1.5">
                    {['segunda', 'terca', 'quarta', 'quinta', 'sexta', 'sabado', 'domingo'].map((dia) => {
                      const treinoDia = planoTreino.diasTreino.find((d) => d.diaSemana === dia)
                      const isHoje = dia === diaSemana
                      return (
                        <div
                          key={dia}
                          className={`rounded-xl p-2 text-center transition-all ${
                            isHoje ? 'bg-violet-500/20 border border-violet-500/30' :
                            treinoDia ? 'bg-emerald-500/10 border border-emerald-500/20' :
                            'bg-white/3 border border-white/5'
                          }`}
                        >
                          <p className={`text-[10px] font-bold mb-1 ${isHoje ? 'text-violet-400' : 'text-white/40'}`}>
                            {DIAS_LABELS[dia]?.slice(0, 3)}
                          </p>
                          {treinoDia ? (
                            <Dumbbell size={12} className={`mx-auto ${isHoje ? 'text-violet-400' : 'text-emerald-400'}`} />
                          ) : (
                            <div className="w-3 h-0.5 bg-white/10 mx-auto mt-1.5 rounded" />
                          )}
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar: Info do plano + Evidências */}
            <div className="space-y-4">
              <Card glow>
                <CardHeader>
                  <CardTitle className="text-base">Seu Plano</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm font-bold text-white">{planoTreino.nome}</p>
                    <p className="text-xs text-white/40 mt-0.5">{planoTreino.descricao}</p>
                  </div>
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-white/40">Objetivo</span>
                      <span className="text-white font-medium">{objetivoLabel(planoTreino.objetivo)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/40">Nível</span>
                      <span className="text-white font-medium">{nivelLabel(planoTreino.nivel)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/40">Duração</span>
                      <span className="text-white font-medium">{planoTreino.semanas} semanas</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/40">Semana atual</span>
                      <span className="text-violet-400 font-bold">{planoTreino.semanaAtual} / {planoTreino.semanas}</span>
                    </div>
                  </div>
                  <Progress value={planoTreino.semanaAtual} max={planoTreino.semanas} color="violet" showLabel size="sm" />
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1 text-xs gap-1" onClick={() => setModalOnboarding(true)}>
                      <RotateCcw size={12} />
                      Novo plano
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Evidências Científicas */}
              {planoTreino.evidenciaCientifica && planoTreino.evidenciaCientifica.length > 0 && (
                <Card glow>
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <Award size={14} className="text-amber-400" />
                      Evidência Científica
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {planoTreino.evidenciaCientifica.slice(0, 1).map((ev, i) => (
                      <div key={i} className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs space-y-1.5">
                        <p className="font-bold text-amber-300 leading-tight">{ev.titulo}</p>
                        <p className="text-white/50">{ev.autores.join(', ')} · {ev.ano}</p>
                        <p className="text-white/40 leading-relaxed">{ev.resumo}</p>
                        <p className="text-amber-300/70 font-medium">💡 {ev.aplicacaoPratica}</p>
                        {ev.url && (
                          <a href={ev.url} target="_blank" rel="noopener noreferrer" className="text-violet-400 hover:underline block">
                            Ver estudo →
                          </a>
                        )}
                      </div>
                    ))}
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Modal Onboarding Fitness */}
      <Modal
        open={modalOnboarding}
        onClose={() => perfilFitness ? setModalOnboarding(false) : null}
        title="Criar Plano com IA"
        description="Responda algumas perguntas para gerar seu plano personalizado"
        size="md"
      >
        <div className="space-y-5">
          {/* Steps indicator */}
          <div className="flex gap-1.5 mb-6">
            {Array.from({ length: totalSteps }).map((_, i) => (
              <div
                key={i}
                className={`h-1 flex-1 rounded-full transition-all ${i < step ? 'bg-gradient-to-r from-violet-500 to-pink-500' : 'bg-white/10'}`}
              />
            ))}
          </div>

          {step === 1 && (
            <div className="space-y-4 animate-fade-in">
              <h3 className="font-bold text-white">Dados físicos</h3>
              <div className="grid grid-cols-2 gap-4">
                <Input label="Peso (kg)" type="number" placeholder="70" value={peso} onChange={(e) => setPeso(e.target.value)} />
                <Input label="Altura (cm)" type="number" placeholder="170" value={altura} onChange={(e) => setAltura(e.target.value)} />
              </div>
              <Select
                label="Nível de condicionamento"
                value={nivel}
                onChange={(e) => setNivel(e.target.value as NivelFisico)}
                options={[
                  { value: 'iniciante', label: '🌱 Iniciante (< 6 meses)' },
                  { value: 'intermediario', label: '💪 Intermediário (6m - 2 anos)' },
                  { value: 'avancado', label: '🔥 Avançado (> 2 anos)' },
                ]}
              />
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4 animate-fade-in">
              <h3 className="font-bold text-white">Objetivo principal</h3>
              <div className="grid grid-cols-2 gap-2">
                {([
                  { value: 'hipertrofia', label: '💪 Hipertrofia', desc: 'Ganhar músculo' },
                  { value: 'emagrecimento', label: '🔥 Emagrecer', desc: 'Perder gordura' },
                  { value: 'resistencia', label: '🏃 Resistência', desc: 'Aguento mais' },
                  { value: 'condicionamento', label: '⚡ Condicionamento', desc: 'Forma física geral' },
                  { value: 'definicao_muscular', label: '✂️ Definição', desc: 'Ficar definido' },
                  { value: 'saude_geral', label: '❤️ Saúde Geral', desc: 'Bem-estar' },
                ] as const).map((o) => (
                  <button
                    key={o.value}
                    type="button"
                    onClick={() => setObjetivo(o.value)}
                    className={`p-3 rounded-xl text-left transition-all ${
                      objetivo === o.value
                        ? 'bg-violet-500/20 border border-violet-500/30'
                        : 'bg-white/3 border border-white/5 hover:bg-white/8'
                    }`}
                  >
                    <p className="text-sm font-bold text-white">{o.label}</p>
                    <p className="text-xs text-white/40">{o.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4 animate-fade-in">
              <h3 className="font-bold text-white">Disponibilidade</h3>
              <div className="space-y-2">
                <label className="text-sm text-white/70">Dias por semana: <span className="text-violet-400 font-bold">{diasDisponiveis}</span></label>
                <input
                  type="range"
                  min={2}
                  max={6}
                  value={diasDisponiveis}
                  onChange={(e) => setDiasDisponiveis(parseInt(e.target.value))}
                  className="w-full accent-violet-500"
                />
                <div className="flex justify-between text-xs text-white/30">
                  <span>2 dias</span>
                  <span>6 dias</span>
                </div>
              </div>
              <Select
                label="Local de treino"
                value={local}
                onChange={(e) => setLocal(e.target.value as LocalTreino)}
                options={[
                  { value: 'academia', label: '🏋️ Academia' },
                  { value: 'casa', label: '🏠 Casa' },
                  { value: 'ar_livre', label: '🌳 Ar Livre' },
                ]}
              />
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4 animate-fade-in">
              <h3 className="font-bold text-white">Limitações (opcional)</h3>
              <Input
                label="Lesões ou restrições médicas"
                placeholder="Ex: problema no joelho, hérnia de disco..."
                value={restricoes}
                onChange={(e) => setRestricoes(e.target.value)}
              />
              <div className="p-4 rounded-xl bg-violet-500/10 border border-violet-500/20 text-sm space-y-1.5">
                <p className="font-bold text-violet-300">✅ Seu plano vai incluir:</p>
                <p className="text-white/60">• {diasDisponiveis} treinos/semana</p>
                <p className="text-white/60">• Objetivo: {objetivoLabel(objetivo)}</p>
                <p className="text-white/60">• Local: {local === 'academia' ? 'Academia' : local === 'casa' ? 'Casa' : 'Ar livre'}</p>
                <p className="text-white/60">• Nível: {nivelLabel(nivel)}</p>
                <p className="text-white/60">• Baseado em estudos científicos reais</p>
              </div>
            </div>
          )}

          <div className="flex gap-3">
            {step > 1 && (
              <Button variant="outline" onClick={() => setStep(step - 1)} className="flex-1">Voltar</Button>
            )}
            {step < totalSteps ? (
              <Button onClick={() => setStep(step + 1)} className="flex-1 bg-gradient-to-r from-violet-600 to-pink-600 border-0">
                Continuar
              </Button>
            ) : (
              <Button
                onClick={gerarPlano}
                className="flex-1 bg-gradient-to-r from-emerald-600 to-teal-600 border-0 font-bold gap-2"
              >
                <Dumbbell size={16} />
                Gerar Plano com IA
              </Button>
            )}
          </div>
        </div>
      </Modal>

      {/* Modal detalhe exercício */}
      {modalExercicio && (
        <Modal
          open={!!modalExercicio}
          onClose={() => setModalExercicio(null)}
          title={modalExercicio.nome}
          description={modalExercicio.grupoMuscular}
          size="md"
        >
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-3">
              <div className="text-center p-3 rounded-xl bg-white/5">
                <p className="text-2xl font-black text-white">{modalExercicio.series}</p>
                <p className="text-xs text-white/40">Séries</p>
              </div>
              <div className="text-center p-3 rounded-xl bg-white/5">
                <p className="text-lg font-black text-white">{modalExercicio.repeticoes}</p>
                <p className="text-xs text-white/40">Reps</p>
              </div>
              <div className="text-center p-3 rounded-xl bg-white/5">
                <p className="text-2xl font-black text-white">{modalExercicio.descanso}s</p>
                <p className="text-xs text-white/40">Descanso</p>
              </div>
            </div>

            {modalExercicio.cargaSugerida && (
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-sm">
                <span className="text-amber-300 font-medium">💪 Carga sugerida: </span>
                <span className="text-white/70">{modalExercicio.cargaSugerida}</span>
              </div>
            )}

            <div>
              <p className="text-sm font-semibold text-white/70 mb-2">Execução correta:</p>
              <p className="text-sm text-white/60 leading-relaxed">{modalExercicio.instrucoes}</p>
            </div>

            {modalExercicio.videoUrl && (
              <a
                href={modalExercicio.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-300 text-sm font-medium hover:bg-red-500/20 transition-colors"
              >
                <Play size={14} />
                Ver demonstração no YouTube
              </a>
            )}

            <Badge variant={modalExercicio.dificuldade === 'facil' ? 'success' : modalExercicio.dificuldade === 'moderado' ? 'warning' : 'destructive'}>
              Dificuldade: {modalExercicio.dificuldade}
            </Badge>
          </div>
        </Modal>
      )}
    </div>
  )
}
