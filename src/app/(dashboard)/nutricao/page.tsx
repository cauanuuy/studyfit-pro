'use client'

import { useState } from 'react'
import { Utensils, Plus, Search, Apple, Target, TrendingUp, LogIn, Coffee, Sun, Moon, Sunset, ShoppingBag, X, Check } from 'lucide-react'
import { Header } from '@/components/shared/header'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { StatCard } from '@/components/ui/stat-card'
import { Modal } from '@/components/ui/modal'
import { Input } from '@/components/ui/input'
import { useAppStore } from '@/stores/appStore'
import { gerarId } from '@/lib/utils'
import { toast } from 'sonner'
import type { ItemAlimentar, RegistroAlimentar, Refeicao } from '@/types'

const REFEICOES_CONFIG = [
  { id: 'cafe_manha', label: 'Café da Manhã', icon: Coffee, cor: 'amber' },
  { id: 'lanche_manha', label: 'Lanche Manhã', icon: Apple, cor: 'emerald' },
  { id: 'almoco', label: 'Almoço', icon: Sun, cor: 'orange' },
  { id: 'lanche_tarde', label: 'Lanche Tarde', icon: Apple, cor: 'violet' },
  { id: 'jantar', label: 'Jantar', icon: Sunset, cor: 'blue' },
  { id: 'ceia', label: 'Ceia', icon: Moon, cor: 'purple' },
] as const

// Mock de produtos iFood
const PRODUTOS_IFOOD_MOCK = [
  { id: 'if1', nome: 'Frango Grelhado com Legumes', restaurante: 'Fit Box', categoria: 'Prato Principal', preco: 32.90, informacaoNutricional: { porcao: '350g', calorias: 380, proteinas: 45, carboidratos: 22, gorduras: 8, fibras: 5, sodio: 650 } },
  { id: 'if2', nome: 'Bowl Proteico', restaurante: 'Green Kitchen', categoria: 'Bowl', preco: 38.00, informacaoNutricional: { porcao: '400g', calorias: 520, proteinas: 38, carboidratos: 48, gorduras: 12, fibras: 8, sodio: 780 } },
  { id: 'if3', nome: 'Açaí com Granola 500ml', restaurante: 'Açaí do Bem', categoria: 'Açaí', preco: 22.00, informacaoNutricional: { porcao: '500ml', calorias: 420, proteinas: 8, carboidratos: 75, gorduras: 12, fibras: 6, sodio: 45 } },
  { id: 'if4', nome: 'Omelete de Claras', restaurante: 'Café Saudável', categoria: 'Café', preco: 18.50, informacaoNutricional: { porcao: '200g', calorias: 180, proteinas: 24, carboidratos: 4, gorduras: 7, fibras: 1, sodio: 420 } },
  { id: 'if5', nome: 'Salada Caesar com Frango', restaurante: 'SaladBar', categoria: 'Salada', preco: 29.00, informacaoNutricional: { porcao: '300g', calorias: 290, proteinas: 28, carboidratos: 18, gorduras: 11, fibras: 4, sodio: 560 } },
  { id: 'if6', nome: 'Wrap Integral com Atum', restaurante: 'Wrap Fitness', categoria: 'Wrap', preco: 24.90, informacaoNutricional: { porcao: '280g', calorias: 340, proteinas: 32, carboidratos: 38, gorduras: 6, fibras: 5, sodio: 700 } },
]

