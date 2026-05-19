'use client'

import { Menu, Bell, Search, Moon, Sun } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAppStore } from '@/stores/appStore'

interface HeaderProps {
  titulo?: string
  subtitulo?: string
}

export function Header({ titulo, subtitulo }: HeaderProps) {
  const { setSidebarAberta, sidebarAberta, notificacoes, tema, toggleTema } = useAppStore()
  const naoLidas = notificacoes.filter((n) => !n.lida).length

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between h-16 px-4 lg:px-6 border-b border-white/5 bg-[#080812]/80 backdrop-blur-sm">
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={() => setSidebarAberta(!sidebarAberta)}
          className="lg:hidden"
        >
          <Menu size={18} />
        </Button>
        <div>
          {titulo && <h1 className="text-lg font-bold text-white leading-tight">{titulo}</h1>}
          {subtitulo && <p className="text-xs text-white/40">{subtitulo}</p>}
        </div>
      </div>

      <div className="flex items-center gap-2">
        {/* Search */}
        <Button variant="ghost" size="icon-sm" className="hidden sm:flex">
          <Search size={16} />
        </Button>

        {/* Tema */}
        <Button variant="ghost" size="icon-sm" onClick={toggleTema}>
          {tema === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
        </Button>

        {/* Notificações */}
        <Button variant="ghost" size="icon-sm" className="relative">
          <Bell size={16} />
          {naoLidas > 0 && (
            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-red-500 text-[9px] font-bold flex items-center justify-center text-white">
              {naoLidas > 9 ? '9+' : naoLidas}
            </span>
          )}
        </Button>
      </div>
    </header>
  )
}
