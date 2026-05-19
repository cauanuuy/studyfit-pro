'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard, BookOpen, Dumbbell, Utensils, Trophy,
  User, Settings, ChevronLeft, ChevronRight, Bell,
  Zap, TrendingUp, LogOut, X
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useAppStore } from '@/stores/appStore'
import { Button } from '@/components/ui/button'

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard', color: 'text-violet-400' },
  { href: '/estudos', icon: BookOpen, label: 'Estudos', color: 'text-blue-400' },
  { href: '/treinos', icon: Dumbbell, label: 'Treinos', color: 'text-emerald-400' },
  { href: '/nutricao', icon: Utensils, label: 'Nutrição', color: 'text-orange-400' },
  { href: '/evolucao', icon: TrendingUp, label: 'Evolução', color: 'text-pink-400' },
  { href: '/conquistas', icon: Trophy, label: 'Conquistas', color: 'text-amber-400' },
]

const bottomItems = [
  { href: '/notificacoes', icon: Bell, label: 'Notificações' },
  { href: '/perfil', icon: User, label: 'Perfil' },
  { href: '/configuracoes', icon: Settings, label: 'Configurações' },
]

export function Sidebar() {
  const pathname = usePathname()
  const { sidebarAberta, setSidebarAberta, usuario } = useAppStore()

  return (
    <>
      {/* Mobile overlay */}
      {sidebarAberta && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarAberta(false)}
        />
      )}

      <aside
        className={cn(
          'fixed top-0 left-0 z-50 flex h-screen flex-col',
          'bg-[#0a0a14] border-r border-white/5',
          'transition-all duration-300 ease-in-out',
          sidebarAberta ? 'w-64' : 'w-16',
          'lg:relative lg:z-auto'
        )}
      >
        {/* Logo */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-white/5">
          {sidebarAberta ? (
            <Link href="/dashboard" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-500 to-pink-600 flex items-center justify-center">
                <Zap size={16} className="text-white" />
              </div>
              <span className="font-bold text-white text-lg">StudyFit</span>
              <span className="text-[10px] font-bold bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent -mt-2">PRO</span>
            </Link>
          ) : (
            <Link href="/dashboard" className="w-full flex justify-center">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-500 to-pink-600 flex items-center justify-center">
                <Zap size={16} className="text-white" />
              </div>
            </Link>
          )}
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => setSidebarAberta(!sidebarAberta)}
            className="hidden lg:flex"
          >
            {sidebarAberta ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => setSidebarAberta(false)}
            className="lg:hidden"
          >
            <X size={16} />
          </Button>
        </div>

        {/* Usuário */}
        {sidebarAberta && usuario && (
          <div className="px-4 py-3 border-b border-white/5">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-pink-600 flex items-center justify-center text-sm font-bold text-white shrink-0">
                {usuario.nome.charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-white truncate">{usuario.nome}</p>
                <p className="text-xs text-white/40 truncate">@{usuario.username}</p>
              </div>
            </div>
          </div>
        )}

        {/* Nav principal */}
        <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-1">
          {navItems.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href + '/')
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200',
                  active
                    ? 'bg-violet-500/20 text-white border border-violet-500/20'
                    : 'text-white/50 hover:text-white hover:bg-white/5'
                )}
              >
                <item.icon
                  size={18}
                  className={cn(
                    'shrink-0 transition-colors',
                    active ? item.color : 'text-current'
                  )}
                />
                {sidebarAberta && <span>{item.label}</span>}
                {active && sidebarAberta && (
                  <div className="ml-auto w-1.5 h-1.5 rounded-full bg-violet-400" />
                )}
              </Link>
            )
          })}
        </nav>

        {/* Nav inferior */}
        <div className="border-t border-white/5 py-3 px-2 space-y-1">
          {bottomItems.map((item) => {
            const active = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200',
                  active
                    ? 'bg-white/10 text-white'
                    : 'text-white/40 hover:text-white hover:bg-white/5'
                )}
              >
                <item.icon size={16} className="shrink-0" />
                {sidebarAberta && <span>{item.label}</span>}
              </Link>
            )
          })}
          <button className="flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium text-white/30 hover:text-red-400 hover:bg-red-500/10 transition-all duration-200 w-full">
            <LogOut size={16} className="shrink-0" />
            {sidebarAberta && <span>Sair</span>}
          </button>
        </div>
      </aside>
    </>
  )
}
