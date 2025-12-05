import { Wallet, Sparkles, Shield } from 'lucide-react'
import { useConnect } from 'wagmi'

export default function WalletConnect() {
  const { connect, connectors } = useConnect()

  const handleConnect = () => {
    const connector = connectors[0]
    if (connector) {
      connect({ connector })
    }
  }

  return (
    <div className="min-h-screen bg-bg flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8 sm:mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-accent/20 rounded-full mb-4 sm:mb-6">
            <Sparkles className="w-8 h-8 sm:w-10 sm:h-10 text-accent" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold mb-3 sm:mb-4 bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
            Abstract AI Financial Suite
          </h1>
          <p className="text-sm sm:text-base text-text-secondary">
            Automated, intelligent financial tools for passive income on Abstract Testnet
          </p>
        </div>

        <div className="glass-card rounded-lg p-6 sm:p-8 shadow-card mb-6">
          <h2 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6">Connect Your Wallet</h2>
          
          <button
            onClick={handleConnect}
            className="w-full btn-primary flex items-center justify-center gap-3 mb-4"
          >
            <Wallet className="w-5 h-5" />
            Connect Abstract Global Wallet
          </button>

          <div className="space-y-3 sm:space-y-4 mt-6 sm:mt-8">
            <div className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-sm sm:text-base">Gasless Transactions</h3>
                <p className="text-xs sm:text-sm text-text-secondary">No gas fees with native account abstraction</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-sm sm:text-base">Social Login</h3>
                <p className="text-xs sm:text-sm text-text-secondary">Email, passkeys, or social accounts</p>
              </div>
            </div>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-center text-text-secondary">
          By connecting, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    </div>
  )
}