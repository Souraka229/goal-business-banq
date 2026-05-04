import { TrendingUp, Send, CreditCard, PiggyBank, Eye, EyeOff, ArrowUpRight, ArrowDownRight, Users, Zap } from 'lucide-react';
import { useState } from 'react';

interface DashboardProps {
  userProfile: {
    name: string;
    club: string;
    discipline: string;
  };
  onNavigate: (screen: 'dashboard' | 'revenus' | 'epargne' | 'apprentissage') => void;
}

export default function Dashboard({ userProfile, onNavigate }: DashboardProps) {
  const [showBalance, setShowBalance] = useState(true);

  return (
    <div className="min-h-screen bg-[#C8D900] pb-28">
      <div className="max-w-md mx-auto px-6 pt-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-[#0a0a0a]/60 text-sm font-medium mb-1">Bonjour,</p>
            <h1 className="text-[#0a0a0a] text-3xl font-bold">{userProfile.name || 'Champion'}</h1>
          </div>
          <div className="flex items-center gap-3">
            <button className="w-11 h-11 bg-[#1a1a1a] rounded-2xl flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
            </button>
            <button className="w-11 h-11 bg-[#1a1a1a] rounded-2xl flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white">
                <circle cx="12" cy="12" r="3" />
                <path d="M12 1v6m0 6v6" />
                <path d="m4.93 4.93 4.24 4.24m5.66 5.66 4.24 4.24" />
                <path d="M1 12h6m6 0h6" />
                <path d="m4.93 19.07 4.24-4.24m5.66-5.66 4.24-4.24" />
              </svg>
            </button>
          </div>
        </div>

        <div className="bg-[#1a1a1a] rounded-3xl p-6 mb-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-white/60 text-sm font-medium mb-2">Solde Total</p>
              <div className="flex items-baseline gap-3">
                <h2 className="text-white text-4xl font-bold">
                  {showBalance ? '12 500 000' : '••••••••'}
                </h2>
                <span className="text-white/60 text-lg">FCFA</span>
              </div>
            </div>
            <button
              onClick={() => setShowBalance(!showBalance)}
              className="w-11 h-11 bg-[#2a2a2a] rounded-xl flex items-center justify-center"
            >
              {showBalance ? (
                <Eye className="w-5 h-5 text-white/60" />
              ) : (
                <EyeOff className="w-5 h-5 text-white/60" />
              )}
            </button>
          </div>

          <div className="flex items-center gap-2 mb-6">
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[#C8D900]/20 rounded-full">
              <ArrowUpRight className="w-4 h-4 text-[#C8D900]" />
              <span className="text-[#C8D900] text-sm font-semibold">+15% ce mois</span>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-3">
            <button className="flex flex-col items-center gap-2 p-4 bg-[#2a2a2a] rounded-2xl hover:bg-[#3a3a3a] transition-colors">
              <div className="w-11 h-11 bg-[#C8D900] rounded-xl flex items-center justify-center">
                <Send className="w-5 h-5 text-[#0a0a0a]" />
              </div>
              <span className="text-white text-xs font-medium">Envoyer</span>
            </button>

            <button
              onClick={() => onNavigate('revenus')}
              className="flex flex-col items-center gap-2 p-4 bg-[#2a2a2a] rounded-2xl hover:bg-[#3a3a3a] transition-colors"
            >
              <div className="w-11 h-11 bg-[#C8D900] rounded-xl flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-[#0a0a0a]" />
              </div>
              <span className="text-white text-xs font-medium">Revenus</span>
            </button>

            <button
              onClick={() => onNavigate('epargne')}
              className="flex flex-col items-center gap-2 p-4 bg-[#2a2a2a] rounded-2xl hover:bg-[#3a3a3a] transition-colors"
            >
              <div className="w-11 h-11 bg-[#C8D900] rounded-xl flex items-center justify-center">
                <PiggyBank className="w-5 h-5 text-[#0a0a0a]" />
              </div>
              <span className="text-white text-xs font-medium">Épargne</span>
            </button>

            <button className="flex flex-col items-center gap-2 p-4 bg-[#2a2a2a] rounded-2xl hover:bg-[#3a3a3a] transition-colors">
              <div className="w-11 h-11 bg-[#C8D900] rounded-xl flex items-center justify-center">
                <Zap className="w-5 h-5 text-[#0a0a0a]" />
              </div>
              <span className="text-white text-xs font-medium">Plus</span>
            </button>
          </div>
        </div>

        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[#0a0a0a] text-lg font-bold">Transactions Récentes</h3>
            <button className="text-[#0a0a0a]/60 text-sm font-semibold">Tout voir</button>
          </div>

          <div className="space-y-3">
            <div className="bg-[#1a1a1a] rounded-2xl p-4 flex items-center gap-4">
              <div className="w-12 h-12 bg-[#C8D900]/20 rounded-xl flex items-center justify-center">
                <ArrowDownRight className="w-6 h-6 text-[#C8D900]" />
              </div>
              <div className="flex-1">
                <p className="text-white font-semibold mb-0.5">Salaire Club</p>
                <p className="text-white/40 text-sm">01 Mai 2026</p>
              </div>
              <div className="text-right">
                <p className="text-[#C8D900] font-bold">+8 000 000</p>
                <p className="text-white/40 text-sm">FCFA</p>
              </div>
            </div>

            <div className="bg-[#1a1a1a] rounded-2xl p-4 flex items-center gap-4">
              <div className="w-12 h-12 bg-[#C8D900]/20 rounded-xl flex items-center justify-center">
                <ArrowDownRight className="w-6 h-6 text-[#C8D900]" />
              </div>
              <div className="flex-1">
                <p className="text-white font-semibold mb-0.5">Prime Match</p>
                <p className="text-white/40 text-sm">15 Mai 2026</p>
              </div>
              <div className="text-right">
                <p className="text-[#C8D900] font-bold">+2 500 000</p>
                <p className="text-white/40 text-sm">FCFA</p>
              </div>
            </div>

            <div className="bg-[#1a1a1a] rounded-2xl p-4 flex items-center gap-4">
              <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                <Users className="w-6 h-6 text-white/60" />
              </div>
              <div className="flex-1">
                <p className="text-white font-semibold mb-0.5">Sponsoring Nike</p>
                <p className="text-white/40 text-sm">20 Mai 2026</p>
              </div>
              <div className="text-right">
                <p className="text-[#C8D900] font-bold">+1 500 000</p>
                <p className="text-white/40 text-sm">FCFA</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[#1a1a1a] rounded-3xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white text-lg font-bold">Score Financier</h3>
            <div className="px-3 py-1.5 bg-[#C8D900]/20 rounded-full">
              <span className="text-[#C8D900] text-sm font-bold">Excellent</span>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="relative w-28 h-28">
              <svg className="transform -rotate-90 w-28 h-28">
                <circle
                  cx="56"
                  cy="56"
                  r="48"
                  stroke="rgba(200, 217, 0, 0.2)"
                  strokeWidth="10"
                  fill="none"
                />
                <circle
                  cx="56"
                  cy="56"
                  r="48"
                  stroke="#C8D900"
                  strokeWidth="10"
                  fill="none"
                  strokeDasharray={`${2 * Math.PI * 48}`}
                  strokeDashoffset={`${2 * Math.PI * 48 * (1 - 0.72)}`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <span className="text-white text-3xl font-bold">72</span>
                  <p className="text-white/60 text-xs">/100</p>
                </div>
              </div>
            </div>

            <div className="flex-1">
              <p className="text-white/80 text-sm mb-4">
                Vous êtes sur la bonne voie ! Continuez à épargner régulièrement pour améliorer votre score.
              </p>
              <button className="text-[#C8D900] text-sm font-semibold">
                Voir les détails →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
