'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { BookOpen, Dumbbell, Target, ArrowRight, Check, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAppStore } from '@/stores/appStore'
import { toast } from 'sonner'
import type { ObjetivoFitness } from '@/types'

const OBJETIVOS: { value: ObjetivoFitness; label: string; emoji: string }[] = [
  { value: 'hipertrofia', label: 'Ganhar Músculo', emoji: '💪' },
  { value: 'emagrecimento', label: 'Perder Peso', emoji: '🔥' },
  { value: 'resistencia', label: 'Resistência', emoji: '🏃' },
  { value: 'saude_geral', label: 'Saúde Geral', emoji: '❤️' },
  { value: 'condicionamento', label: 'Condicionamento', emoji: '⚡' },
  { value: 'definicao_muscular', label: 'Definição', emoji: '✂️' },
]

export default function OnboardingPage() {
  const router = useRouter()
  const { usuario, setUsuario } = useAppStore()
  const [step, setStep] = useState(1)
  const [objetivos, setObjetivos] = useState<ObjetivoFitness[]>([])
  const [foco, setFoco] = useState<'estudo' | 'treino' | 'ambos'>('ambos')

  function toggleObjetivo(o: ObjetivoFitness) {
    setObjetivos((prev) =>
      prev.includes(o) ? prev.filter((x) => x !== o) : [...prev, o].slice(0, 3)
    )
  }

  function finalizar() {
    if (usuario) {
      setUsuario({ ...usuario, objetivos })
    }
    toast.success('Tudo pronto! Vamos começar 🚀')
    router.push('/dashboard')
  }

  return (
    <div className="min-h-screen bg-[#080812] flex items-center justify-center px-4">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-violet-600/8 rounded-full blur-3xl" />
      </div>

      <div className="relative w-full max-w-lg animate-fade-in">
        {/* Logo */}
        <div className="text-center mb-10">
          <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-violet-500 to-pink-600 flex items-center justify-center shadow-xl shadow-violet-500/30">
            <Zap size={26} className="text-white" />
          </div>
          <h1 className="text-3xl font-black text-white mb-2">
            Olá, {usuario?.nome?.split(' ')[0]}! 👋
          </h1>
          <p className="text-white/40">Vamos personalizar sua experiência</p>
        </div>

        {/* Steps */}
        <div className="flex gap-2 mb-8">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${
                s <= step ? 'bg-gradient-to-r from-violet-500 to-pink-500' : 'bg-white/10'
              }`}
            />
          ))}
        </div>

        <div className="p-8 rounded-2xl border border-white/10 bg-white/4 backdrop-blur-sm">
          {step === 1 && (
            <div className="space-y-6 animate-fade-in">
              <div className="text-center">
                <p className="text-3xl mb-2">🎯</p>
                <h2 className="text-xl font-black text-white mb-1">Qual é seu foco principal?</h2>
                <p className="text-white/40 text-sm">Você pode usar tudo, mas qual é sua prioridade?</p>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { value: 'estudo', label: 'Estudar', icon: BookOpen, color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/30' },
                  { value: 'treino', label: 'Treinar', icon: Dumbbell, color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/30' },
                  { value: 'ambos', label: 'Ambos', icon: Target, color: 'text-violet-400', bg: 'bg-violet-500/10', border: 'border-violet-500/30' },
                ].map((o) => (
                  <button
                    key={o.value}
                    onClick={() => setFoco(o.value as any)}
                    className={`p-5 rounded-2xl border text-center transition-all ${
                      foco === o.value
                        ? `${o.bg} ${o.border} scale-105`
                        : 'bg-white/3 border-white/5 hover:bg-white/5'
                    }`}
                  >
                    <o.icon size={28} className={`mx-auto mb-2 ${foco === o.value ? o.color : 'text-white/30'}`} />
                    <p className="text-sm font-bold text-white">{o.label}</p>
                  </button>
                ))}
              </div>
              <Button onClick={() => setStep(2)} className="w-full bg-gradient-to-r from-violet-600 to-pink-600 border-0 font-bold gap-2" size="lg">
                Continuar <ArrowRight size={16} />
              </Button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6 animate-fade-in">
              <div className="text-center">
                <p className="text-3xl mb-2">💪</p>
                <h2 className="text-xl font-black text-white mb-1">Seus objetivos fitness</h2>
                <p className="text-white/40 text-sm">Escolha até 3 objetivos</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {OBJETIVOS.map((o) => (
                  <button
                    key={o.value}
                    onClick={() => toggleObjetivo(o.value)}
                    className={`p-4 rounded-xl border text-left transition-all flex items-center gap-3 ${
                      objetivos.includes(o.value)
                        ? 'bg-violet-500/20 border-violet-500/30'
                        : 'bg-white/3 border-white/5 hover:bg-white/5'
                    }`}
                  >
                    <span className="text-2xl">{o.emoji}</span>
                    <div>
                      <p className="text-sm font-bold text-white">{o.label}</p>
                    </div>
                    {objetivos.includes(o.value) && (
                      <Check size={14} className="ml-auto text-violet-400" />
                    )}
                  </button>
                ))}
              </div>
              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setStep(1)} className="flex-1">Voltar</Button>
                <Button onClick={() => setStep(3)} className="flex-1 bg-gradient-to-r from-violet-600 to-pink-600 border-0 font-bold gap-2">
                  Continuar <ArrowRight size={16} />
                </Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6 animate-fade-in text-center">
              <div>
                <div className="w-20 h-20 mx-auto mb-4 rounded-3xl bg-gradient-to-br from-emerald-500/20 to-teal-500/20 border border-emerald-500/20 flex items-center justify-center">
                  <Check size={36} className="text-emerald-400" />
                </div>
                <h2 className="text-2xl font-black text-white mb-2">Tudo pronto!</h2>
                <p className="text-white/40 text-sm leading-relaxed">
                  Sua conta está configurada. Você pode personalizar tudo nas configurações quando quiser.
                </p>
              </div>
              <div className="space-y-2.5 text-left p-4 rounded-xl bg-white/5 border border-white/5">
                {[
                  '✅ Perfil criado com sucesso',
                  '📚 Módulo de estudos pronto',
                  '💪 Módulo de treinos pronto',
                  '🍽️ Nutrição com iFood disponível',
                  '🏆 Sistema de conquistas ativado',
                ].map((item) => (
                  <p key={item} className="text-sm text-white/70">{item}</p>
                ))}
              </div>
              <Button onClick={finalizar} className="w-full bg-gradient-to-r from-violet-600 to-pink-600 border-0 font-bold gap-2" size="lg">
                <Zap size={18} />
                Entrar na plataforma
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
