'use client'

import { useEffect, useRef, useState } from 'react'
import { Play, Pause, RotateCcw, Coffee, Brain } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { useAppStore } from '@/stores/appStore'
import { toast } from 'sonner'

const CONFIGS = {
  foco: { duracao: 25 * 60, label: 'Foco', cor: 'violet' as const },
  pausa_curta: { duracao: 5 * 60, label: 'Pausa Curta', cor: 'emerald' as const },
  pausa_longa: { duracao: 15 * 60, label: 'Pausa Longa', cor: 'blue' as const },
}

export function Pomodoro() {
  const { pomodoroAtivo, pomodoroTempo, pomodoroFase, setPomodoroAtivo, setPomodoroTempo, setPomodoroFase } = useAppStore()
  const [ciclos, setCiclos] = useState(0)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const config = CONFIGS[pomodoroFase]
  const totalTempo = config.duracao

  useEffect(() => {
    if (pomodoroAtivo) {
      intervalRef.current = setInterval(() => {
        const novoTempo = pomodoroTempo - 1
        if (novoTempo <= 0) {
          setPomodoroAtivo(false)
          if (pomodoroFase === 'foco') {
            const novosCiclos = ciclos + 1
            setCiclos(novosCiclos)
            if (novosCiclos % 4 === 0) {
              setPomodoroFase('pausa_longa')
              setPomodoroTempo(CONFIGS.pausa_longa.duracao)
              toast.success('🎉 Pausa longa merecida! 15 minutos.')
            } else {
              setPomodoroFase('pausa_curta')
              setPomodoroTempo(CONFIGS.pausa_curta.duracao)
              toast.success('☕ Hora da pausa! 5 minutos.')
            }
          } else {
            setPomodoroFase('foco')
            setPomodoroTempo(CONFIGS.foco.duracao)
            toast.success('🧠 Vamos focar! 25 minutos.')
          }
        } else {
          setPomodoroTempo(novoTempo)
        }
      }, 1000)
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current)
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current) }
  }, [pomodoroAtivo, pomodoroFase, pomodoroTempo, ciclos])

  function reset() {
    setPomodoroAtivo(false)
    setPomodoroTempo(config.duracao)
  }

  function mudarFase(fase: typeof pomodoroFase) {
    setPomodoroAtivo(false)
    setPomodoroFase(fase)
    setPomodoroTempo(CONFIGS[fase].duracao)
  }

  const minutos = Math.floor(pomodoroTempo / 60)
  const segundos = pomodoroTempo % 60
  const progresso = ((totalTempo - pomodoroTempo) / totalTempo) * 100

  return (
    <Card className="overflow-hidden">
      {/* Progresso bar no topo */}
      <Progress value={progresso} max={100} color={config.cor} size="sm" className="rounded-none" />

      <CardContent className="p-6">
        {/* Fases */}
        <div className="flex gap-2 mb-6">
          {Object.entries(CONFIGS).map(([fase, cfg]) => (
            <button
              key={fase}
              onClick={() => mudarFase(fase as typeof pomodoroFase)}
              className={`flex-1 py-2 rounded-xl text-xs font-semibold transition-all ${
                pomodoroFase === fase
                  ? 'bg-violet-500/20 text-violet-300 border border-violet-500/30'
                  : 'text-white/30 hover:text-white/60 hover:bg-white/5'
              }`}
            >
              {cfg.label}
            </button>
          ))}
        </div>

        {/* Timer */}
        <div className="text-center mb-6">
          <div className={`inline-flex items-center justify-center w-40 h-40 rounded-full border-4 ${
            pomodoroFase === 'foco' ? 'border-violet-500/30' : pomodoroFase === 'pausa_curta' ? 'border-emerald-500/30' : 'border-blue-500/30'
          } bg-white/3 mb-4`}>
            <div>
              <p className="text-5xl font-black text-white font-mono tracking-tight">
                {String(minutos).padStart(2, '0')}:{String(segundos).padStart(2, '0')}
              </p>
              <p className="text-xs text-white/40 text-center mt-1">{config.label}</p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-1 mb-1">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full transition-all ${
                  i < ciclos % 4 ? 'bg-violet-400 scale-110' : 'bg-white/15'
                }`}
              />
            ))}
          </div>
          <p className="text-xs text-white/30">{ciclos} ciclo{ciclos !== 1 ? 's' : ''} completo{ciclos !== 1 ? 's' : ''}</p>
        </div>

        {/* Controles */}
        <div className="flex items-center justify-center gap-3">
          <Button variant="outline" size="icon" onClick={reset}>
            <RotateCcw size={16} />
          </Button>
          <Button
            size="lg"
            className={`px-10 font-bold ${pomodoroAtivo ? 'bg-red-500/20 text-red-300 border-red-500/30 hover:bg-red-500/30' : 'bg-gradient-to-r from-violet-600 to-pink-600 hover:opacity-90 border-0'}`}
            onClick={() => setPomodoroAtivo(!pomodoroAtivo)}
          >
            {pomodoroAtivo ? <><Pause size={16} /> Pausar</> : <><Play size={16} /> {pomodoroTempo === totalTempo ? 'Iniciar' : 'Continuar'}</>}
          </Button>
          {pomodoroFase === 'foco' ? <Brain size={20} className="text-violet-400" /> : <Coffee size={20} className="text-emerald-400" />}
        </div>
      </CardContent>
    </Card>
  )
}
