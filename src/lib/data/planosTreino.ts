import type { PlanoTreino, EvidenciaCientifica } from '@/types'
import { EXERCICIOS_BANCO } from './exerciciosData'

const ex = (id: string) => EXERCICIOS_BANCO.find((e) => e.id === id)!

export const EVIDENCIAS_HIPERTROFIA: EvidenciaCientifica[] = [
  {
    titulo: 'Resistance Training Volume Enhances Muscle Hypertrophy',
    autores: ['Schoenfeld, B.J.', 'Contreras, B.', 'Krieger, J.'],
    ano: 2019,
    fonte: 'Journal of Strength and Conditioning Research',
    resumo: 'Maior volume semanal (10-20 séries por grupo muscular) resulta em maiores ganhos de hipertrofia comparado a volumes menores.',
    aplicacaoPratica: 'Progressor volume gradualmente de 10 para 20 séries por semana por grupo muscular.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/30153194/',
  },
  {
    titulo: 'The Effect of Protein Timing on Muscle Strength and Hypertrophy',
    autores: ['Schoenfeld, B.J.', 'Aragon, A.A.', 'Krieger, J.W.'],
    ano: 2013,
    fonte: 'Journal of the International Society of Sports Nutrition',
    resumo: 'A ingestão de proteínas pós-treino (dentro de 2h) favorece a síntese proteica muscular e os ganhos de força.',
    aplicacaoPratica: 'Consuma 20-40g de proteína de alta qualidade até 2 horas após o treino.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/24299050/',
  },
]

export function gerarPlanoHipertrofia(diasDisponiveis: number): Partial<PlanoTreino> {
  if (diasDisponiveis === 3) {
    return {
      nome: 'Hipertrofia — Full Body 3x',
      descricao: 'Treino completo 3x por semana com foco em hipertrofia muscular',
      objetivo: 'hipertrofia',
      semanas: 12,
      diasTreino: [
        {
          diaSemana: 'segunda',
          nome: 'Full Body A',
          gruposMusculares: ['Peito', 'Costas', 'Quadríceps'],
          duracaoEstimada: 60,
          exercicios: [ex('supino_reto'), ex('puxada_frontal'), ex('agachamento'), ex('elevacao_lateral'), ex('rosca_direta')],
        },
        {
          diaSemana: 'quarta',
          nome: 'Full Body B',
          gruposMusculares: ['Costas', 'Ombros', 'Posterior'],
          duracaoEstimada: 60,
          exercicios: [ex('remada_curvada'), ex('desenvolvimento'), ex('stiff'), ex('triceps_testa'), ex('prancha')],
        },
        {
          diaSemana: 'sexta',
          nome: 'Full Body C',
          gruposMusculares: ['Peito', 'Pernas', 'Braços'],
          duracaoEstimada: 65,
          exercicios: [ex('supino_inclinado'), ex('leg_press'), ex('afundo'), ex('rosca_alternada'), ex('mergulho_banco')],
        },
      ],
      evidenciaCientifica: EVIDENCIAS_HIPERTROFIA,
    }
  }

  return {
    nome: 'Hipertrofia — Upper/Lower 4x',
    descricao: 'Divisão upper/lower 4x por semana para máxima hipertrofia',
    objetivo: 'hipertrofia',
    semanas: 12,
    diasTreino: [
      {
        diaSemana: 'segunda',
        nome: 'Upper A — Força',
        gruposMusculares: ['Peito', 'Costas', 'Ombros'],
        duracaoEstimada: 70,
        exercicios: [ex('supino_reto'), ex('remada_curvada'), ex('desenvolvimento'), ex('rosca_direta'), ex('triceps_testa')],
      },
      {
        diaSemana: 'terca',
        nome: 'Lower A — Quadríceps',
        gruposMusculares: ['Quadríceps', 'Glúteos', 'Panturrilha'],
        duracaoEstimada: 65,
        exercicios: [ex('agachamento'), ex('leg_press'), ex('afundo'), ex('prancha')],
      },
      {
        diaSemana: 'quinta',
        nome: 'Upper B — Hipertrofia',
        gruposMusculares: ['Peito', 'Costas', 'Braços'],
        duracaoEstimada: 70,
        exercicios: [ex('supino_inclinado'), ex('puxada_frontal'), ex('elevacao_lateral'), ex('rosca_alternada'), ex('mergulho_banco')],
      },
      {
        diaSemana: 'sexta',
        nome: 'Lower B — Posterior',
        gruposMusculares: ['Posterior', 'Glúteos', 'Abdômen'],
        duracaoEstimada: 65,
        exercicios: [ex('stiff'), ex('leg_press'), ex('afundo'), ex('abdominal'), ex('prancha')],
      },
    ],
    evidenciaCientifica: EVIDENCIAS_HIPERTROFIA,
  }
}

export function gerarPlanoEmagrecimento(diasDisponiveis: number): Partial<PlanoTreino> {
  return {
    nome: 'Emagrecimento — Circuito + HIIT',
    descricao: 'Combinação de treino funcional e cardio HIIT para máxima queima de gordura',
    objetivo: 'emagrecimento',
    semanas: 8,
    diasTreino: [
      {
        diaSemana: 'segunda',
        nome: 'Circuito A',
        gruposMusculares: ['Full Body'],
        duracaoEstimada: 45,
        exercicios: [ex('agachamento'), ex('flexao'), ex('remada_curvada'), ex('prancha'), ex('afundo')],
        cardio: { tipo: 'HIIT', duracao: 15, intensidade: 'hiit', instrucoes: 'Tiros de 30s sprint / 90s caminhada por 15min' },
      },
      {
        diaSemana: 'terca',
        nome: 'Cardio Moderado',
        gruposMusculares: ['Cardio'],
        duracaoEstimada: 40,
        exercicios: [],
        cardio: { tipo: 'Corrida/Esteira', duracao: 40, intensidade: 'moderada', instrucoes: '40min em ritmo moderado, frequência cardíaca entre 65-75%' },
      },
      {
        diaSemana: 'quinta',
        nome: 'Circuito B',
        gruposMusculares: ['Full Body'],
        duracaoEstimada: 50,
        exercicios: [ex('supino_reto'), ex('agachamento'), ex('stiff'), ex('desenvolvimento'), ex('abdominal')],
        cardio: { tipo: 'HIIT', duracao: 15, intensidade: 'hiit' },
      },
      {
        diaSemana: 'sabado',
        nome: 'Cardio Longo',
        gruposMusculares: ['Cardio'],
        duracaoEstimada: 60,
        exercicios: [],
        cardio: { tipo: 'Caminhada/Corrida', duracao: 60, intensidade: 'leve', instrucoes: '60min de caminhada rápida ou corrida leve' },
      },
    ],
  }
}
