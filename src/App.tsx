import { useState } from 'react'
import { useAccount } from 'wagmi'
import Header from './components/Header'
import Dashboard from './components/Dashboard'
import TradingBots from './components/TradingBots'
import DeSci from './components/DeSci'
import Portfolio from './components/Portfolio'
import WalletConnect from './components/WalletConnect'

type View = 'dashboard' | 'trading' | 'desci' | 'portfolio'

function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard')
  const { isConnected } = useAccount()

  if (!isConnected) {
    return <WalletConnect />
  }

  return (
    <div className="min-h-screen bg-bg">
      <Header currentView={currentView} onViewChange={setCurrentView} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {currentView === 'dashboard' && <Dashboard onNavigate={setCurrentView} />}
        {currentView === 'trading' && <TradingBots />}
        {currentView === 'desci' && <DeSci />}
        {currentView === 'portfolio' && <Portfolio />}
      </main>

      {/* Floating background elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 sm:w-64 sm:h-64 bg-accent/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-20 right-10 w-32 h-32 sm:w-64 sm:h-64 bg-primary/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 w-32 h-32 sm:w-96 sm:h-96 bg-accent/5 rounded-full blur-3xl animate-float" />
      </div>
    </div>
  )
}

export default App