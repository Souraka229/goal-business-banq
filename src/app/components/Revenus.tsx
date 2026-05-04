import { ArrowLeft, Send, ArrowDownLeft, Filter, Calendar } from 'lucide-react';
import { useState } from 'react';

interface RevenusProps {
  onNavigate: (screen: 'dashboard' | 'revenus' | 'epargne' | 'apprentissage') => void;
}

const allTransactions = [
  { id: 1, name: 'Send Money to Kuraishi H.', txId: 'CJ49011UZ0', amount: -270000, time: '05:29 PM', date: 'Today' },
  { id: 2, name: 'Receive from Alina', txId: 'CJ79QZBUX4', amount: 750000, time: '12:37 PM', date: 'Today' },
  { id: 3, name: 'Payment to Nike Store', txId: 'CJ82PQLM21', amount: -53994, time: '09:15 AM', date: 'Today' },
  { id: 4, name: 'Salary Deposit', txId: 'CJ91MNOP56', amount: 2100000, time: '08:00 AM', date: 'Yesterday' },
  { id: 5, name: 'Send Money to Mark', txId: 'CJ23DEFG78', amount: -120000, time: '06:45 PM', date: 'Yesterday' },
  { id: 6, name: 'Cashback Reward', txId: 'CJ45HIJK90', amount: 15300, time: '02:30 PM', date: 'Yesterday' },
  { id: 7, name: 'Electric Bill Payment', txId: 'CJ67LMNO12', amount: -93600, time: '11:00 AM', date: '2 days ago' },
  { id: 8, name: 'Receive from Robert', txId: 'CJ89PQRS34', amount: 480000, time: '09:20 AM', date: '2 days ago' },
];

export default function Revenus({ onNavigate }: RevenusProps) {
  const [filter, setFilter] = useState<'all' | 'income' | 'expense'>('all');

  const filteredTransactions = allTransactions.filter(tx => {
    if (filter === 'income') return tx.amount > 0;
    if (filter === 'expense') return tx.amount < 0;
    return true;
  });

  const groupedTransactions = filteredTransactions.reduce((groups, tx) => {
    if (!groups[tx.date]) {
      groups[tx.date] = [];
    }
    groups[tx.date].push(tx);
    return groups;
  }, {} as Record<string, typeof allTransactions>);

  const totalIncome = allTransactions.filter(tx => tx.amount > 0).reduce((sum, tx) => sum + tx.amount, 0);
  const totalExpense = allTransactions.filter(tx => tx.amount < 0).reduce((sum, tx) => sum + Math.abs(tx.amount), 0);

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
          <h1 className="text-white text-xl font-bold">History</h1>
          <div className="ml-auto flex gap-2">
            <button className="w-10 h-10 rounded-full bg-[#C8D900]/10 border border-[#C8D900]/20 flex items-center justify-center">
              <Calendar className="w-5 h-5 text-[#C8D900]" />
            </button>
            <button className="w-10 h-10 rounded-full bg-[#C8D900]/10 border border-[#C8D900]/20 flex items-center justify-center">
              <Filter className="w-5 h-5 text-[#C8D900]" />
            </button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-[#1a2a1a]/50 rounded-2xl p-4 border border-[#C8D900]/10">
            <p className="text-white/50 text-xs mb-1">Total Income</p>
            <p className="text-[#C8D900] text-xl font-bold">+{new Intl.NumberFormat('fr-FR').format(totalIncome)} FCFA</p>
          </div>
          <div className="bg-[#1a2a1a]/50 rounded-2xl p-4 border border-[#C8D900]/10">
            <p className="text-white/50 text-xs mb-1">Total Expense</p>
            <p className="text-white text-xl font-bold">-{new Intl.NumberFormat('fr-FR').format(totalExpense)} FCFA</p>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-6">
          {(['all', 'income', 'expense'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                filter === f
                  ? 'bg-[#C8D900] text-[#0a0a0a]'
                  : 'bg-[#1a2a1a]/50 text-white/60 border border-[#C8D900]/10'
              }`}
            >
              {f === 'all' ? 'All' : f === 'income' ? 'Income' : 'Expense'}
            </button>
          ))}
        </div>

        {/* Transactions List */}
        <div className="space-y-6">
          {Object.entries(groupedTransactions).map(([date, transactions]) => (
            <div key={date}>
              <p className="text-white/40 text-xs mb-3 uppercase tracking-wider">{date}</p>
              <div className="space-y-2">
                {transactions.map((tx) => (
                  <div
                    key={tx.id}
                    className="flex items-center gap-3 p-4 rounded-2xl bg-[#1a2a1a]/50 border border-[#C8D900]/5"
                  >
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      tx.amount > 0 ? 'bg-[#C8D900]/20' : 'bg-white/10'
                    }`}>
                      {tx.amount > 0 ? (
                        <ArrowDownLeft className="w-5 h-5 text-[#C8D900]" />
                      ) : (
                        <Send className="w-5 h-5 text-white/60" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm font-medium truncate">{tx.name}</p>
                      <p className="text-white/40 text-xs">TrxID: {tx.txId}</p>
                    </div>
                    <div className="text-right">
                      <p className={`font-semibold ${tx.amount > 0 ? 'text-[#C8D900]' : 'text-white'}`}>
                        {tx.amount > 0 ? '+' : '-'}{new Intl.NumberFormat('fr-FR').format(Math.abs(tx.amount))} FCFA
                      </p>
                      <p className="text-white/40 text-xs">{tx.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
