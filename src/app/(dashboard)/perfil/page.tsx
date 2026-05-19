'use client'

import { useState, useRef } from 'react'
import { Camera, Edit2, Save, User, Mail, Lock, Bell, Moon, Sun, Globe, Shield, Trash2, LogOut } from 'lucide-react'
import { Header } from '@/components/shared/header'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { useAppStore } from '@/stores/appStore'
import { calcularIMC, classificarIMC, nivelLabel, objetivoLabel } from '@/lib/utils'
import { toast } from 'sonner'

export default function PerfilPage() {
  const { usuario, setUsuario, tema, toggleTema } = useAppStore()
  const [editando, setEditando] = useState(false)
  const [nome, setNome] = useState(usuario?.nome || '')
  const [username, setUsername] = useState(usuario?.username || '')
  const fileRef = useRef<HTMLInputElement>(null)
  const [fotoPreview, setFotoPreview] = useState<string | null>(usuario?.fotoPerfil || null)
  const [peso, setPeso] = useState(usuario?.peso?.toString() || '')
  const [altura, setAltura] = useState(usuario?.altura?.toString() || '')

  const imc = peso && altura ? calcularIMC(parseFloat(peso), parseFloat(altura)) : null

  function handleFotoChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    if (file.size > 5 * 1024 * 1024) {
      toast.error('Imagem muito grande (máx. 5MB)')
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      const result = reader.result as string
      setFotoPreview(result)
      if (usuario) {
        setUsuario({ ...usuario, fotoPerfil: result })
      }
      toast.success('Foto atualizada!')
    }
    reader.readAsDataURL(file)
  }

  function salvarPerfil() {
    if (!usuario) return
    setUsuario({
      ...usuario,
      nome,
      username,
      peso: peso ? parseFloat(peso) : usuario.peso,
      altura: altura ? parseFloat(altura) : usuario.altura,
      atualizadoEm: new Date().toISOString(),
    })
    setEditando(false)
    toast.success('Perfil salvo!')
  }

  if (!usuario) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-white/50">Faça login para ver seu perfil</p>
      </div>
    )
  }

  const nivel = usuario.nivel
  const xpTotal = 1250
  const xpProximo = 2000

  return (
    <div className="flex flex-col min-h-screen">
      <Header titulo="Perfil" subtitulo="Suas informações e configurações" />

      <div className="p-4 lg:p-6 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Card de perfil */}
          <Card className="lg:col-span-1 text-center" glow>
            <CardContent className="p-8">
              {/* Avatar */}
              <div className="relative inline-block mb-4">
                <div className="w-24 h-24 rounded-2xl overflow-hidden bg-gradient-to-br from-violet-500 to-pink-600 flex items-center justify-center">
                  {fotoPreview ? (
                    <img src={fotoPreview} alt="Foto de perfil" className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-4xl font-black text-white">
                      {usuario.nome.charAt(0).toUpperCase()}
                    </span>
                  )}
                </div>
                <button
                  onClick={() => fileRef.current?.click()}
                  className="absolute -bottom-2 -right-2 w-8 h-8 rounded-xl bg-violet-500 hover:bg-violet-600 flex items-center justify-center transition-colors shadow-lg"
                >
                  <Camera size={14} className="text-white" />
                </button>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="hidden"
                  onChange={handleFotoChange}
                />
              </div>

              <h2 className="text-xl font-black text-white mb-0.5">{usuario.nome}</h2>
              <p className="text-white/40 text-sm mb-3">@{usuario.username}</p>

              <div className="flex justify-center gap-2 mb-4 flex-wrap">
                <Badge variant="default">{nivelLabel(nivel)}</Badge>
                {(usuario as any).objetivos?.slice(0, 2).map((o: string) => (
                  <Badge key={o} variant="secondary">{objetivoLabel(o as any)}</Badge>
                )) ?? (usuario.objetivo ? <Badge variant="secondary">{objetivoLabel(usuario.objetivo as any)}</Badge> : null)}
              </div>

              {/* XP */}
              <div className="space-y-1.5 mb-5">
                <div className="flex justify-between text-xs">
                  <span className="text-white/40">XP Atual</span>
                  <span className="text-violet-400 font-bold">{xpTotal} / {xpProximo}</span>
                </div>
                <Progress value={xpTotal} max={xpProximo} color="violet" size="md" />
                <p className="text-xs text-white/30">{xpProximo - xpTotal} XP para o próximo nível</p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-3">
                <div className="text-center">
                  <p className="text-lg font-black text-white">{(usuario as any).diasConsecutivos ?? 5}</p>
                  <p className="text-[10px] text-white/30">Sequência</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-black text-white">{(usuario as any).estatisticas?.totalTreinosCompletos ?? 23}</p>
                  <p className="text-[10px] text-white/30">Treinos</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-black text-white">{((usuario as any).estatisticas?.totalHorasEstudadas ?? 47).toFixed(0)}h</p>
                  <p className="text-[10px] text-white/30">Estudo</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Formulário de edição */}
          <Card className="lg:col-span-2" glow>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Informações Pessoais</CardTitle>
                <Button
                  variant={editando ? 'default' : 'outline'}
                  size="sm"
                  onClick={editando ? salvarPerfil : () => setEditando(true)}
                  className={editando ? 'bg-gradient-to-r from-violet-600 to-pink-600 border-0 gap-2' : 'gap-2'}
                >
                  {editando ? <><Save size={14} /> Salvar</> : <><Edit2 size={14} /> Editar</>}
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Nome completo"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  disabled={!editando}
                  icon={<User size={16} />}
                />
                <Input
                  label="Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  disabled={!editando}
                />
                <Input label="E-mail" value={usuario.email} disabled icon={<Mail size={16} />} />
                <Input
                  label="Telefone"
                  value={usuario.telefone || ''}
                  disabled={!editando}
                  placeholder="(11) 99999-9999"
                />
              </div>

              <div className="border-t border-white/5 pt-4">
                <h3 className="text-sm font-semibold text-white/70 mb-3">Dados Físicos</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <Input
                    label="Peso (kg)"
                    type="number"
                    value={peso}
                    onChange={(e) => setPeso(e.target.value)}
                    disabled={!editando}
                    placeholder="70"
                  />
                  <Input
                    label="Altura (cm)"
                    type="number"
                    value={altura}
                    onChange={(e) => setAltura(e.target.value)}
                    disabled={!editando}
                    placeholder="170"
                  />
                  <div className="col-span-2 flex items-end pb-0.5">
                    {imc && (
                      <div className="w-full p-3 rounded-xl bg-white/5 border border-white/5 text-center">
                        <p className="text-2xl font-black text-white">{imc}</p>
                        <p className="text-xs text-white/40">IMC · {classificarIMC(imc)}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Configurações */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Aparência */}
          <Card glow>
            <CardHeader><CardTitle className="text-base">Aparência</CardTitle></CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {tema === 'dark' ? <Moon size={16} className="text-violet-400" /> : <Sun size={16} className="text-amber-400" />}
                  <span className="text-sm text-white/70">{tema === 'dark' ? 'Modo Escuro' : 'Modo Claro'}</span>
                </div>
                <button
                  onClick={toggleTema}
                  className={`w-12 h-6 rounded-full transition-all ${tema === 'dark' ? 'bg-violet-500' : 'bg-white/20'} relative`}
                >
                  <div className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-all ${tema === 'dark' ? 'right-1' : 'left-1'}`} />
                </button>
              </div>
            </CardContent>
          </Card>

          {/* Notificações */}
          <Card glow>
            <CardHeader><CardTitle className="text-base">Notificações</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              {[
                { label: 'Lembrete de estudo', valor: (usuario as any).configuracoes?.notificacoes?.lembreteEstudo ?? true },
                { label: 'Lembrete de treino', valor: (usuario as any).configuracoes?.notificacoes?.lembreteTreino ?? true },
                { label: 'Mensagens motivacionais', valor: (usuario as any).configuracoes?.notificacoes?.motivacional ?? false },
              ].map((n) => (
                <div key={n.label} className="flex items-center justify-between">
                  <span className="text-sm text-white/70">{n.label}</span>
                  <button
                    className={`w-10 h-5 rounded-full transition-all ${n.valor ? 'bg-emerald-500' : 'bg-white/15'} relative`}
                  >
                    <div className={`w-3.5 h-3.5 rounded-full bg-white absolute top-0.5 transition-all ${n.valor ? 'right-0.5' : 'left-0.5'}`} />
                  </button>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Conta */}
          <Card glow>
            <CardHeader><CardTitle className="text-base">Conta</CardTitle></CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start gap-2 text-sm" size="sm">
                <Lock size={14} />
                Alterar senha
              </Button>
              <Button variant="outline" className="w-full justify-start gap-2 text-sm" size="sm">
                <Globe size={14} />
                Idioma: Português
              </Button>
              <Button variant="outline" className="w-full justify-start gap-2 text-sm" size="sm">
                <Shield size={14} />
                Privacidade
              </Button>
              <div className="border-t border-white/5 pt-2 space-y-1.5">
                <Button variant="ghost" className="w-full justify-start gap-2 text-sm text-red-400 hover:bg-red-500/10" size="sm">
                  <Trash2 size={14} />
                  Excluir conta
                </Button>
                <Button variant="ghost" className="w-full justify-start gap-2 text-sm text-white/40" size="sm" onClick={() => setUsuario(null)}>
                  <LogOut size={14} />
                  Sair
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