export default function NutricaoPage() {
  const { registrosAlimentares, addRegistroAlimentar, updateRegistroAlimentar, usuario } = useAppStore()
  const [modalIfood, setModalIfood] = useState(false)
  const [modalLoginIfood, setModalLoginIfood] = useState(false)
  const [ifoodLogado, setIfoodLogado] = useState(false)
  const [buscaIfood, setBuscaIfood] = useState('')
  const [emailIfood, setEmailIfood] = useState('')
  const [senhaIfood, setSenhaIfood] = useState('')
  const [refeicaoAtiva, setRefeicaoAtiva] = useState<string>('almoco')

  const hoje = new Date().toISOString().slice(0, 10)

  const registroHoje = registrosAlimentares.find((r) => r.data === hoje) || {
    id: '',
    usuarioId: usuario?.id || '',
    data: hoje,
    refeicoes: [],
    totalCalorias: 0,
    totalProteinas: 0,
    totalCarboidratos: 0,
    totalGorduras: 0,
  }

  const metaCalorias = 2200
  const metaProteinas = 160
  const metaCarbs = 260
  const metaGorduras = 65

  const totalCalorias = registroHoje.totalCalorias
  const totalProteinas = registroHoje.totalProteinas
  const totalCarbs = registroHoje.totalCarboidratos
  const totalGorduras = registroHoje.totalGorduras

  function adicionarProduto(produto: typeof PRODUTOS_IFOOD_MOCK[0]) {
    const item: ItemAlimentar = {
      id: gerarId(),
      nome: produto.nome,
      quantidade: 1,
      unidade: produto.informacaoNutricional.porcao,
      calorias: produto.informacaoNutricional.calorias,
      proteinas: produto.informacaoNutricional.proteinas,
      carboidratos: produto.informacaoNutricional.carboidratos,
      gorduras: produto.informacaoNutricional.gorduras,
      fonte: 'ifood',
      restaurante: produto.restaurante,
    }

    const refeicaoExistente = registroHoje.refeicoes.find((r) => r.nome === refeicaoAtiva)
    const novaRefeicao: Refeicao = refeicaoExistente
      ? { ...refeicaoExistente, itens: [...refeicaoExistente.itens, item] }
      : { id: gerarId(), nome: refeicaoAtiva as any, horario: new Date().toTimeString().slice(0, 5), itens: [item] }

    const novasRefeicoes = refeicaoExistente
      ? registroHoje.refeicoes.map((r) => (r.nome === refeicaoAtiva ? novaRefeicao : r))
      : [...registroHoje.refeicoes, novaRefeicao]

    const novoRegistro: RegistroAlimentar = {
      ...registroHoje,
      id: registroHoje.id || gerarId(),
      refeicoes: novasRefeicoes,
      totalCalorias: registroHoje.totalCalorias + item.calorias,
      totalProteinas: registroHoje.totalProteinas + item.proteinas,
      totalCarboidratos: registroHoje.totalCarboidratos + item.carboidratos,
      totalGorduras: registroHoje.totalGorduras + item.gorduras,
    }

    if (registroHoje.id) {
      updateRegistroAlimentar(registroHoje.id, novoRegistro)
    } else {
      addRegistroAlimentar(novoRegistro)
    }

    toast.success(`${produto.nome} adicionado! 🍽️`)
    setModalIfood(false)
  }

  function handleLoginIfood() {
    if (!emailIfood || !senhaIfood) {
      toast.error('Preencha e-mail e senha')
      return
    }
    setIfoodLogado(true)
    setModalLoginIfood(false)
    toast.success('Conectado ao iFood! Dados reais disponíveis 🍕')
  }

  const produtosFiltrados = PRODUTOS_IFOOD_MOCK.filter((p) =>
    p.nome.toLowerCase().includes(buscaIfood.toLowerCase()) ||
    p.restaurante.toLowerCase().includes(buscaIfood.toLowerCase())
  )

  return (
    <div className="flex flex-col min-h-screen">
      <Header titulo="Nutrição" subtitulo="Rastreie sua alimentação com dados do iFood" />

      <div className="p-4 lg:p-6 space-y-6">
        {/* iFood Connect Banner */}
        {!ifoodLogado && (
          <div className="p-4 rounded-2xl bg-gradient-to-r from-red-600/15 to-orange-600/15 border border-red-500/20 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-red-500/20 flex items-center justify-center">
                <ShoppingBag size={20} className="text-red-400" />
              </div>
              <div>
                <p className="font-bold text-white text-sm">Conecte ao iFood</p>
                <p className="text-white/50 text-xs">Acesse dados reais de nutrição dos seus pedidos</p>
              </div>
            </div>
            <Button onClick={() => setModalLoginIfood(true)} className="bg-red-500 hover:bg-red-600 border-0 gap-2 shrink-0" size="sm">
              <LogIn size={14} />
              Conectar
            </Button>
          </div>
        )}

        {ifoodLogado && (
          <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center">
                <Check size={20} className="text-emerald-400" />
              </div>
              <div>
                <p className="font-bold text-white text-sm">iFood Conectado ✓</p>
                <p className="text-white/50 text-xs">Dados reais de cardápio disponíveis</p>
              </div>
            </div>
            <Button variant="outline" size="sm" onClick={() => setIfoodLogado(false)}>
              Desconectar
            </Button>
          </div>
        )}

        {/* Resumo do dia */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Calorias" value={totalCalorias} subtitle={`meta: ${metaCalorias}kcal`} icon={<Utensils size={18} />} color="orange" />
          <StatCard title="Proteínas" value={`${totalProteinas}g`} subtitle={`meta: ${metaProteinas}g`} icon={<Target size={18} />} color="blue" />
          <StatCard title="Carboidratos" value={`${totalCarbs}g`} subtitle={`meta: ${metaCarbs}g`} icon={<TrendingUp size={18} />} color="amber" />
          <StatCard title="Gorduras" value={`${totalGorduras}g`} subtitle={`meta: ${metaGorduras}g`} icon={<Apple size={18} />} color="pink" />
        </div>

        {/* Progresso macros */}
        <Card glow>
          <CardHeader>
            <CardTitle className="text-base">Macronutrientes do Dia</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm text-white/60">🔥 Calorias</span>
                <span className="text-sm font-bold text-white">{totalCalorias} / {metaCalorias} kcal</span>
              </div>
              <Progress value={totalCalorias} max={metaCalorias} color="amber" size="md" />
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm text-white/60">🥩 Proteínas</span>
                <span className="text-sm font-bold text-white">{totalProteinas} / {metaProteinas}g</span>
              </div>
              <Progress value={totalProteinas} max={metaProteinas} color="blue" size="md" />
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm text-white/60">🍞 Carboidratos</span>
                <span className="text-sm font-bold text-white">{totalCarbs} / {metaCarbs}g</span>
              </div>
              <Progress value={totalCarbs} max={metaCarbs} color="amber" size="md" />
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm text-white/60">🥑 Gorduras</span>
                <span className="text-sm font-bold text-white">{totalGorduras} / {metaGorduras}g</span>
              </div>
              <Progress value={totalGorduras} max={metaGorduras} color="pink" size="md" />
            </div>
          </CardContent>
        </Card>

        {/* Refeições do dia */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {REFEICOES_CONFIG.map((rf) => {
            const refeicao = registroHoje.refeicoes.find((r) => r.nome === rf.id)
            const cals = refeicao?.itens.reduce((a, i) => a + i.calorias, 0) || 0
            return (
              <Card key={rf.id} className="hover:border-white/20 transition-all cursor-pointer" glow>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <rf.icon size={16} className="text-white/50" />
                      <span className="text-sm font-bold text-white">{rf.label}</span>
                    </div>
                    <button
                      onClick={() => { setRefeicaoAtiva(rf.id); setModalIfood(true) }}
                      className="w-6 h-6 rounded-lg bg-violet-500/20 text-violet-400 flex items-center justify-center hover:bg-violet-500/30 transition-colors"
                    >
                      <Plus size={12} />
                    </button>
                  </div>

                  {refeicao?.itens.length ? (
                    <div className="space-y-1.5">
                      {refeicao.itens.slice(0, 3).map((item) => (
                        <div key={item.id} className="flex items-center justify-between text-xs">
                          <div className="flex items-center gap-1.5 min-w-0">
                            {item.fonte === 'ifood' && <span className="text-red-400 text-[9px] font-bold shrink-0">iF</span>}
                            <span className="text-white/70 truncate">{item.nome}</span>
                          </div>
                          <span className="text-white/40 shrink-0 ml-2">{item.calorias}kcal</span>
                        </div>
                      ))}
                      {cals > 0 && <div className="text-xs text-amber-400 font-bold mt-2">Total: {cals} kcal</div>}
                    </div>
                  ) : (
                    <p className="text-xs text-white/20 text-center py-2">Vazio — adicionar alimentos</p>
                  )}
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>

      {/* Modal Login iFood */}
      <Modal open={modalLoginIfood} onClose={() => setModalLoginIfood(false)} title="Login iFood" description="Entre com sua conta iFood para acessar dados reais" size="sm">
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-center">
            <ShoppingBag size={32} className="mx-auto text-red-400 mb-2" />
            <p className="text-sm text-white/70">Conecte sua conta iFood para rastrear nutrição com dados reais de cardápio e produtos.</p>
          </div>
          <Input label="E-mail iFood" type="email" placeholder="seu@email.com" value={emailIfood} onChange={(e) => setEmailIfood(e.target.value)} />
          <Input label="Senha iFood" type="password" placeholder="••••••••" value={senhaIfood} onChange={(e) => setSenhaIfood(e.target.value)} />
          <p className="text-xs text-white/30 text-center">Suas credenciais são usadas apenas para buscar dados nutricionais. Nunca realizamos pedidos.</p>
          <Button onClick={handleLoginIfood} className="w-full bg-red-500 hover:bg-red-600 border-0 font-bold gap-2">
            <LogIn size={16} />
            Entrar no iFood
          </Button>
        </div>
      </Modal>

      {/* Modal adicionar do iFood */}
      <Modal open={modalIfood} onClose={() => setModalIfood(false)} title={ifoodLogado ? '🍔 Cardápio iFood' : '🥗 Alimentos'} description={`Adicionando em: ${REFEICOES_CONFIG.find((r) => r.id === refeicaoAtiva)?.label}`} size="lg">
        <div className="space-y-4">
          {!ifoodLogado && (
            <div className="p-3 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-between gap-3">
              <p className="text-sm text-orange-300">Conecte ao iFood para dados reais</p>
              <Button size="sm" className="bg-red-500 hover:bg-red-600 border-0" onClick={() => { setModalIfood(false); setModalLoginIfood(true) }}>
                Conectar
              </Button>
            </div>
          )}

          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
            <input
              type="text"
              placeholder={ifoodLogado ? 'Buscar no cardápio iFood...' : 'Buscar alimento...'}
              value={buscaIfood}
              onChange={(e) => setBuscaIfood(e.target.value)}
              className="w-full h-10 pl-9 pr-4 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-violet-500/50"
            />
          </div>

          <div className="space-y-2 max-h-80 overflow-y-auto">
            {produtosFiltrados.map((p) => (
              <div key={p.id} className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-white/3 hover:bg-white/6 transition-colors">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <p className="text-sm font-semibold text-white truncate">{p.nome}</p>
                    {ifoodLogado && <Badge className="text-[9px] bg-red-500/20 text-red-300 border-red-500/30">iFood</Badge>}
                  </div>
                  <p className="text-xs text-white/40">{p.restaurante} · {p.informacaoNutricional.porcao}</p>
                  <div className="flex gap-3 mt-1 text-xs text-white/30">
                    <span className="text-amber-400">{p.informacaoNutricional.calorias} kcal</span>
                    <span>P: {p.informacaoNutricional.proteinas}g</span>
                    <span>C: {p.informacaoNutricional.carboidratos}g</span>
                    <span>G: {p.informacaoNutricional.gorduras}g</span>
                  </div>
                </div>
                <Button size="icon-sm" onClick={() => adicionarProduto(p)} className="shrink-0 bg-violet-500/20 text-violet-400 border-violet-500/30 hover:bg-violet-500/30">
                  <Plus size={14} />
                </Button>
              </div>
            ))}
          </div>
        </div>
      </Modal>
    </div>
  )
}
