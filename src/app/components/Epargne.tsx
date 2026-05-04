import { ArrowLeft, Shield, TrendingUp, PiggyBank, Settings, Plus, Lock } from 'lucide-react';
import { useState } from 'react';

interface EpargneProps {
  onNavigate: (screen: 'dashboard' | 'revenus' | 'epargne' | 'apprentissage') => void;
}

export default function Epargne({ onNavigate }: EpargneProps) {
  const [autoSavePercentage, setAutoSavePercentage] = useState(30);
  const [showSettings, setShowSettings] = useState(false);

  const coffres = [
    {
      id: 1,
      name: 'Retraite Sportive',
      description: 'Fonds bloqués pour transition post-carrière',
      amount: 4500000,
      target: 10000000,
      icon: Shield,
      color: '#C8D900',
      locked: true,
    },
    {
      id: 2,
      name: 'Investissement Futur',
      description: 'Capital pour projets entrepreneuriaux',
      amount: 2800000,
      target: 5000000,
      icon: TrendingUp,
      color: '#C8D900',
      locked: false,
    },
    {
      id: 3,
      name: 'Urgence Blessure',
      description: 'Fonds de sécurité immédiatement disponible',
      amount: 1200000,
      target: 2000000,
      icon: PiggyBank,
      color: '#C8D900',
      locked: false,
    },
  ];

  const totalEpargne = coffres.reduce((sum, coffre) => sum + coffre.amount, 0);

  return (
    <div className="min-h-screen bg-[#C8D900] pb-28">
      <div className="max-w-md mx-auto px-6 pt-16">
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => onNavigate('dashboard')}
            className="w-11 h-11 bg-[#1a1a1a] rounded-2xl flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <h1 className="text-[#0a0a0a] text-3xl font-bold">Mon Épargne</h1>
        </div>

        <div className="bg-[#1a1a1a] rounded-3xl p-6 mb-6">
          <p className="text-white/60 text-sm font-medium mb-2">Total Épargné</p>
          <div className="flex items-baseline gap-3 mb-6">
            <h2 className="text-white text-4xl font-bold">{totalEpargne.toLocaleString()}</h2>
            <span className="text-white/60 text-lg">FCFA</span>
          </div>

          <div className="bg-[#2a2a2a] rounded-2xl p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#C8D900] rounded-xl flex items-center justify-center">
                  <Settings className="w-5 h-5 text-[#0a0a0a]" />
                </div>
                <span className="text-white font-semibold">Épargne Automatique</span>
              </div>
              <button
                onClick={() => setShowSettings(!showSettings)}
                className="text-[#C8D900] text-sm font-semibold"
              >
                {showSettings ? 'OK' : 'Modifier'}
              </button>
            </div>
            <p className="text-white/60 text-sm mb-4">
              {autoSavePercentage}% de chaque revenu est automatiquement épargné
            </p>

            {showSettings && (
              <div className="pt-4 border-t border-white/10">
                <input
                  type="range"
                  min="0"
                  max="50"
                  value={autoSavePercentage}
                  onChange={(e) => setAutoSavePercentage(Number(e.target.value))}
                  className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, #C8D900 0%, #C8D900 ${autoSavePercentage * 2}%, rgba(255,255,255,0.2) ${autoSavePercentage * 2}%, rgba(255,255,255,0.2) 100%)`
                  }}
                />
                <div className="flex justify-between text-white/40 text-xs mt-2">
                  <span>0%</span>
                  <span>25%</span>
                  <span>50%</span>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[#0a0a0a] text-lg font-bold">Mes Coffres</h3>
          <button className="flex items-center gap-2 px-4 py-2 bg-[#1a1a1a] rounded-xl">
            <Plus className="w-4 h-4 text-white" />
            <span className="text-white text-sm font-semibold">Nouveau</span>
          </button>
        </div>

        <div className="space-y-4">
          {coffres.map((coffre) => {
            const Icon = coffre.icon;
            const progress = (coffre.amount / coffre.target) * 100;

            return (
              <div
                key={coffre.id}
                className="bg-[#1a1a1a] rounded-3xl p-6 hover:bg-[#1a1a1a]/95 transition-all"
              >
                <div className="flex items-start justify-between mb-5">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-[#C8D900]/20 rounded-2xl flex items-center justify-center flex-shrink-0">
                      <Icon className="w-7 h-7 text-[#C8D900]" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="text-white text-lg font-bold">{coffre.name}</h4>
                        {coffre.locked && (
                          <div className="flex items-center gap-1 px-2 py-1 bg-[#C8D900]/20 rounded-full">
                            <Lock className="w-3 h-3 text-[#C8D900]" />
                            <span className="text-[#C8D900] text-xs font-semibold">Bloqué</span>
                          </div>
                        )}
                      </div>
                      <p className="text-white/60 text-sm">{coffre.description}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-white/60">Progression</span>
                    <span className="text-white font-semibold">{progress.toFixed(0)}%</span>
                  </div>
                  <div className="w-full h-3 bg-[#2a2a2a] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500 bg-[#C8D900]"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between pt-2">
                    <p className="text-white font-bold text-xl">
                      {coffre.amount.toLocaleString()} FCFA
                    </p>
                    <p className="text-white/60 text-sm">
                      sur {(coffre.target / 1000000).toFixed(0)}M FCFA
                    </p>
                  </div>
                </div>

                {!coffre.locked && (
                  <button className="w-full mt-5 py-3 bg-[#C8D900] text-[#0a0a0a] rounded-2xl font-bold text-sm hover:bg-[#d4e500] transition-colors">
                    Ajouter des fonds
                  </button>
                )}
              </div>
            );
          })}
        </div>

        <div className="bg-[#1a1a1a] rounded-3xl p-6 mt-6">
          <h4 className="text-white font-bold text-lg mb-2">💡 Conseil du jour</h4>
          <p className="text-white/80 text-sm leading-relaxed">
            Avec une épargne de {autoSavePercentage}%, vous êtes sur la bonne voie pour sécuriser votre avenir.
            Les experts recommandent d'épargner au moins 30% de vos revenus pendant votre carrière sportive.
          </p>
        </div>
      </div>
    </div>
  );
}
