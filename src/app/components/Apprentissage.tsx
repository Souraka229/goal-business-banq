import { ArrowLeft, Search as SearchIcon, TrendingUp, Clock, Users, CreditCard, Wallet, PiggyBank } from 'lucide-react';
import { useState } from 'react';

interface ApprentissageProps {
  onNavigate: (screen: 'dashboard' | 'revenus' | 'epargne' | 'apprentissage') => void;
}

const recentSearches = ['Transfer', 'Nike Payment', 'Alina'];

const categories = [
  { id: 1, icon: CreditCard, label: 'Cards', color: 'bg-[#C8D900]' },
  { id: 2, icon: Users, label: 'Contacts', color: 'bg-[#3d6a3d]' },
  { id: 3, icon: TrendingUp, label: 'Investments', color: 'bg-[#2d5a2d]' },
  { id: 4, icon: Wallet, label: 'Accounts', color: 'bg-[#4a7a4a]' },
  { id: 5, icon: PiggyBank, label: 'Savings', color: 'bg-[#5a8a5a]' },
  { id: 6, icon: Clock, label: 'Recurring', color: 'bg-[#6a9a6a]' },
];

const suggestions = [
  { id: 1, title: 'Send money to family', desc: 'Quick transfer to saved contacts' },
  { id: 2, title: 'Pay your bills', desc: 'Electricity, water, internet...' },
  { id: 3, title: 'Request money', desc: 'Send a payment request' },
  { id: 4, title: 'Check statements', desc: 'View your account history' },
];

export default function Apprentissage({ onNavigate }: ApprentissageProps) {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#2d4a2d] via-[#1a2a1a] to-[#0d1a0d] pb-28">
      <div className="max-w-lg mx-auto px-4 pt-12">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => onNavigate('dashboard')}
            className="w-10 h-10 rounded-full bg-[#C8D900]/10 border border-[#C8D900]/20 flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5 text-[#C8D900]" />
          </button>
          <h1 className="text-white text-xl font-bold">Search</h1>
        </div>

        {/* Search Bar */}
        <div className="relative mb-6">
          <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
          <input
            type="text"
            placeholder="Search transactions, contacts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-14 bg-[#1a2a1a]/50 border border-[#C8D900]/10 rounded-2xl pl-12 pr-4 text-white placeholder:text-white/40 focus:outline-none focus:border-[#C8D900]/30"
          />
        </div>

        {/* Recent Searches */}
        <div className="mb-8">
          <h3 className="text-white/50 text-xs uppercase tracking-wider mb-3">Recent Searches</h3>
          <div className="flex flex-wrap gap-2">
            {recentSearches.map((search, index) => (
              <button
                key={index}
                className="px-4 py-2 bg-[#1a2a1a]/50 border border-[#C8D900]/10 rounded-full text-white text-sm"
              >
                {search}
              </button>
            ))}
          </div>
        </div>

        {/* Categories */}
        <div className="mb-8">
          <h3 className="text-white/50 text-xs uppercase tracking-wider mb-3">Categories</h3>
          <div className="grid grid-cols-3 gap-3">
            {categories.map((cat) => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.id}
                  className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-[#1a2a1a]/50 border border-[#C8D900]/10 hover:bg-[#C8D900]/10 transition-colors"
                >
                  <div className={`w-12 h-12 rounded-xl ${cat.color} flex items-center justify-center`}>
                    <Icon className="w-6 h-6 text-[#0a0a0a]" />
                  </div>
                  <span className="text-white text-xs font-medium">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Suggestions */}
        <div>
          <h3 className="text-white/50 text-xs uppercase tracking-wider mb-3">Suggestions</h3>
          <div className="space-y-2">
            {suggestions.map((sug) => (
              <button
                key={sug.id}
                className="w-full flex items-center gap-4 p-4 rounded-2xl bg-[#1a2a1a]/50 border border-[#C8D900]/10 text-left hover:bg-[#C8D900]/10 transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-[#C8D900]/20 flex items-center justify-center">
                  <SearchIcon className="w-5 h-5 text-[#C8D900]" />
                </div>
                <div>
                  <p className="text-white text-sm font-medium">{sug.title}</p>
                  <p className="text-white/40 text-xs">{sug.desc}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
