import { Wallet, TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight } from 'lucide-react'

export default function Portfolio() {
  const assets = [
    { symbol: 'ETH', name: 'Ethereum', balance: '2.45', value: '$4,850.00', change: '+5.2%', trend: 'up' },
    { symbol: 'USDC', name: 'USD Coin', balance: '5,000', value: '$5,000.00', change: '0.0%', trend: 'neutral' },
    { symbol: 'ABS', name: 'Abstract Token', balance: '1,250', value: '$2,600.00', change: '+12.8%', trend: 'up' },
  ]

  const transactions = [
    { type: 'Deposit', asset: 'ETH', amount: '+0.5', value: '$990.00', time: '2 hours ago', status: 'confirmed' },
    { type: 'Trade', asset: 'ABS', amount: '+250', value: '$520.00', time: '5 hours ago', status: 'confirmed' },
    { type: 'Reward', asset: 'USDC', amount: '+12.50', value: '$12.50', time: '1 day ago', status: 'confirmed' },
    { type: 'Withdrawal', asset: 'ETH', amount: '-0.2', value: '$396.00', time: '2 days ago', status: 'confirmed' },
  ]

  return (
    <div className="space-y-6 sm:space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2">Portfolio</h1>
        <p className="text-sm sm:text-base text-text-secondary">Track your assets and transactions</p>
      </div>

      {/* Total Value Card */}
      <div className="glass-card rounded-lg p-6 sm:p-8 shadow-card glow-border">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 bg-accent/10 rounded-lg">
            <Wallet className="w-6 h-6 sm:w-8 sm:h-8 text-accent" />
          </div>
          <div>
            <div className="text-sm text-text-secondary">Total Portfolio Value</div>
            <div className="text-3xl sm:text-4xl font-bold">$12,450.00</div>
          </div>
        </div>
        <div className="flex items-center gap-2 text-success">
          <TrendingUp className="w-5 h-5" />
          <span className="font-semibold">+12.5% ($1,385.00)</span>
          <span className="text-text-secondary text-sm">this month</span>
        </div>
      </div>

      {/* Assets */}
      <div>
        <h2 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6">Your Assets</h2>
        <div className="glass-card rounded-lg overflow-hidden shadow-card">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-surface/50 border-b border-white/10">
                <tr>
                  <th className="text-left px-4 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm font-semibold">Asset</th>
                  <th className="text-right px-4 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm font-semibold">Balance</th>
                  <th className="text-right px-4 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm font-semibold">Value</th>
                  <th className="text-right px-4 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm font-semibold">24h Change</th>
                </tr>
              </thead>
              <tbody>
                {assets.map((asset) => (
                  <tr key={asset.symbol} className="border-b border-white/10 last:border-0 hover:bg-white/5 transition-colors">
                    <td className="px-4 sm:px-6 py-3 sm:py-4">
                      <div>
                        <div className="font-semibold text-sm sm:text-base">{asset.symbol}</div>
                        <div className="text-xs sm:text-sm text-text-secondary">{asset.name}</div>
                      </div>
                    </td>
                    <td className="text-right px-4 sm:px-6 py-3 sm:py-4">
                      <div className="font-semibold text-sm sm:text-base">{asset.balance}</div>
                    </td>
                    <td className="text-right px-4 sm:px-6 py-3 sm:py-4">
                      <div className="font-semibold text-sm sm:text-base">{asset.value}</div>
                    </td>
                    <td className="text-right px-4 sm:px-6 py-3 sm:py-4">
                      <div className={`flex items-center justify-end gap-1 text-sm sm:text-base ${
                        asset.trend === 'up' ? 'text-success' : asset.trend === 'down' ? 'text-error' : 'text-text-secondary'
                      }`}>
                        {asset.trend === 'up' && <ArrowUpRight className="w-4 h-4" />}
                        {asset.trend === 'down' && <ArrowDownRight className="w-4 h-4" />}
                        <span className="font-semibold">{asset.change}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Recent Transactions */}
      <div>
        <h2 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6">Recent Transactions</h2>
        <div className="glass-card rounded-lg p-4 sm:p-6 shadow-card">
          <div className="space-y-4">
            {transactions.map((tx, i) => (
              <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-0 pb-4 border-b border-white/10 last:border-0 last:pb-0">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${
                    tx.type === 'Deposit' || tx.type === 'Reward' ? 'bg-success/10' : 'bg-accent/10'
                  }`}>
                    {tx.type === 'Deposit' || tx.type === 'Reward' ? (
                      <ArrowDownRight className="w-4 h-4 sm:w-5 sm:h-5 text-success" />
                    ) : (
                      <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 text-accent" />
                    )}
                  </div>
                  <div>
                    <div className="font-semibold text-sm sm:text-base">{tx.type}</div>
                    <div className="text-xs sm:text-sm text-text-secondary">{tx.asset} • {tx.time}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="text-right">
                    <div className="font-semibold text-sm sm:text-base">{tx.amount}</div>
                    <div className="text-xs sm:text-sm text-text-secondary">{tx.value}</div>
                  </div>
                  <span className="px-2 py-1 bg-success/20 text-success text-xs rounded whitespace-nowrap">
                    {tx.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}