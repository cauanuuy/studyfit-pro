'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Eye, EyeOff, Mail, Lock, User, AtSign, Calendar, Zap, Check } from 'lucide-react'
import { toast } from 'sonner'
import { cadastroSchema, type CadastroInput } from '@/lib/validations/auth'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { useAppStore } from '@/stores/appStore'
import { gerarId } from '@/lib/utils'

export default function CadastroPage() {
  const router = useRouter()
  const { setUsuario } = useAppStore()
  const [showPass, setShowPass] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [step, setStep] = useState(1)

  const {
    register,
    handleSubmit,
    watch,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm<CadastroInput>({ resolver: zodResolver(cadastroSchema) })

  const senha = watch('senha', '')
  const senhaReqs = [
    { ok: senha.length >= 8, label: 'Mínimo 8 caracteres' },
    { ok: /[A-Z]/.test(senha), label: 'Uma letra maiúscula' },
    { ok: /[0-9]/.test(senha), label: 'Um número' },
  ]

  async function handleNext() {
    const valid = await trigger(['nomeCompleto', 'username', 'email'])
    if (valid) setStep(2)
  }

  async function onSubmit(data: CadastroInput) {
    await new Promise((r) => setTimeout(r, 1200))

    const usuario = {
      id: gerarId(),
      nome: data.nomeCompleto,
      username: data.username,
      email: data.email,
      fotoPerfil: undefined,
      dataNascimento: data.dataNascimento,
      sexo: data.sexo,
      pais: data.pais,
      objetivos: [],
      nivel: 'iniciante' as const,
      historicoTreinos: [],
      historicoEstudos: [],
      estatisticas: {
        totalHorasEstudadas: 0,
        totalTreinosCompletos: 0,
        sequenciaEstudos: 0,
        sequenciaTreinos: 0,
        totalCaloriasQueimadas: 0,
        tempoTotalTreinado: 0,
        melhorSeries: {},
      },
      configuracoes: {
        tema: 'dark' as const,
        idioma: 'pt-BR' as const,
        notificacoes: { lembreteEstudo: true, lembreteTreino: true, motivacional: true, antecedencia: 30 as const },
        privacidade: { perfilPublico: true, mostrarEstatisticas: true, mostrarConquistas: true },
      },
      conquistas: [],
      diasConsecutivos: 0,
      criadoEm: new Date().toISOString(),
      atualizadoEm: new Date().toISOString(),
    }

    setUsuario(usuario)
    toast.success('Conta criada! Bem-vindo ao StudyFit Pro 🚀')
    router.push('/onboarding')
  }

  return (
    <div className="min-h-screen bg-[#080812] flex items-center justify-center px-4 py-12">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-pink-600/8 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-violet-600/6 rounded-full blur-3xl" />
      </div>

      <div className="relative w-full max-w-md animate-fade-in">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2.5 mb-6">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-violet-500 to-pink-600 flex items-center justify-center shadow-lg shadow-violet-500/30">
              <Zap size={20} className="text-white" />
            </div>
            <span className="font-black text-white text-2xl tracking-tight">StudyFit</span>
            <span className="text-[9px] font-black bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent uppercase tracking-widest -mt-1">PRO</span>
          </Link>
          <h1 className="text-3xl font-black text-white mb-2">Criar sua conta</h1>
          <p className="text-white/40">Comece sua jornada de evolução hoje</p>
        </div>

        {/* Indicador de etapas */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {[1, 2].map((s) => (
            <div
              key={s}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                s <= step ? 'bg-gradient-to-r from-violet-500 to-pink-500 w-16' : 'bg-white/10 w-8'
              }`}
            />
          ))}
        </div>

        <div className="p-8 rounded-2xl border border-white/10 bg-white/4 backdrop-blur-sm">
          <form onSubmit={handleSubmit(onSubmit)}>
            {step === 1 && (
              <div className="space-y-4 animate-fade-in">
                <h2 className="font-bold text-white mb-4">Dados básicos</h2>
                <Input
                  label="Nome completo"
                  placeholder="Seu nome completo"
                  icon={<User size={16} />}
                  error={errors.nomeCompleto?.message}
                  {...register('nomeCompleto')}
                />
                <Input
                  label="Username"
                  placeholder="@seunome"
                  icon={<AtSign size={16} />}
                  error={errors.username?.message}
                  {...register('username')}
                />
                <Input
                  label="E-mail"
                  type="email"
                  placeholder="seu@email.com"
                  icon={<Mail size={16} />}
                  error={errors.email?.message}
                  {...register('email')}
                />
                <Button
                  type="button"
                  onClick={handleNext}
                  className="w-full bg-gradient-to-r from-violet-600 to-pink-600 hover:opacity-90 border-0 font-bold"
                  size="lg"
                >
                  Continuar
                </Button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4 animate-fade-in">
                <h2 className="font-bold text-white mb-4">Segurança e perfil</h2>
                <Input
                  label="Senha"
                  type={showPass ? 'text' : 'password'}
                  placeholder="Crie uma senha forte"
                  icon={<Lock size={16} />}
                  rightIcon={
                    <button type="button" onClick={() => setShowPass(!showPass)}>
                      {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  }
                  error={errors.senha?.message}
                  {...register('senha')}
                />

                {/* Indicador de força da senha */}
                {senha && (
                  <div className="space-y-1.5 p-3 rounded-xl bg-white/5 border border-white/5">
                    {senhaReqs.map((r) => (
                      <div key={r.label} className={`flex items-center gap-2 text-xs ${r.ok ? 'text-emerald-400' : 'text-white/30'}`}>
                        <Check size={12} className={r.ok ? 'text-emerald-400' : 'opacity-0'} />
                        {r.label}
                      </div>
                    ))}
                  </div>
                )}

                <Input
                  label="Confirmar senha"
                  type={showConfirm ? 'text' : 'password'}
                  placeholder="Repita a senha"
                  icon={<Lock size={16} />}
                  rightIcon={
                    <button type="button" onClick={() => setShowConfirm(!showConfirm)}>
                      {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  }
                  error={errors.confirmarSenha?.message}
                  {...register('confirmarSenha')}
                />

                <Input
                  label="Data de nascimento (opcional)"
                  type="date"
                  icon={<Calendar size={16} />}
                  {...register('dataNascimento')}
                />

                <Select
                  label="Sexo (opcional)"
                  options={[
                    { value: 'masculino', label: 'Masculino' },
                    { value: 'feminino', label: 'Feminino' },
                    { value: 'outro', label: 'Outro' },
                    { value: 'prefiro_nao_dizer', label: 'Prefiro não dizer' },
                  ]}
                  placeholder="Selecionar..."
                  {...register('sexo')}
                />

                <div className="flex gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setStep(1)}
                    className="flex-1"
                    size="lg"
                  >
                    Voltar
                  </Button>
                  <Button
                    type="submit"
                    className="flex-1 bg-gradient-to-r from-violet-600 to-pink-600 hover:opacity-90 border-0 font-bold"
                    size="lg"
                    loading={isSubmitting}
                  >
                    Criar conta
                  </Button>
                </div>
              </div>
            )}
          </form>

          <p className="text-center text-sm text-white/40 mt-6">
            Já tem conta?{' '}
            <Link href="/login" className="text-violet-400 hover:text-violet-300 font-semibold transition-colors">
              Entrar
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
