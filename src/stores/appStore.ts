'use client'

import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import type {
  Usuario,
  RotaEstudo,
  PlanoTreino,
  SessaoEstudo,
  SessaoTreino,
  Conquista,
  Notificacao,
  MetaEstudo,
  PerfilFitness,
  RegistroAlimentar,
} from '@/types'

interface AppState {
  // Auth
  usuario: Usuario | null
  carregando: boolean
  setUsuario: (u: Usuario | null) => void
  setCarregando: (v: boolean) => void

  // Estudos
  rotasEstudo: RotaEstudo[]
  sessoeEstudo: SessaoEstudo[]
  metasEstudo: MetaEstudo[]
  setRotasEstudo: (r: RotaEstudo[]) => void
  addRotaEstudo: (r: RotaEstudo) => void
  updateRotaEstudo: (id: string, dados: Partial<RotaEstudo>) => void
  removeRotaEstudo: (id: string) => void
  addSessaoEstudo: (s: SessaoEstudo) => void

  // Treinos
  perfilFitness: PerfilFitness | null
  planoTreino: PlanoTreino | null
  sessoesTreino: SessaoTreino[]
  setPerfilFitness: (p: PerfilFitness | null) => void
  setPlanoTreino: (p: PlanoTreino | null) => void
  addSessaoTreino: (s: SessaoTreino) => void

  // Nutrição
  registrosAlimentares: RegistroAlimentar[]
  addRegistroAlimentar: (r: RegistroAlimentar) => void
  updateRegistroAlimentar: (id: string, dados: Partial<RegistroAlimentar>) => void

  // Conquistas
  conquistas: Conquista[]
  setConquistas: (c: Conquista[]) => void
  desbloquearConquista: (id: string) => void

  // Notificações
  notificacoes: Notificacao[]
  addNotificacao: (n: Notificacao) => void
  marcarLida: (id: string) => void
  limparNotificacoes: () => void

  // UI
  tema: 'dark' | 'light'
  toggleTema: () => void
  sidebarAberta: boolean
  setSidebarAberta: (v: boolean) => void

  // Timer Pomodoro
  pomodoroAtivo: boolean
  pomodoroTempo: number
  pomodoroFase: 'foco' | 'pausa_curta' | 'pausa_longa'
  setPomodoroAtivo: (v: boolean) => void
  setPomodoroTempo: (t: number) => void
  setPomodoroFase: (f: 'foco' | 'pausa_curta' | 'pausa_longa') => void
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      // Auth
      usuario: null,
      carregando: true,
      setUsuario: (usuario) => set({ usuario }),
      setCarregando: (carregando) => set({ carregando }),

      // Estudos
      rotasEstudo: [],
      sessoeEstudo: [],
      metasEstudo: [],
      setRotasEstudo: (rotasEstudo) => set({ rotasEstudo }),
      addRotaEstudo: (r) => set((s) => ({ rotasEstudo: [...s.rotasEstudo, r] })),
      updateRotaEstudo: (id, dados) =>
        set((s) => ({
          rotasEstudo: s.rotasEstudo.map((r) => (r.id === id ? { ...r, ...dados } : r)),
        })),
      removeRotaEstudo: (id) =>
        set((s) => ({ rotasEstudo: s.rotasEstudo.filter((r) => r.id !== id) })),
      addSessaoEstudo: (s) =>
        set((state) => ({ sessoeEstudo: [...state.sessoeEstudo, s] })),

      // Treinos
      perfilFitness: null,
      planoTreino: null,
      sessoesTreino: [],
      setPerfilFitness: (perfilFitness) => set({ perfilFitness }),
      setPlanoTreino: (planoTreino) => set({ planoTreino }),
      addSessaoTreino: (s) =>
        set((state) => ({ sessoesTreino: [...state.sessoesTreino, s] })),

      // Nutrição
      registrosAlimentares: [],
      addRegistroAlimentar: (r) =>
        set((s) => ({ registrosAlimentares: [...s.registrosAlimentares, r] })),
      updateRegistroAlimentar: (id, dados) =>
        set((s) => ({
          registrosAlimentares: s.registrosAlimentares.map((r) =>
            r.id === id ? { ...r, ...dados } : r
          ),
        })),

      // Conquistas
      conquistas: [],
      setConquistas: (conquistas) => set({ conquistas }),
      desbloquearConquista: (id) =>
        set((s) => ({
          conquistas: s.conquistas.map((c) =>
            c.id === id
              ? { ...c, desbloqueada: true, dataDesbloqueio: new Date().toISOString() }
              : c
          ),
        })),

      // Notificações
      notificacoes: [],
      addNotificacao: (n) =>
        set((s) => ({ notificacoes: [n, ...s.notificacoes].slice(0, 50) })),
      marcarLida: (id) =>
        set((s) => ({
          notificacoes: s.notificacoes.map((n) => (n.id === id ? { ...n, lida: true } : n)),
        })),
      limparNotificacoes: () => set({ notificacoes: [] }),

      // UI
      tema: 'dark',
      toggleTema: () =>
        set((s) => ({ tema: s.tema === 'dark' ? 'light' : 'dark' })),
      sidebarAberta: true,
      setSidebarAberta: (sidebarAberta) => set({ sidebarAberta }),

      // Pomodoro
      pomodoroAtivo: false,
      pomodoroTempo: 25 * 60,
      pomodoroFase: 'foco',
      setPomodoroAtivo: (pomodoroAtivo) => set({ pomodoroAtivo }),
      setPomodoroTempo: (pomodoroTempo) => set({ pomodoroTempo }),
      setPomodoroFase: (pomodoroFase) => set({ pomodoroFase }),
    }),
    {
      name: 'studyfit-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        usuario: state.usuario,
        rotasEstudo: state.rotasEstudo,
        sessoeEstudo: state.sessoeEstudo,
        metasEstudo: state.metasEstudo,
        perfilFitness: state.perfilFitness,
        planoTreino: state.planoTreino,
        sessoesTreino: state.sessoesTreino,
        registrosAlimentares: state.registrosAlimentares,
        conquistas: state.conquistas,
        tema: state.tema,
      }),
    }
  )
)
