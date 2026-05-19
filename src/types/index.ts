// ============================================================
// TIPOS GLOBAIS DA PLATAFORMA STUDYFIT PRO
// ============================================================

// ---------- USUÁRIO ----------
export interface Usuario {
  id: string
  nome: string
  username: string
  email: string
  fotoPerfil?: string
  dataNascimento?: string
  sexo?: 'masculino' | 'feminino' | 'outro' | 'prefiro_nao_dizer'
  pais?: string
  telefone?: string
  idade?: number
  altura?: number
  peso?: number
  imc?: number
  objetivos: ObjetivoFitness[]
  nivel: NivelFisico
  historicoTreinos: string[]
  historicoEstudos: string[]
  estatisticas: EstatisticasUsuario
  configuracoes: ConfiguracoesUsuario
  conquistas: string[]
  diasConsecutivos: number
  criadoEm: string
  atualizadoEm: string
}

export type NivelFisico = 'iniciante' | 'intermediario' | 'avancado'

export type ObjetivoFitness =
  | 'emagrecimento'
  | 'hipertrofia'
  | 'resistencia'
  | 'corrida'
  | 'condicionamento'
  | 'definicao_muscular'
  | 'reabilitacao'
  | 'saude_geral'
  | 'performance_esportiva'

export interface EstatisticasUsuario {
  totalHorasEstudadas: number
  totalTreinosCompletos: number
  sequenciaEstudos: number
  sequenciaTreinos: number
  pesoInicial?: number
  pesoAtual?: number
  melhorSeries: Record<string, number>
  totalCaloriasQueimadas: number
  tempoTotalTreinado: number
}

export interface ConfiguracoesUsuario {
  tema: 'dark' | 'light' | 'system'
  idioma: 'pt-BR' | 'en-US' | 'es-ES'
  notificacoes: ConfiguracaoNotificacoes
  privacidade: ConfiguracaoPrivacidade
}

export interface ConfiguracaoNotificacoes {
  lembreteEstudo: boolean
  lembreteTreino: boolean
  motivacional: boolean
  antecedencia: 15 | 30 | 60
}

export interface ConfiguracaoPrivacidade {
  perfilPublico: boolean
  mostrarEstatisticas: boolean
  mostrarConquistas: boolean
}

// ---------- ESTUDOS ----------
export interface RotaEstudo {
  id: string
  usuarioId: string
  materia: string
  descricao?: string
  diasSemana: DiaSemana[]
  horario: string
  duracao: number
  prioridade: Prioridade
  tipoEstudo: TipoEstudo
  cor: string
  lembrete: boolean
  status: 'ativo' | 'pausado' | 'concluido'
  progresso: number
  criadoEm: string
  atualizadoEm: string
}

export type DiaSemana = 'segunda' | 'terca' | 'quarta' | 'quinta' | 'sexta' | 'sabado' | 'domingo'

export type Prioridade = 'baixa' | 'media' | 'alta'

export type TipoEstudo =
  | 'revisao'
  | 'exercicios'
  | 'leitura'
  | 'pratica'
  | 'simulado'
  | 'prova'
  | 'projeto'

export interface SessaoEstudo {
  id: string
  rotaEstudoId: string
  usuarioId: string
  dataHora: string
  duracaoReal: number
  duracaoPlaneada: number
  completa: boolean
  notas?: string
  humor?: 'otimo' | 'bom' | 'regular' | 'ruim'
}

export interface MetaEstudo {
  id: string
  usuarioId: string
  titulo: string
  descricao?: string
  horasSemanais: number
  dataLimite?: string
  status: 'ativa' | 'concluida' | 'cancelada'
  progresso: number
}

// ---------- TREINOS ----------
export interface PerfilFitness {
  id: string
  usuarioId: string
  altura: number
  peso: number
  imc: number
  nivel: NivelFisico
  objetivos: ObjetivoFitness[]
  diasDisponiveis: DiaSemana[]
  tempoDisponivel: number
  horariosPreferidos: string[]
  restricoes: RestricaoFisica[]
  local: LocalTreino
  equipamentos: Equipamento[]
  criadoEm: string
  atualizadoEm: string
}

export type LocalTreino = 'academia' | 'casa' | 'ar_livre'

export type Equipamento =
  | 'halteres'
  | 'barra'
  | 'esteira'
  | 'bicicleta'
  | 'banco'
  | 'faixas'
  | 'peso_corporal'
  | 'cabo'
  | 'kettlebell'
  | 'outros'

