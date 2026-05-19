export { cn } from './cn'

export function calcularIMC(peso: number, altura: number): number {
  const alturaM = altura / 100
  return Math.round((peso / (alturaM * alturaM)) * 10) / 10
}

export function classificarIMC(imc: number): string {
  if (imc < 18.5) return 'Abaixo do peso'
  if (imc < 25) return 'Peso normal'
  if (imc < 30) return 'Sobrepeso'
  if (imc < 35) return 'Obesidade grau I'
  if (imc < 40) return 'Obesidade grau II'
  return 'Obesidade grau III'
}

export function formatarDuracao(minutos: number): string {
  if (minutos < 60) return `${minutos}min`
  const horas = Math.floor(minutos / 60)
  const mins = minutos % 60
  return mins > 0 ? `${horas}h ${mins}min` : `${horas}h`
}

export function formatarData(data: string | Date): string {
  const d = typeof data === 'string' ? new Date(data) : data
  return d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' })
}

export function formatarHorario(data: string | Date): string {
  const d = typeof data === 'string' ? new Date(data) : data
  return d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
}

export function diasSemanaNomes(): Record<string, string> {
  return {
    segunda: 'Segunda',
    terca: 'Terça',
    quarta: 'Quarta',
    quinta: 'Quinta',
    sexta: 'Sexta',
    sabado: 'Sábado',
    domingo: 'Domingo',
  }
}

export function prioridadeLabel(p: string): string {
  const map: Record<string, string> = { baixa: 'Baixa', media: 'Média', alta: 'Alta' }
  return map[p] || p
}

export function tipoEstudoLabel(t: string): string {
  const map: Record<string, string> = {
    revisao: 'Revisão',
    exercicios: 'Exercícios',
    leitura: 'Leitura',
    pratica: 'Prática',
    simulado: 'Simulado',
    prova: 'Prova',
    projeto: 'Projeto',
  }
  return map[t] || t
}

export function objetivoLabel(o: string): string {
  const map: Record<string, string> = {
    emagrecimento: 'Emagrecimento',
    hipertrofia: 'Hipertrofia',
    resistencia: 'Resistência',
    corrida: 'Corrida',
    condicionamento: 'Condicionamento',
    definicao_muscular: 'Definição Muscular',
    reabilitacao: 'Reabilitação',
    saude_geral: 'Saúde Geral',
    performance_esportiva: 'Performance Esportiva',
  }
  return map[o] || o
}

export function nivelLabel(n: string): string {
  const map: Record<string, string> = {
    iniciante: 'Iniciante',
    intermediario: 'Intermediário',
    avancado: 'Avançado',
  }
  return map[n] || n
}

export function gerarId(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36)
}

export function calcularStreakAtual(datas: string[]): number {
  if (!datas.length) return 0
  const ordenadas = [...datas].sort((a, b) => new Date(b).getTime() - new Date(a).getTime())
  let streak = 0
  let dataAtual = new Date()
  dataAtual.setHours(0, 0, 0, 0)

  for (const dataStr of ordenadas) {
    const data = new Date(dataStr)
    data.setHours(0, 0, 0, 0)
    const diffDias = Math.round((dataAtual.getTime() - data.getTime()) / (1000 * 60 * 60 * 24))
    if (diffDias === streak) streak++
    else if (diffDias > streak) break
  }
  return streak
}

export function percentualProgresso(atual: number, total: number): number {
  if (total === 0) return 0
  return Math.min(100, Math.round((atual / total) * 100))
}

export const CORES_MATERIA = [
  '#6366f1', '#8b5cf6', '#ec4899', '#f43f5e',
  '#f97316', '#eab308', '#22c55e', '#14b8a6',
  '#06b6d4', '#3b82f6', '#84cc16', '#a855f7',
]

export const CORES_PRIORIDADE: Record<string, string> = {
  baixa: '#22c55e',
  media: '#eab308',
  alta: '#ef4444',
}
