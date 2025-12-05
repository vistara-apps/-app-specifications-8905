import { TrendingUp, Bot, Microscope, DollarSign, ArrowRight } from 'lucide-react'

interface DashboardProps {
  onNavigate: (view: 'trading' | 'desci' | 'portfolio') => void
}

export default function Dashboard({ onNavigate }: DashboardProps) {
  const stats = [
    { label: 'Total Portfolio Value', value: '$12,450.00', change: '+12.5%', icon: DollarSign, color: 'text-accent' },
    { label: 'Active Trading Bots', value: '3', change: '2 profitable', icon: Bot, color: 'text-primary' },
    { label: 'DeSci Contributions', value: '24h', change: '$45.20 earned', icon: Microscope, color: 'text-accent' },
    { label: 'Monthly Returns', value: '+18.2%', change: 'vs last month', icon: TrendingUp, color: 'text-success' },
  ]

  const quickActions = [
    {
      title: 'Deploy New Trading Bot',
      description: 'Start automated AI-powered trading',
      icon: Bot,
      action: () => onNavigate('trading'),
      color: 'from-accent/20 to-primary/20',
    },
    {
      title: 'Contribute to DeSci',
      description: 'Share compute or data for rewards',
      icon: Microscope,
      action: () => onNavigate('desci'),
      color: 'from-primary/20 to-accent/20',
    },
  ]

  return (
    <div className="space-y-6 sm:space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2">Welcome Back</h1>
        <p className="text-sm sm:text-base text-text-secondary">Your AI-powered financial dashboard</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.label} className="glass-card rounded-lg p-4 sm:p-6 shadow-card hover:shadow-glow transition-all">
              <div className="flex items-start justify-between mb-3 sm:mb-4">
                <div className={`p-2 sm:p-3 bg-accent/10 rounded-lg ${stat.color}`}>
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
              </div>
              <div className="text-xl sm:text-2xl font-bold mb-1">{stat.value}</div>
              <div className="text-xs sm:text-sm text-text-secondary mb-1">{stat.label}</div>
              <div className="text-xs sm:text-sm text-accent">{stat.change}</div>
            </div>
          )
        })}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {quickActions.map((action) => {
            const Icon = action.icon
            return (
              <button
                key={action.title}
                onClick={action.action}
                className="glass-card rounded-lg p-6 sm:p-8 shadow-card hover:shadow-glow transition-all text-left group"
              >
                <div className={`inline-flex p-3 sm:p-4 bg-gradient-to-br ${action.color} rounded-lg mb-4`}>
                  <Icon className="w-6 h-6 sm:w-8 sm:h-8 text-accent" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold mb-2 group-hover:text-accent transition-colors">
                  {action.title}
                </h3>
                <p className="text-sm sm:text-base text-text-secondary mb-4">{action.description}</p>
                <div className="flex items-center gap-2 text-accent">
                  <span className="text-sm font-semibold">Get Started</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Recent Activity */}
      <div>
        <h2 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6">Recent Activity</h2>
        <div className="glass-card rounded-lg p-4 sm:p-6 shadow-card">
          <div className="space-y-4">
            {[
              { type: 'Trade', desc: 'Bot Alpha executed buy order', time: '2 min ago', status: 'success' },
              { type: 'DeSci', desc: 'Contributed 4h compute to Project Nexus', time: '1 hour ago', status: 'success' },
              { type: 'Reward', desc: 'Earned $12.50 from DeSci contributions', time: '3 hours ago', status: 'success' },
            ].map((activity, i) => (
              <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-0 pb-4 border-b border-white/10 last:border-0 last:pb-0">
                <div className="flex-1">
                  <div className="font-semibold text-sm sm:text-base">{activity.type}</div>
                  <div className="text-xs sm:text-sm text-text-secondary">{activity.desc}</div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs sm:text-sm text-text-secondary">{activity.time}</span>
                  <span className="px-2 py-1 bg-success/20 text-success text-xs rounded">Success</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}