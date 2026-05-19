'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Eye, EyeOff, Mail, Lock, Zap } from 'lucide-react'
import { toast } from 'sonner'
import { loginSchema, type LoginInput } from '@/lib/validations/auth'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useAppStore } from '@/stores/appStore'
import { gerarId } from '@/lib/utils'

export default function LoginPage() {
  const router = useRouter()
  const { setUsuario } = useAppStore()
  const [showPass, setShowPass] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginInput>({ resolver: zodResolver(loginSchema) })

  async function onSubmit(data: LoginInput) {
    await new Promise((r) => setTimeout(r, 1000))

    // Demo: aceitar qualquer login válido
    const usuario = {
      id: gerarId(),
      nome: 'Usuário Demo',
      username: 'userdemo',
      email: data.email,
      fotoPerfil: undefined,
      objetivos: ['hipertrofia' as const],
      nivel: 'intermediario' as const,
      historicoTreinos: [],
      historicoEstudos: [],
      estatisticas: {
        totalHorasEstudadas: 47,
        totalTreinosCompletos: 23,
        sequenciaEstudos: 5,
        sequenciaTreinos: 3,
        totalCaloriasQueimadas: 8400,
        tempoTotalTreinado: 1380,
        melhorSeries: {},
      },
      configuracoes: {
        tema: 'dark' as const,
        idioma: 'pt-BR' as const,
        notificacoes: { lembreteEstudo: true, lembreteTreino: true, motivacional: true, antecedencia: 30 as const },
        privacidade: { perfilPublico: true, mostrarEstatisticas: true, mostrarConquistas: true },
      },
      conquistas: [],
      diasConsecutivos: 5,
      criadoEm: new Date().toISOString(),
      atualizadoEm: new Date().toISOString(),
    }

    setUsuario(usuario)
    toast.success('Bem-vindo de volta! 🎉')
    router.push('/dashboard')
  }

  return (
    <div className="min-h-screen bg-[#080812] flex items-center justify-center px-4">
      {/* Background effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-600/8 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-pink-600/6 rounded-full blur-3xl" />
      </div>

      <div className="relative w-full max-w-md animate-fade-in">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2.5 mb-6">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-violet-500 to-pink-600 flex items-center justify-center shadow-lg shadow-violet-500/30">
              <Zap size={20} className="text-white" />
            </div>
            <span className="font-black text-white text-2xl tracking-tight">StudyFit</span>
            <span className="text-[9px] font-black bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent uppercase tracking-widest -mt-1">PRO</span>
          </Link>
          <h1 className="text-3xl font-black text-white mb-2">Bem-vindo de volta</h1>
          <p className="text-white/40">Entre na sua conta para continuar evoluindo</p>
        </div>

        {/* Card */}
        <div className="p-8 rounded-2xl border border-white/10 bg-white/4 backdrop-blur-sm">
          {/* Social login */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <Button variant="outline" className="gap-2 text-sm" onClick={() => toast.info('Login com Google em breve')}>
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Google
            </Button>
            <Button variant="outline" className="gap-2 text-sm" onClick={() => toast.info('Login com Apple em breve')}>
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
              </svg>
              Apple
            </Button>
          </div>

          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10" />
            </div>
            <div className="relative flex justify-center text-xs text-white/30">
              <span className="px-3 bg-[#0f0f1a]">ou continue com e-mail</span>
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input
              label="E-mail"
              type="email"
              placeholder="seu@email.com"
              icon={<Mail size={16} />}
              error={errors.email?.message}
              {...register('email')}
            />
            <Input
              label="Senha"
              type={showPass ? 'text' : 'password'}
              placeholder="••••••••"
              icon={<Lock size={16} />}
              rightIcon={
                <button type="button" onClick={() => setShowPass(!showPass)} className="cursor-pointer">
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              }
              error={errors.senha?.message}
              {...register('senha')}
            />

            <div className="flex justify-end">
              <Link href="/recuperar-senha" className="text-xs text-violet-400 hover:text-violet-300 transition-colors">
                Esqueceu a senha?
              </Link>
            </div>

            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-violet-600 to-pink-600 hover:opacity-90 border-0 font-bold"
              size="lg"
              loading={isSubmitting}
            >
              Entrar na conta
            </Button>
          </form>

          <p className="text-center text-sm text-white/40 mt-6">
            Não tem conta?{' '}
            <Link href="/cadastro" className="text-violet-400 hover:text-violet-300 font-semibold transition-colors">
              Criar gratuitamente
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
