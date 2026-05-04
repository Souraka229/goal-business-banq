import { ArrowLeft, Send, Plus, FileText, Receipt, Wallet, Snowflake, TrendingUp, PiggyBank, CreditCard } from 'lucide-react';

interface EpargneProps {
  onNavigate: (screen: 'dashboard' | 'revenus' | 'epargne' | 'apprentissage') => void;
}

const quickActions = [
  { id: 1, icon: Send, label: 'Send Money' },
  { id: 2, icon: Plus, label: 'Topup' },
  { id: 3, icon: FileText, label: 'Statements' },
  { id: 4, icon: Receipt, label: 'Bills Pay' },
  { id: 5, icon: Wallet, label: 'Loans' },
  { id: 6, icon: Snowflake, label: 'Freeze Cards' },
  { id: 7, icon: TrendingUp, label: 'Limit Request' },
  { id: 8, icon: PiggyBank, label: 'Deposits' },
];

export default function Epargne({ onNavigate }: EpargneProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#2d4a2d] via-[#1a2a1a] to-[#0d1a0d] pb-28">
      <div className="max-w-lg mx-auto px-4 pt-12">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => onNavigate('dashboard')}
            className="w-10 h-10 rounded-full bg-[#C8D900]/10 border border-[#C8D900]/20 flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5 text-[#C8D900]" />
          </button>
          <h1 className="text-white text-xl font-bold">Cards</h1>
        </div>

        {/* Credit Card */}
        <div className="relative mb-8">
          <div className="bg-gradient-to-br from-[#2d5a2d] via-[#3d6a3d] to-[#C8D900]/40 rounded-3xl p-6 aspect-[1.6/1] relative overflow-hidden">
            {/* Card Background Pattern */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-[#C8D900]/10 rounded-full -translate-y-1/2 translate-x-1/4" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#C8D900]/5 rounded-full translate-y-1/2 -translate-x-1/4" />
            
            <div className="relative h-full flex flex-col justify-between">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-white text-2xl font-bold">Janvis</p>
                  <p className="text-white text-2xl font-bold">David</p>
                </div>
                <div className="text-right">
                  <p className="text-white/80 text-lg font-bold tracking-wider">VISA</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2 mt-2">
                <CreditCard className="w-4 h-4 text-[#C8D900]" />
                <span className="text-white/70 text-sm">Credit</span>
              </div>

              <div className="mt-auto">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-white/60 text-xs mb-1">Valid thru</p>
                    <p className="text-white font-mono">12/30</p>
                  </div>
                  <p className="text-white font-mono text-lg tracking-wider">
                    7820 5500 0835 3501
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-6">
          <h3 className="text-white font-semibold mb-4">Quick Actions</h3>
          <div className="grid grid-cols-4 gap-3">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <button
                  key={action.id}
                  className="flex flex-col items-center gap-2 p-3 rounded-2xl bg-[#1a2a1a]/50 border border-[#C8D900]/10 hover:bg-[#C8D900]/10 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#C8D900]/10 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-[#C8D900]" />
                  </div>
                  <span className="text-white/70 text-[10px] font-medium text-center leading-tight">
                    {action.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Add Cards Button */}
        <button className="w-full py-4 bg-[#C8D900] rounded-full flex items-center justify-center gap-2 font-semibold text-[#0a0a0a] shadow-lg shadow-[#C8D900]/20 active:scale-[0.98] transition-transform">
          <Plus className="w-5 h-5" />
          Add Cards
        </button>
      </div>
    </div>
  );
}