export interface RestricaoFisica {
  tipo: 'lesao' | 'restricao_medica' | 'problema_articular' | 'exercicio_proibido' | 'doenca'
  descricao: string
  regiaoCorpo?: string
}

export interface PlanoTreino {
  id: string
  usuarioId: string
  nome: string
  descricao?: string
  objetivo: ObjetivoFitness
  nivel: NivelFisico
  semanas: number
  semanaAtual: number
  diasTreino: DiaPlanoTreino[]
  ativo: boolean
  criadoEm: string
  atualizadoEm: string
  evidenciaCientifica?: EvidenciaCientifica[]
}

export interface DiaPlanoTreino {
  diaSemana: DiaSemana
  nome: string
  gruposMusculares: string[]
  exercicios: Exercicio[]
  cardio?: CardioConfig
  duracaoEstimada: number
}

export interface Exercicio {
  id: string
  nome: string
  grupoMuscular: string
  series: number
  repeticoes: string
  cargaSugerida?: string
  descanso: number
  instrucoes: string
  videoUrl?: string
  dificuldade: 'facil' | 'moderado' | 'dificil'
  equipamento: Equipamento[]
  variacoes?: string[]
}

export interface CardioConfig {
  tipo: string
  duracao: number
  intensidade: 'leve' | 'moderada' | 'alta' | 'hiit'
  instrucoes?: string
}

export interface SessaoTreino {
  id: string
  usuarioId: string
  planoTreinoId: string
  diaTreinoNome: string
  dataHora: string
  duracaoReal: number
  duracaoPlaneada: number
  completa: boolean
  fadiga?: 1 | 2 | 3 | 4 | 5
  humor?: 'excelente' | 'bom' | 'regular' | 'ruim'
  exerciciosCompletos: ExercicioCompleto[]
  notas?: string
}

export interface ExercicioCompleto {
  exercicioId: string
  series: SerieCompleta[]
  completo: boolean
}

export interface SerieCompleta {
  numero: number
  repeticoes: number
  carga: number
  completa: boolean
}

export interface EvidenciaCientifica {
  titulo: string
  autores: string[]
  ano: number
  fonte: string
  resumo: string
  aplicacaoPratica: string
  url?: string
}

// ---------- NUTRIÇÃO / iFOOD ----------
export interface RegistroAlimentar {
  id: string
  usuarioId: string
  data: string
  refeicoes: Refeicao[]
  totalCalorias: number
  totalProteinas: number
  totalCarboidratos: number
  totalGorduras: number
}

export interface Refeicao {
  id: string
  nome: 'cafe_manha' | 'lanche_manha' | 'almoco' | 'lanche_tarde' | 'jantar' | 'ceia'
  horario: string
  itens: ItemAlimentar[]
}

export interface ItemAlimentar {
  id: string
  nome: string
  quantidade: number
  unidade: string
  calorias: number
  proteinas: number
  carboidratos: number
  gorduras: number
  fonte?: 'ifood' | 'manual' | 'taco'
  restaurante?: string
}

export interface ProdutoIfood {
  id: string
  nome: string
  descricao?: string
  preco: number
  imagem?: string
  restaurante: string
  categoria: string
  informacaoNutricional?: InformacaoNutricional
}

export interface InformacaoNutricional {
  porcao: string
  calorias: number
  proteinas: number
  carboidratos: number
  gorduras: number
  fibras?: number
  sodio?: number
}

// ---------- CONQUISTAS ----------
export interface Conquista {
  id: string
  titulo: string
  descricao: string
  icone: string
  tipo: 'estudo' | 'treino' | 'nutricao' | 'sequencia' | 'especial'
  criterio: string
  pontos: number
  desbloqueada: boolean
  dataDesbloqueio?: string
}

// ---------- NOTIFICAÇÕES ----------
export interface Notificacao {
  id: string
  usuarioId: string
  titulo: string
  mensagem: string
  tipo: 'estudo' | 'treino' | 'motivacional' | 'meta' | 'conquista'
  lida: boolean
  criadaEm: string
}

// ---------- UI STATE ----------
export interface FiltroEstudo {
  prioridade?: Prioridade
  tipoEstudo?: TipoEstudo
  status?: 'ativo' | 'pausado' | 'concluido'
  diaSemana?: DiaSemana
}

export interface FiltreTreino {
  objetivo?: ObjetivoFitness
  nivel?: NivelFisico
  local?: LocalTreino
  duracaoMax?: number
}

export type ViewMode = 'grid' | 'list' | 'calendar'
