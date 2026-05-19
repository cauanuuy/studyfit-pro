'use client'

import Link from 'next/link'
import { ArrowRight, Zap, BookOpen, Dumbbell, Brain, Trophy, TrendingUp, Star, ChevronRight, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'

const features = [
  { icon: BookOpen, title: 'Gestão de Estudos', desc: 'Organize matérias, horários e metas com timer Pomodoro integrado e calendário inteligente.', color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20' },
  { icon: Dumbbell, title: 'Treinos com IA', desc: 'Personal trainer que gera planos baseados em evidências científicas reais do PubMed e NIH.', color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20' },
  { icon: Brain, title: 'IA Adaptativa', desc: 'O sistema aprende com você e ajusta planos automaticamente para máxima evolução.', color: 'text-violet-400', bg: 'bg-violet-500/10', border: 'border-violet-500/20' },
  { icon: TrendingUp, title: 'Dashboard Completo', desc: 'Gráficos de evolução, estatísticas detalhadas e insights personalizados em tempo real.', color: 'text-pink-400', bg: 'bg-pink-500/10', border: 'border-pink-500/20' },
  { icon: Trophy, title: 'Conquistas & Metas', desc: 'Gamificação com conquistas, sequências e sistema de recompensas para manter motivação.', color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/20' },
  { icon: Star, title: 'Nutrição com iFood', desc: 'Rastreie calorias e macros usando dados reais do iFood integrado à sua rotina.', color: 'text-orange-400', bg: 'bg-orange-500/10', border: 'border-orange-500/20' },
]

const stats = [
  { value: '10k+', label: 'Usuários Ativos' },
  { value: '500k+', label: 'Treinos Gerados' },
  { value: '98%', label: 'Satisfação' },
  { value: '4.9★', label: 'Avaliação' },
]

const planos = [
  { nome: 'Gratuito', preco: 'R$ 0', periodo: 'para sempre', cor: 'border-white/10', items: ['5 matérias de estudo', 'Plano de treino básico', 'Dashboard simples', 'Conquistas básicas'] },
  { nome: 'Pro', preco: 'R$ 29', periodo: '/mês', cor: 'border-violet-500/40', destaque: true, items: ['Estudos ilimitados', 'IA adaptativa completa', 'Nutrição com iFood', 'Dashboard avançado', 'Suporte prioritário', 'Sem anúncios'] },
  { nome: 'Elite', preco: 'R$ 49', periodo: '/mês', cor: 'border-pink-500/30', items: ['Tudo do Pro', 'Planos de dieta', 'Análise biomecânica', 'Coach virtual 24h', 'Integração Smartwatch'] },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#080812] text-white overflow-x-hidden">
      {/* Efeitos de fundo */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-600/8 rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-pink-600/6 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-blue-600/6 rounded-full blur-3xl" />
      </div>

      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 h-16 bg-[#080812]/80 backdrop-blur-md border-b border-white/5">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-500 to-pink-600 flex items-center justify-center shadow-lg shadow-violet-500/30">
            <Zap size={15} className="text-white" />
          </div>
          <span className="font-black text-white text-xl tracking-tight">StudyFit</span>
          <span className="text-[9px] font-black bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent uppercase tracking-widest -mt-1">PRO</span>
        </div>
        <div className="hidden sm:flex items-center gap-6 text-sm text-white/50">
          <a href="#features" className="hover:text-white transition-colors">Recursos</a>
          <a href="#planos" className="hover:text-white transition-colors">Planos</a>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/login">
            <Button variant="ghost" size="sm">Entrar</Button>
          </Link>
          <Link href="/cadastro">
            <Button size="sm" className="bg-gradient-to-r from-violet-600 to-pink-600 hover:opacity-90 text-white border-0">
              Começar Grátis
            </Button>
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-32 pb-24 px-6 text-center">
        <div className="max-w-5xl mx-auto animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-sm font-medium mb-10">
            <div className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />
            <span>Plataforma #1 de Estudos + Treinos com IA no Brasil</span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.05] mb-6 tracking-tight">
            Estude mais.
            <br />
            Treine melhor.
            <br />
            <span className="bg-gradient-to-r from-violet-400 via-pink-400 to-orange-400 bg-clip-text text-transparent">
              Com Inteligência Artificial.
            </span>
          </h1>

          <p className="text-xl text-white/50 max-w-2xl mx-auto mb-12 leading-relaxed">
            A plataforma premium que une estudos, treinos e nutrição. IA adaptativa,
            evidências científicas reais e experiência visual imersiva.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/cadastro">
              <Button size="xl" className="gap-3 font-bold bg-gradient-to-r from-violet-600 to-pink-600 hover:opacity-90 text-white shadow-2xl shadow-violet-500/30 border-0 text-lg px-10">
                Começar Gratuitamente
                <ArrowRight size={20} />
              </Button>
            </Link>
            <Link href="/login">
              <Button size="xl" variant="outline" className="gap-2 text-base">
                Já tenho conta
                <ChevronRight size={16} />
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 mt-20 max-w-2xl mx-auto">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-3xl font-black bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent">
                  {s.value}
                </p>
                <p className="text-sm text-white/40 mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-white mb-4">Tudo que você precisa</h2>
            <p className="text-white/40 text-lg max-w-xl mx-auto">
              Uma plataforma completa desenvolvida para sua evolução contínua
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <div
                key={f.title}
                className={`p-6 rounded-2xl border ${f.border} ${f.bg} hover:scale-[1.02] transition-all duration-300 cursor-default`}
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className={`w-12 h-12 rounded-xl ${f.bg} border ${f.border} flex items-center justify-center mb-5`}>
                  <f.icon size={22} className={f.color} />
                </div>
                <h3 className="font-bold text-white text-lg mb-2">{f.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Planos */}
      <section id="planos" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-white mb-4">Planos para todos</h2>
            <p className="text-white/40 text-lg">Comece grátis, evolua quando quiser</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {planos.map((p) => (
              <div
                key={p.nome}
                className={`p-7 rounded-2xl border ${p.cor} ${p.destaque ? 'bg-gradient-to-b from-violet-500/10 to-pink-500/10 scale-105' : 'bg-white/3'} relative transition-all`}
              >
                {p.destaque && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-violet-500 to-pink-500 rounded-full text-xs font-bold text-white whitespace-nowrap">
                    Mais Popular
                  </div>
                )}
                <h3 className="font-bold text-white text-xl mb-1">{p.nome}</h3>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-4xl font-black text-white">{p.preco}</span>
                  <span className="text-white/40 text-sm">{p.periodo}</span>
                </div>
                <div className="space-y-3 mb-8">
                  {p.items.map((item) => (
                    <div key={item} className="flex items-center gap-2.5 text-sm text-white/70">
                      <Check size={14} className="text-emerald-400 shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>
                <Link href="/cadastro" className="block">
                  <Button
                    className={`w-full ${p.destaque ? 'bg-gradient-to-r from-violet-600 to-pink-600 hover:opacity-90 border-0' : ''}`}
                    variant={p.destaque ? 'default' : 'outline'}
                  >
                    Começar agora
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-24 px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <div className="p-12 rounded-3xl bg-gradient-to-br from-violet-600/20 via-pink-600/10 to-orange-600/10 border border-violet-500/20">
            <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-violet-500 to-pink-600 flex items-center justify-center shadow-xl shadow-violet-500/30">
              <Zap size={28} className="text-white" />
            </div>
            <h2 className="text-4xl font-black text-white mb-4">Pronto para evoluir?</h2>
            <p className="text-white/50 mb-8 text-lg">
              Junte-se a mais de 10.000 pessoas que já transformaram sua rotina.
            </p>
            <Link href="/cadastro">
              <Button size="xl" className="gap-3 font-bold bg-gradient-to-r from-violet-600 to-pink-600 hover:opacity-90 text-white shadow-2xl shadow-violet-500/30 border-0">
                Criar Conta Gratuita
                <ArrowRight size={20} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <footer className="py-8 px-6 border-t border-white/5 text-center text-white/20 text-sm">
        © 2026 StudyFit Pro · Todos os direitos reservados
      </footer>
    </div>
  )
}
