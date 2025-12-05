import { useState } from 'react'
import { Bot, Plus, Play, Pause, TrendingUp, Settings } from 'lucide-react'

interface TradingBot {
  id: string
  name: string
  strategy: string
  status: 'active' | 'paused' | 'stopped'
  allocation: string
  performance: string
  trades: number
}

export default function TradingBots() {
  const [bots, setBots] = useState<TradingBot[]>([
    {
      id: '1',
      name: 'Alpha Trader',
      strategy: 'Momentum Trading',
      status: 'active',
      allocation: '$5,000',
      performance: '+24.5%',
      trades: 142,
    },
    {
      id: '2',
      name: 'Beta Scalper',
      strategy: 'High-Frequency Scalping',
      status: 'active',
      allocation: '$3,500',
      performance: '+18.2%',
      trades: 387,
    },
    {
      id: '3',
      name: 'Gamma Swing',
      strategy: 'Swing Trading',
      status: 'paused',
      allocation: '$2,000',
      performance: '+12.1%',
      trades: 56,
    },
  ])

  const [showCreateModal, setShowCreateModal] = useState(false)

  const toggleBotStatus = (id: string) => {
    setBots(bots.map(bot => {
      if (bot.id === id) {
        return {
          ...bot,
          status: bot.status === 'active' ? 'paused' : 'active'
        }
      }
      return bot
    }))
  }

  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2">Trading Bots</h1>
          <p className="text-sm sm:text-base text-text-secondary">AI-powered automated trading strategies</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="btn-primary flex items-center justify-center gap-2 w-full sm:w-auto"
        >
          <Plus className="w-5 h-5" />
          Deploy New Bot
        </button>
      </div>

      {/* Bots Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
        {bots.map((bot) => (
          <div key={bot.id} className="glass-card rounded-lg p-4 sm:p-6 shadow-card hover:shadow-glow transition-all">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 sm:p-3 bg-accent/10 rounded-lg">
                  <Bot className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-base sm:text-lg">{bot.name}</h3>
                  <p className="text-xs sm:text-sm text-text-secondary">{bot.strategy}</p>
                </div>
              </div>
              <span className={`px-2 py-1 rounded text-xs ${
                bot.status === 'active' ? 'bg-success/20 text-success' :
                bot.status === 'paused' ? 'bg-warning/20 text-warning' :
                'bg-error/20 text-error'
              }`}>
                {bot.status}
              </span>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex justify-between items-center">
                <span className="text-xs sm:text-sm text-text-secondary">Allocation</span>
                <span className="font-semibold text-sm sm:text-base">{bot.allocation}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs sm:text-sm text-text-secondary">Performance</span>
                <span className="font-semibold text-success text-sm sm:text-base flex items-center gap-1">
                  <TrendingUp className="w-4 h-4" />
                  {bot.performance}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs sm:text-sm text-text-secondary">Total Trades</span>
                <span className="font-semibold text-sm sm:text-base">{bot.trades}</span>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => toggleBotStatus(bot.id)}
                className="flex-1 btn-secondary flex items-center justify-center gap-2 py-2 text-sm"
              >
                {bot.status === 'active' ? (
                  <>
                    <Pause className="w-4 h-4" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    Activate
                  </>
                )}
              </button>
              <button className="btn-ghost p-2">
                <Settings className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Create Bot Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="glass-card rounded-lg p-6 sm:p-8 max-w-md w-full shadow-glow">
            <h2 className="text-xl sm:text-2xl font-bold mb-6">Deploy New Trading Bot</h2>
            
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-semibold mb-2">Bot Name</label>
                <input
                  type="text"
                  placeholder="e.g., Delta Trader"
                  className="w-full bg-surface border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-accent transition-colors"
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold mb-2">Strategy</label>
                <select className="w-full bg-surface border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-accent transition-colors">
                  <option>Momentum Trading</option>
                  <option>High-Frequency Scalping</option>
                  <option>Swing Trading</option>
                  <option>Arbitrage</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-semibold mb-2">Initial Allocation</label>
                <input
                  type="number"
                  placeholder="1000"
                  className="w-full bg-surface border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-accent transition-colors"
                />
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowCreateModal(false)}
                className="flex-1 btn-secondary"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowCreateModal(false)
                  // Add bot creation logic here
                }}
                className="flex-1 btn-primary"
              >
                Deploy Bot
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}