'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { BookOpen } from 'lucide-react'
import { toast } from 'sonner'
import { Modal } from '@/components/ui/modal'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { useAppStore } from '@/stores/appStore'
import { gerarId, CORES_MATERIA } from '@/lib/utils'
import type { DiaSemana, Prioridade, TipoEstudo, RotaEstudo } from '@/types'

const DIAS: { value: DiaSemana; label: string }[] = [
  { value: 'segunda', label: 'Seg' },
  { value: 'terca', label: 'Ter' },
  { value: 'quarta', label: 'Qua' },
  { value: 'quinta', label: 'Qui' },
  { value: 'sexta', label: 'Sex' },
  { value: 'sabado', label: 'Sáb' },
  { value: 'domingo', label: 'Dom' },
]

interface Props {
  open: boolean
  onClose: () => void
  editando?: RotaEstudo | null
}

export function ModalNovaRotina({ open, onClose, editando }: Props) {
  const { addRotaEstudo, updateRotaEstudo, usuario } = useAppStore()
  const [diasSelecionados, setDiasSelecionados] = useState<DiaSemana[]>(editando?.diasSemana || [])
  const [corSelecionada, setCorSelecionada] = useState(editando?.cor || CORES_MATERIA[0])

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({
    defaultValues: editando ? {
      materia: editando.materia,
      descricao: editando.descricao || '',
      horario: editando.horario,
      duracao: editando.duracao.toString(),
      prioridade: editando.prioridade,
      tipoEstudo: editando.tipoEstudo,
    } : {}
  })

  function toggleDia(dia: DiaSemana) {
    setDiasSelecionados((prev) =>
      prev.includes(dia) ? prev.filter((d) => d !== dia) : [...prev, dia]
    )
  }

  async function onSubmit(data: any) {
    if (diasSelecionados.length === 0) {
      toast.error('Selecione pelo menos um dia da semana')
      return
    }

    if (editando) {
      updateRotaEstudo(editando.id, {
        materia: data.materia,
        descricao: data.descricao,
        diasSemana: diasSelecionados,
        horario: data.horario,
        duracao: parseInt(data.duracao),
        prioridade: data.prioridade as Prioridade,
        tipoEstudo: data.tipoEstudo as TipoEstudo,
        cor: corSelecionada,
        atualizadoEm: new Date().toISOString(),
      })
      toast.success('Rotina atualizada!')
    } else {
      const novaRotina: RotaEstudo = {
        id: gerarId(),
        usuarioId: usuario?.id || '',
        materia: data.materia,
        descricao: data.descricao,
        diasSemana: diasSelecionados,
        horario: data.horario,
        duracao: parseInt(data.duracao),
        prioridade: data.prioridade as Prioridade,
        tipoEstudo: data.tipoEstudo as TipoEstudo,
        cor: corSelecionada,
        lembrete: true,
        status: 'ativo',
        progresso: 0,
        criadoEm: new Date().toISOString(),
        atualizadoEm: new Date().toISOString(),
      }
      addRotaEstudo(novaRotina)
      toast.success('Rotina criada! 📚')
    }

    reset()
    setDiasSelecionados([])
    onClose()
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={editando ? 'Editar Rotina' : 'Nova Rotina de Estudo'}
      description="Configure os detalhes da sua rotina"
      size="md"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <Input
          label="Nome da matéria *"
          placeholder="Ex: Matemática, Inglês, Programação..."
          icon={<BookOpen size={16} />}
          {...register('materia', { required: 'Nome é obrigatório' })}
          error={errors.materia?.message as string}
        />

        <Input
          label="Descrição (opcional)"
          placeholder="Tópicos específicos, capítulos, etc."
          {...register('descricao')}
        />

        {/* Dias da semana */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-white/70">Dias da semana *</label>
          <div className="flex gap-2 flex-wrap">
            {DIAS.map((d) => (
              <button
                key={d.value}
                type="button"
                onClick={() => toggleDia(d.value)}
                className={`px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                  diasSelecionados.includes(d.value)
                    ? 'bg-violet-500 text-white'
                    : 'bg-white/5 text-white/40 hover:bg-white/10 hover:text-white'
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Horário *"
            type="time"
            {...register('horario', { required: 'Horário é obrigatório' })}
            error={errors.horario?.message as string}
          />
          <Input
            label="Duração (minutos)"
            type="number"
            placeholder="60"
            {...register('duracao', { required: true, min: 5, max: 480 })}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Select
            label="Prioridade"
            options={[
              { value: 'baixa', label: '🟢 Baixa' },
              { value: 'media', label: '🟡 Média' },
              { value: 'alta', label: '🔴 Alta' },
            ]}
            placeholder="Selecionar..."
            {...register('prioridade')}
          />
          <Select
            label="Tipo de estudo"
            options={[
              { value: 'revisao', label: 'Revisão' },
              { value: 'exercicios', label: 'Exercícios' },
              { value: 'leitura', label: 'Leitura' },
              { value: 'pratica', label: 'Prática' },
              { value: 'simulado', label: 'Simulado' },
              { value: 'prova', label: 'Prova' },
              { value: 'projeto', label: 'Projeto' },
            ]}
            placeholder="Selecionar..."
            {...register('tipoEstudo')}
          />
        </div>

        {/* Cor */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-white/70">Cor da matéria</label>
          <div className="flex gap-2 flex-wrap">
            {CORES_MATERIA.map((cor) => (
              <button
                key={cor}
                type="button"
                onClick={() => setCorSelecionada(cor)}
                className={`w-8 h-8 rounded-lg transition-all ${corSelecionada === cor ? 'ring-2 ring-white ring-offset-2 ring-offset-[#0f0f1a] scale-110' : 'hover:scale-105'}`}
                style={{ backgroundColor: cor }}
              />
            ))}
          </div>
        </div>

        <div className="flex gap-3 pt-2">
          <Button type="button" variant="outline" onClick={onClose} className="flex-1">
            Cancelar
          </Button>
          <Button type="submit" className="flex-1 bg-gradient-to-r from-violet-600 to-pink-600 hover:opacity-90 border-0" loading={isSubmitting}>
            {editando ? 'Salvar alterações' : 'Criar rotina'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}
