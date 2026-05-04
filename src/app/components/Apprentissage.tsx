import { ArrowLeft, Play, Clock, CheckCircle, TrendingUp, Award } from 'lucide-react';

interface ApprentissageProps {
  onNavigate: (screen: 'dashboard' | 'revenus' | 'epargne' | 'apprentissage') => void;
}

const capsules = [
  {
    id: 1,
    title: 'Comment gérer un gros contrat',
    duration: '2 min',
    category: 'Gestion',
    thumbnail: '💰',
    completed: true,
    gradient: 'from-[#C8D900] to-[#a8b900]',
  },
  {
    id: 2,
    title: 'Éviter la faillite après carrière',
    duration: '2 min',
    category: 'Prévention',
    thumbnail: '🛡️',
    completed: true,
    gradient: 'from-[#C8D900] to-[#a8b900]',
  },
  {
    id: 3,
    title: 'Investir intelligemment en Afrique',
    duration: '2 min',
    category: 'Investissement',
    thumbnail: '📈',
    completed: false,
    gradient: 'from-[#2a2a2a] to-[#1a1a1a]',
  },
  {
    id: 4,
    title: 'Les erreurs des footballeurs africains',
    duration: '2 min',
    category: 'Témoignages',
    thumbnail: '⚽',
    completed: false,
    gradient: 'from-[#2a2a2a] to-[#1a1a1a]',
  },
  {
    id: 5,
    title: 'Préparer sa reconversion',
    duration: '2 min',
    category: 'Carrière',
    thumbnail: '🎯',
    completed: false,
    gradient: 'from-[#2a2a2a] to-[#1a1a1a]',
  },
  {
    id: 6,
    title: "L'immobilier pour sportifs",
    duration: '2 min',
    category: 'Investissement',
    thumbnail: '🏠',
    completed: false,
    gradient: 'from-[#2a2a2a] to-[#1a1a1a]',
  },
];

export default function Apprentissage({ onNavigate }: ApprentissageProps) {
  const completedCount = capsules.filter((c) => c.completed).length;
  const progress = (completedCount / capsules.length) * 100;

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
          <h1 className="text-[#0a0a0a] text-3xl font-bold">L'Académie</h1>
        </div>

        <div className="bg-[#1a1a1a] rounded-3xl p-6 mb-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-white/60 text-sm mb-2">Votre progression</p>
              <div className="flex items-baseline gap-2">
                <span className="text-white text-4xl font-bold">{completedCount}</span>
                <span className="text-white/60 text-xl">/ {capsules.length}</span>
              </div>
            </div>
            <div className="relative w-24 h-24">
              <svg className="transform -rotate-90 w-24 h-24">
                <circle
                  cx="48"
                  cy="48"
                  r="40"
                  stroke="rgba(200, 217, 0, 0.2)"
                  strokeWidth="8"
                  fill="none"
                />
                <circle
                  cx="48"
                  cy="48"
                  r="40"
                  stroke="#C8D900"
                  strokeWidth="8"
                  fill="none"
                  strokeDasharray={`${2 * Math.PI * 40}`}
                  strokeDashoffset={`${2 * Math.PI * 40 * (1 - progress / 100)}`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-white text-xl font-bold">{progress.toFixed(0)}%</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 px-4 py-2 bg-[#C8D900]/20 rounded-xl w-fit">
            <Award className="w-5 h-5 text-[#C8D900]" />
            <span className="text-[#C8D900] text-sm font-semibold">Continue comme ça ! 🎯</span>
          </div>
        </div>

        <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
          <button className="px-5 py-2.5 bg-[#1a1a1a] text-white rounded-full text-sm font-semibold whitespace-nowrap">
            Tout
          </button>
          <button className="px-5 py-2.5 bg-[#1a1a1a]/60 text-white/60 rounded-full text-sm font-semibold whitespace-nowrap hover:bg-[#1a1a1a] hover:text-white transition-colors">
            Gestion
          </button>
          <button className="px-5 py-2.5 bg-[#1a1a1a]/60 text-white/60 rounded-full text-sm font-semibold whitespace-nowrap hover:bg-[#1a1a1a] hover:text-white transition-colors">
            Investissement
          </button>
          <button className="px-5 py-2.5 bg-[#1a1a1a]/60 text-white/60 rounded-full text-sm font-semibold whitespace-nowrap hover:bg-[#1a1a1a] hover:text-white transition-colors">
            Carrière
          </button>
        </div>

        <h3 className="text-[#0a0a0a] text-lg font-bold mb-4">Capsules Vidéo</h3>

        <div className="grid grid-cols-2 gap-4 mb-6">
          {capsules.map((capsule) => (
            <div
              key={capsule.id}
              className="bg-[#1a1a1a] rounded-3xl overflow-hidden hover:scale-105 transition-transform"
            >
              <div className={`relative h-40 bg-gradient-to-br ${capsule.gradient} flex items-center justify-center`}>
                <span className="text-6xl">{capsule.thumbnail}</span>
                {capsule.completed && (
                  <div className="absolute top-3 right-3 w-7 h-7 bg-[#C8D900] rounded-full flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-[#0a0a0a]" />
                  </div>
                )}
                <button className="absolute inset-0 flex items-center justify-center bg-black/20 hover:bg-black/30 transition-colors">
                  <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-lg">
                    <Play className="w-7 h-7 text-[#0a0a0a] ml-1" fill="#0a0a0a" />
                  </div>
                </button>
              </div>

              <div className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2 py-1 bg-[#C8D900]/20 rounded-full text-[#C8D900] text-xs font-semibold">
                    {capsule.category}
                  </span>
                  <div className="flex items-center gap-1 text-white/40 text-xs">
                    <Clock className="w-3 h-3" />
                    <span>{capsule.duration}</span>
                  </div>
                </div>
                <h4 className="text-white font-bold text-sm leading-tight">{capsule.title}</h4>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-[#1a1a1a] rounded-3xl p-6">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 bg-[#C8D900] rounded-2xl flex items-center justify-center flex-shrink-0">
              <TrendingUp className="w-7 h-7 text-[#0a0a0a]" />
            </div>
            <div className="flex-1">
              <h4 className="text-white font-bold text-lg mb-2">Coaching Personnalisé</h4>
              <p className="text-white/80 text-sm mb-4 leading-relaxed">
                Besoin de conseils adaptés à votre situation ? Nos experts financiers sont là pour vous.
              </p>
              <button className="px-6 py-3 bg-[#C8D900] text-[#0a0a0a] rounded-2xl font-bold text-sm hover:bg-[#d4e500] transition-colors">
                Réserver une session
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
