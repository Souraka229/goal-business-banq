import { ArrowLeft, TrendingUp, ArrowDownRight, DollarSign, Users, Award } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Cell } from 'recharts';

interface RevenusProps {
  onNavigate: (screen: 'dashboard' | 'revenus' | 'epargne' | 'apprentissage') => void;
}

const chartData = [
  { id: 1, month: 'Jan', amount: 8500000 },
  { id: 2, month: 'Fév', amount: 9200000 },
  { id: 3, month: 'Mar', amount: 11000000 },
  { id: 4, month: 'Avr', amount: 10500000 },
  { id: 5, month: 'Mai', amount: 12500000 },
];

const transactions = [
  { id: 1, type: 'Salaire Club', amount: 8000000, date: '01 Mai 2026', icon: DollarSign },
  { id: 2, type: 'Prime Match', amount: 2500000, date: '15 Mai 2026', icon: Award },
  { id: 3, type: 'Sponsoring Nike', amount: 1500000, date: '20 Mai 2026', icon: Users },
  { id: 4, type: 'Bonus Performance', amount: 500000, date: '25 Mai 2026', icon: TrendingUp },
];

export default function Revenus({ onNavigate }: RevenusProps) {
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
          <h1 className="text-[#0a0a0a] text-3xl font-bold">Mes Revenus</h1>
        </div>

        <div className="bg-[#1a1a1a] rounded-3xl p-6 mb-6">
          <p className="text-white/60 text-sm font-medium mb-2">Revenus du mois</p>
          <div className="flex items-baseline gap-3 mb-4">
            <h2 className="text-white text-4xl font-bold">12 500 000</h2>
            <span className="text-white/60 text-lg">FCFA</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[#C8D900]/20 rounded-full">
              <TrendingUp className="w-4 h-4 text-[#C8D900]" />
              <span className="text-[#C8D900] text-sm font-semibold">+19% vs mois dernier</span>
            </div>
          </div>
        </div>

        <div className="bg-[#1a1a1a] rounded-3xl p-6 mb-6">
          <h3 className="text-white text-lg font-bold mb-6">Évolution des Revenus</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 5, right: 0, bottom: 5, left: -20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                <XAxis
                  dataKey="month"
                  stroke="rgba(255,255,255,0.4)"
                  tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 12 }}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="rgba(255,255,255,0.4)"
                  tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 12 }}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `${(value / 1000000).toFixed(0)}M`}
                />
                <Bar dataKey="amount" radius={[12, 12, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell
                      key={`cell-${entry.id}`}
                      fill={index === chartData.length - 1 ? '#C8D900' : 'rgba(200, 217, 0, 0.3)'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-[#1a1a1a] rounded-3xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-white text-lg font-bold">Détail des Entrées</h3>
            <select className="text-sm text-white/60 bg-[#2a2a2a] border border-white/10 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#C8D900]">
              <option>Mai 2026</option>
              <option>Avril 2026</option>
              <option>Mars 2026</option>
            </select>
          </div>

          <div className="space-y-3">
            {transactions.map((transaction) => {
              const Icon = transaction.icon;
              return (
                <div
                  key={transaction.id}
                  className="flex items-center gap-4 p-4 bg-[#2a2a2a] rounded-2xl hover:bg-[#3a3a3a] transition-colors"
                >
                  <div className="w-12 h-12 bg-[#C8D900]/20 rounded-xl flex items-center justify-center">
                    <Icon className="w-6 h-6 text-[#C8D900]" />
                  </div>
                  <div className="flex-1">
                    <p className="text-white font-semibold mb-0.5">{transaction.type}</p>
                    <p className="text-white/40 text-sm">{transaction.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[#C8D900] font-bold">
                      +{transaction.amount.toLocaleString()}
                    </p>
                    <p className="text-white/40 text-sm">FCFA</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 pt-6 border-t border-white/10">
            <div className="flex items-center justify-between">
              <p className="text-white font-semibold">Total</p>
              <p className="text-white text-2xl font-bold">12 500 000 FCFA</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
