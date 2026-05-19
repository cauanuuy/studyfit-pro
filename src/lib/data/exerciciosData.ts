import type { Exercicio } from '@/types'

export const EXERCICIOS_BANCO: Exercicio[] = [
  // PEITO
  { id: 'supino_reto', nome: 'Supino Reto', grupoMuscular: 'Peito', series: 4, repeticoes: '8-12', cargaSugerida: 'Moderada', descanso: 90, instrucoes: 'Deite no banco, segure a barra na largura dos ombros. Desça controlado até o peito e empurre de volta.', videoUrl: 'https://www.youtube.com/watch?v=rT7DgCr-3pg', dificuldade: 'moderado', equipamento: ['barra', 'banco'] },
  { id: 'supino_inclinado', nome: 'Supino Inclinado', grupoMuscular: 'Peito', series: 3, repeticoes: '10-12', cargaSugerida: 'Moderada', descanso: 90, instrucoes: 'No banco inclinado a 30-45°, foque na porção superior do peitoral.', videoUrl: 'https://www.youtube.com/watch?v=DbFgADa2PL8', dificuldade: 'moderado', equipamento: ['halteres', 'banco'] },
  { id: 'flexao', nome: 'Flexão de Braço', grupoMuscular: 'Peito', series: 3, repeticoes: '10-20', descanso: 60, instrucoes: 'Posição de prancha, mãos na largura dos ombros. Desça até o peito quase tocar o chão.', videoUrl: 'https://www.youtube.com/watch?v=IODxDxX7oi4', dificuldade: 'facil', equipamento: ['peso_corporal'] },

  // COSTAS
  { id: 'remada_curvada', nome: 'Remada Curvada', grupoMuscular: 'Costas', series: 4, repeticoes: '8-12', cargaSugerida: 'Moderada', descanso: 90, instrucoes: 'Incline o tronco a 45°, puxe a barra em direção ao abdômen. Mantenha as costas retas.', videoUrl: 'https://www.youtube.com/watch?v=vT2GjY_Umpw', dificuldade: 'moderado', equipamento: ['barra'] },
  { id: 'puxada_frontal', nome: 'Puxada Frontal', grupoMuscular: 'Costas', series: 4, repeticoes: '8-12', cargaSugerida: 'Moderada', descanso: 90, instrucoes: 'No pulley, puxe a barra até o queixo. Foque em retrair as escápulas.', dificuldade: 'moderado', equipamento: ['cabo'] },
  { id: 'barra_fixa', nome: 'Barra Fixa', grupoMuscular: 'Costas', series: 3, repeticoes: 'Máximo', descanso: 120, instrucoes: 'Pegada supinada ou pronada, suba até o queixo ultrapassar a barra.', videoUrl: 'https://www.youtube.com/watch?v=eGo4IYlbE5g', dificuldade: 'dificil', equipamento: ['peso_corporal'] },

  // PERNAS
  { id: 'agachamento', nome: 'Agachamento Livre', grupoMuscular: 'Quadríceps/Glúteos', series: 4, repeticoes: '8-12', cargaSugerida: 'Moderada/Alta', descanso: 120, instrucoes: 'Pés na largura dos ombros. Desça até a coxa ficar paralela ao chão. Mantenha o peito erguido.', videoUrl: 'https://www.youtube.com/watch?v=ultWZbUMPL8', dificuldade: 'moderado', equipamento: ['barra'] },
  { id: 'leg_press', nome: 'Leg Press', grupoMuscular: 'Quadríceps/Glúteos', series: 4, repeticoes: '10-15', cargaSugerida: 'Alta', descanso: 120, instrucoes: 'Na máquina, pés na plataforma. Desça controlado, joelhos alinhados com os pés.', dificuldade: 'moderado', equipamento: ['outros'] },
  { id: 'stiff', nome: 'Stiff', grupoMuscular: 'Posterior/Glúteos', series: 3, repeticoes: '10-12', cargaSugerida: 'Moderada', descanso: 90, instrucoes: 'Halteres ou barra. Incline o tronco com as pernas quase estendidas. Sinta o alongamento dos isquiotibiais.', dificuldade: 'moderado', equipamento: ['halteres'] },
  { id: 'afundo', nome: 'Avanço (Afundo)', grupoMuscular: 'Quadríceps/Glúteos', series: 3, repeticoes: '12-15 por perna', descanso: 60, instrucoes: 'Dê um passo à frente, desça até o joelho traseiro quase tocar o chão.', dificuldade: 'facil', equipamento: ['peso_corporal', 'halteres'] },

  // OMBROS
  { id: 'desenvolvimento', nome: 'Desenvolvimento com Halteres', grupoMuscular: 'Ombros', series: 4, repeticoes: '10-12', cargaSugerida: 'Moderada', descanso: 90, instrucoes: 'Sentado ou em pé, empurre os halteres acima da cabeça. Não bloqueie os cotovelos.', dificuldade: 'moderado', equipamento: ['halteres'] },
  { id: 'elevacao_lateral', nome: 'Elevação Lateral', grupoMuscular: 'Ombros', series: 3, repeticoes: '12-15', cargaSugerida: 'Leve', descanso: 60, instrucoes: 'Eleve os braços lateralmente até a altura dos ombros. Cotovelos ligeiramente flexionados.', dificuldade: 'facil', equipamento: ['halteres'] },

  // BÍCEPS
  { id: 'rosca_direta', nome: 'Rosca Direta', grupoMuscular: 'Bíceps', series: 3, repeticoes: '10-12', cargaSugerida: 'Moderada', descanso: 60, instrucoes: 'Cotovelos fixos ao lado do corpo. Suba os halteres contraindo o bíceps. Desça controlado.', dificuldade: 'facil', equipamento: ['halteres'] },
  { id: 'rosca_alternada', nome: 'Rosca Alternada', grupoMuscular: 'Bíceps', series: 3, repeticoes: '12-15', cargaSugerida: 'Moderada', descanso: 60, instrucoes: 'Alternando os braços, gire o punho ao subir para supinação completa.', dificuldade: 'facil', equipamento: ['halteres'] },

  // TRÍCEPS
  { id: 'triceps_testa', nome: 'Tríceps Testa', grupoMuscular: 'Tríceps', series: 3, repeticoes: '10-12', cargaSugerida: 'Moderada', descanso: 60, instrucoes: 'Deitado, desça a barra ou halteres em direção à testa. Cotovelos fixos.', dificuldade: 'moderado', equipamento: ['barra', 'halteres'] },
  { id: 'mergulho_banco', nome: 'Mergulho no Banco', grupoMuscular: 'Tríceps', series: 3, repeticoes: '12-15', descanso: 60, instrucoes: 'Com as mãos no banco atrás, desça o corpo até os cotovelos a 90°.', dificuldade: 'facil', equipamento: ['banco', 'peso_corporal'] },

  // ABDÔMEN
  { id: 'prancha', nome: 'Prancha', grupoMuscular: 'Abdômen/Core', series: 3, repeticoes: '30-60s', descanso: 60, instrucoes: 'Posição de prancha, corpo reto. Contraia o abdômen durante todo o tempo.', dificuldade: 'facil', equipamento: ['peso_corporal'] },
  { id: 'abdominal', nome: 'Abdominal Crunch', grupoMuscular: 'Abdômen', series: 3, repeticoes: '15-20', descanso: 45, instrucoes: 'Deitado, joelhos dobrados. Suba o tronco contraindo o abdômen. Não force o pescoço.', dificuldade: 'facil', equipamento: ['peso_corporal'] },

  // CARDIO
  { id: 'esteira_moderado', nome: 'Caminhada/Corrida na Esteira', grupoMuscular: 'Cardio', series: 1, repeticoes: '20-30min', descanso: 0, instrucoes: 'Velocidade moderada (6-8 km/h). Mantenha frequência cardíaca entre 60-75% do máximo.', dificuldade: 'facil', equipamento: ['esteira'] },
  { id: 'hiit_corrida', nome: 'HIIT — Tiros de Corrida', grupoMuscular: 'Cardio', series: 8, repeticoes: '30s sprint / 90s caminhada', descanso: 0, instrucoes: 'Sprint máximo por 30s, recuperação ativa por 90s. Repita 8 vezes.', dificuldade: 'dificil', equipamento: ['esteira', 'peso_corporal'] },
]
