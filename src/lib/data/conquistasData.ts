import type { Conquista } from '@/types'

export const CONQUISTAS_PADRAO: Conquista[] = [
  { id: 'primeiro_estudo', titulo: 'Primeiro Passo', descricao: 'Completou sua primeira sessão de estudo', icone: '📚', tipo: 'estudo', criterio: 'sessoes_estudo >= 1', pontos: 10, desbloqueada: false },
  { id: 'sequencia_7', titulo: 'Semana Perfeita', descricao: '7 dias consecutivos estudando', icone: '🔥', tipo: 'sequencia', criterio: 'sequencia_estudos >= 7', pontos: 50, desbloqueada: false },
  { id: 'sequencia_30', titulo: 'Mês Dedicado', descricao: '30 dias consecutivos estudando', icone: '⚡', tipo: 'sequencia', criterio: 'sequencia_estudos >= 30', pontos: 200, desbloqueada: false },
  { id: 'horas_10', titulo: '10 Horas de Foco', descricao: 'Acumulou 10 horas de estudo', icone: '⏰', tipo: 'estudo', criterio: 'total_horas >= 10', pontos: 30, desbloqueada: false },
  { id: 'horas_100', titulo: 'Estudante Elite', descricao: 'Acumulou 100 horas de estudo', icone: '🎓', tipo: 'estudo', criterio: 'total_horas >= 100', pontos: 300, desbloqueada: false },
  { id: 'primeiro_treino', titulo: 'Primeiro Treino', descricao: 'Completou o primeiro treino', icone: '💪', tipo: 'treino', criterio: 'sessoes_treino >= 1', pontos: 10, desbloqueada: false },
  { id: 'treino_sequencia_7', titulo: 'Atleta da Semana', descricao: '7 dias consecutivos treinando', icone: '🏃', tipo: 'treino', criterio: 'sequencia_treinos >= 7', pontos: 50, desbloqueada: false },
  { id: 'treino_50', titulo: '50 Treinos', descricao: 'Completou 50 treinos', icone: '🏆', tipo: 'treino', criterio: 'total_treinos >= 50', pontos: 150, desbloqueada: false },
  { id: 'meta_concluida', titulo: 'Objetivo Cumprido', descricao: 'Concluiu uma meta de estudo', icone: '🎯', tipo: 'estudo', criterio: 'metas_concluidas >= 1', pontos: 25, desbloqueada: false },
  { id: 'plano_completo', titulo: 'Plano Perfeito', descricao: 'Completou um plano de treino inteiro', icone: '📋', tipo: 'treino', criterio: 'planos_completos >= 1', pontos: 200, desbloqueada: false },
  { id: 'nutricao_semana', titulo: 'Dieta Consistente', descricao: 'Registrou alimentação por 7 dias seguidos', icone: '🥗', tipo: 'nutricao', criterio: 'registro_nutricao >= 7', pontos: 40, desbloqueada: false },
  { id: 'combo_supremo', titulo: 'Combo Supremo', descricao: 'Estudou E treinou no mesmo dia por 7 dias', icone: '🌟', tipo: 'especial', criterio: 'combo_dias >= 7', pontos: 500, desbloqueada: false },
]
