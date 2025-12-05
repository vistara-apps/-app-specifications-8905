import { Menu, X, LayoutDashboard, Bot, Microscope, Wallet as WalletIcon } from 'lucide-react'
import { useState } from 'react'
import { useAccount, useDisconnect } from 'wagmi'

type View = 'dashboard' | 'trading' | 'desci' | 'portfolio'

interface HeaderProps {
  currentView: View
  onViewChange: (view: View) => void
}

export default function Header({ currentView, onViewChange }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { address } = useAccount()
  const { disconnect } = useDisconnect()

  const navigation = [
    { name: 'Dashboard', view: 'dashboard' as View, icon: LayoutDashboard },
    { name: 'Trading Bots', view: 'trading' as View, icon: Bot },
    { name: 'DeSci', view: 'desci' as View, icon: Microscope },
    { name: 'Portfolio', view: 'portfolio' as View, icon: WalletIcon },
  ]

  return (
    <header className="glass-card border-b border-white/10 sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center">
              <span className="text-lg sm:text-xl font-bold">A</span>
            </div>
            <span className="text-base sm:text-lg font-bold hidden sm:inline">Abstract AI</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navigation.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.view}
                  onClick={() => onViewChange(item.view)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                    currentView === item.view
                      ? 'bg-accent/20 text-accent'
                      : 'text-text-secondary hover:bg-white/5 hover:text-text'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.name}
                </button>
              )
            })}
          </div>

          {/* Wallet Address & Disconnect */}
          <div className="hidden md:flex items-center gap-3">
            <div className="glass-card px-4 py-2 rounded-lg text-sm">
              {address?.slice(0, 6)}...{address?.slice(-4)}
            </div>
            <button
              onClick={() => disconnect()}
              className="btn-ghost py-2 px-4 text-sm"
            >
              Disconnect
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-white/5"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-white/10">
            <div className="space-y-1">
              {navigation.map((item) => {
                const Icon = item.icon
                return (
                  <button
                    key={item.view}
                    onClick={() => {
                      onViewChange(item.view)
                      setMobileMenuOpen(false)
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                      currentView === item.view
                        ? 'bg-accent/20 text-accent'
                        : 'text-text-secondary hover:bg-white/5 hover:text-text'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    {item.name}
                  </button>
                )
              })}
            </div>
            <div className="mt-4 pt-4 border-t border-white/10">
              <div className="glass-card px-4 py-2 rounded-lg text-sm mb-3">
                {address?.slice(0, 6)}...{address?.slice(-4)}
              </div>
              <button
                onClick={() => disconnect()}
                className="w-full btn-secondary"
              >
                Disconnect Wallet
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}