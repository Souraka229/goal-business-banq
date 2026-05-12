import { Send, ArrowDownLeft, CreditCard, ArrowUpRight, Eye, EyeOff, MoreHorizontal, Bell, Settings, Plus } from 'lucide-react';
import { useState } from 'react';

interface DashboardProps {
  userProfile: {
    name: string;
    club: string;
    discipline: string;
  };
  onNavigate: (screen: 'dashboard' | 'revenus' | 'epargne' | 'apprentissage') => void;
}

const contacts = [
  { id: 1, name: 'Alina', phone: '**46', avatar: null },
  { id: 2, name: 'Mark', phone: '**37', avatar: null },
  { id: 3, name: 'Robert', phone: '**12', avatar: null },
  { id: 4, name: 'Sarah', phone: '**89', avatar: null },
];

const transactions = [
  { id: 1, name: 'Send Money to Kuraishi H.', txId: 'CJ49011UZ0', amount: -270000, time: '05:29 PM' },
  { id: 2, name: 'Receive from Alina', txId: 'CJ79QZBUX4', amount: 750000, time: '12:37 PM' },
  { id: 3, name: 'Payment to Nike Store', txId: 'CJ82PQLM21', amount: -53994, time: '09:15 AM' },
];

export default function Dashboard({ userProfile, onNavigate }: DashboardProps) {
  const [showBalance, setShowBalance] = useState(true);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#2d4a2d] via-[#1a2a1a] to-[#0d1a0d] pb-28">
      <div className="max-w-lg mx-auto px-4 pt-12">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#C8D900] to-[#a0b000] flex items-center justify-center text-[#0a0a0a] font-bold text-lg">
              {userProfile.name ? userProfile.name.charAt(0).toUpperCase() : 'J'}
            </div>
            <div>
              <p className="text-white font-semibold">{userProfile.name || 'Janvis David'}</p>
              <p className="text-white/50 text-sm">@{userProfile.name?.toLowerCase().replace(' ', '') || 'janvid'}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="w-10 h-10 rounded-full bg-[#C8D900]/10 border border-[#C8D900]/20 flex items-center justify-center">
              <Bell className="w-5 h-5 text-[#C8D900]" />
            </button>
            <button className="w-10 h-10 rounded-full bg-[#C8D900]/10 border border-[#C8D900]/20 flex items-center justify-center">
              <Settings className="w-5 h-5 text-[#C8D900]" />
            </button>
          </div>
        </div>

        {/* Balance Card */}
        <div className="bg-[#C8D900] rounded-3xl p-6 mb-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#d4e500] rounded-full -translate-y-1/2 translate-x-1/2 opacity-50" />
          <div className="relative">
            <div className="flex items-center justify-between mb-2">
              <p className="text-[#0a0a0a]/70 text-sm font-medium">Total Balance</p>
              <button className="w-8 h-8 rounded-full bg-[#0a0a0a]/10 flex items-center justify-center">
                <MoreHorizontal className="w-4 h-4 text-[#0a0a0a]" />
              </button>
            </div>
            <div className="flex items-baseline gap-1 mb-4">
              <span className="text-[#0a0a0a] text-4xl font-bold">
                {showBalance ? '14,154,000' : '••••••'}
              </span>
              <span className="text-[#0a0a0a] text-2xl font-bold"> FCFA</span>
              <button
                onClick={() => setShowBalance(!showBalance)}
                className="ml-3 w-8 h-8 rounded-full bg-[#0a0a0a]/10 flex items-center justify-center"
              >
                {showBalance ? (
                  <Eye className="w-4 h-4 text-[#0a0a0a]" />
                ) : (
                  <EyeOff className="w-4 h-4 text-[#0a0a0a]" />
                )}
              </button>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#0a0a0a]/10 rounded-full">
              <ArrowUpRight className="w-4 h-4 text-[#0a0a0a]" />
              <span className="text-[#0a0a0a] text-sm font-semibold">24%</span>
              <span className="text-[#0a0a0a]/70 text-sm">Last week</span>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-4 gap-3 mt-6">
              <button className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 rounded-2xl bg-[#0a0a0a]/10 flex items-center justify-center border border-[#0a0a0a]/10">
                  <Send className="w-5 h-5 text-[#0a0a0a]" />
                </div>
                <span className="text-[#0a0a0a] text-xs font-medium">Send</span>
              </button>
              <button className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 rounded-2xl bg-[#0a0a0a]/10 flex items-center justify-center border border-[#0a0a0a]/10">
                  <ArrowDownLeft className="w-5 h-5 text-[#0a0a0a]" />
                </div>
                <span className="text-[#0a0a0a] text-xs font-medium">Request</span>
              </button>
              <button className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 rounded-2xl bg-[#0a0a0a]/10 flex items-center justify-center border border-[#0a0a0a]/10">
                  <CreditCard className="w-5 h-5 text-[#0a0a0a]" />
                </div>
                <span className="text-[#0a0a0a] text-xs font-medium">Payment</span>
              </button>
              <button className="flex flex-col items-center gap-2" onClick={() => onNavigate('epargne')}>
                <div className="w-12 h-12 rounded-2xl bg-[#0a0a0a]/10 flex items-center justify-center border border-[#0a0a0a]/10">
                  <ArrowUpRight className="w-5 h-5 text-[#0a0a0a]" />
                </div>
                <span className="text-[#0a0a0a] text-xs font-medium">Withdraw</span>
              </button>
            </div>
          </div>
        </div>

        {/* Favourite Contacts */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold">Favourite Contacts</h3>
            <button className="text-[#C8D900] text-sm font-medium flex items-center gap-1">
              View all <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
          <div className="flex items-center gap-4">
            <button className="flex flex-col items-center gap-2">
              <div className="w-14 h-14 rounded-full bg-[#C8D900]/10 border-2 border-dashed border-[#C8D900]/30 flex items-center justify-center">
                <Plus className="w-6 h-6 text-[#C8D900]" />
              </div>
            </button>
            {contacts.map((contact) => (
              <button key={contact.id} className="flex flex-col items-center gap-2">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#3a5a3a] to-[#2a4a2a] flex items-center justify-center text-white font-semibold border-2 border-[#C8D900]/20">
                  {contact.name.charAt(0)}
                </div>
                <div className="text-center">
                  <p className="text-white text-xs font-medium">{contact.name}</p>
                  <p className="text-white/40 text-[10px]">{contact.phone}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Transactions */}
        <div className="bg-[#1a2a1a]/50 rounded-3xl p-5 backdrop-blur-sm border border-[#C8D900]/10">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold">Transactions</h3>
            <button className="text-[#C8D900] text-sm font-medium flex items-center gap-1">
              View all <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
          <p className="text-white/40 text-xs mb-3">Today</p>
          <div className="space-y-3">
            {transactions.map((tx) => (
              <div key={tx.id} className="flex items-center gap-3 p-3 rounded-2xl bg-[#0d1a0d]/50">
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
      </div>
    </div>
  );
}
