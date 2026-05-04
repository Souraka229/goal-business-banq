import { useState } from 'react';
import { ChevronRight, Shield, Sparkles } from 'lucide-react';

interface OnboardingProps {
  onComplete: (profile: { name: string; club: string; discipline: string; phone: string }) => void;
}

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [step, setStep] = useState(0);
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [name, setName] = useState('');
  const [club, setClub] = useState('');
  const [discipline, setDiscipline] = useState('Football');
  const [revenus, setRevenus] = useState('');

  const handleNext = () => {
    if (step === 0 && phone) {
      setStep(1);
    } else if (step === 1 && otp) {
      setStep(2);
    } else if (step === 2 && name) {
      onComplete({ name, club, discipline, phone });
    }
  };

  if (step === 0) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center p-6">
        <div className="max-w-md w-full">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-[#C8D900] rounded-3xl mb-8">
              <Sparkles className="w-12 h-12 text-[#0a0a0a]" />
            </div>
            <h1 className="text-5xl font-bold text-white mb-3">Goal Finance</h1>
            <p className="text-[#C8D900] text-2xl font-bold mb-4">Africa</p>
            <p className="text-white/60 text-lg px-8">L'infrastructure financière qui protège et multiplie vos revenus</p>
          </div>

          <div className="bg-[#1a1a1a] rounded-3xl p-8 shadow-2xl border border-white/5">
            <h2 className="text-3xl font-bold text-white mb-2">Bienvenue</h2>
            <p className="text-white/60 mb-8">Entrez votre numéro pour commencer</p>

            <div className="mb-8">
              <label className="block text-white font-semibold mb-3">Numéro de téléphone</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+229 XX XX XX XX"
                className="w-full px-5 py-4 bg-[#2a2a2a] border border-white/10 rounded-2xl text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#C8D900] focus:border-transparent"
              />
            </div>

            <button
              onClick={handleNext}
              disabled={!phone}
              className="w-full bg-[#C8D900] text-[#0a0a0a] py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-[#d4e500] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Continuer
              <ChevronRight className="w-6 h-6" />
            </button>

            <div className="flex items-center gap-3 mt-8 text-sm text-white/60">
              <Shield className="w-5 h-5 text-[#C8D900]" />
              <span>Vos données sont sécurisées et cryptées</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center p-6">
        <div className="max-w-md w-full">
          <div className="bg-[#1a1a1a] rounded-3xl p-8 shadow-2xl border border-white/5">
            <h2 className="text-3xl font-bold text-white mb-2">Vérification</h2>
            <p className="text-white/60 mb-8">Code envoyé au {phone}</p>

            <div className="mb-8">
              <label className="block text-white font-semibold mb-3">Code OTP</label>
              <input
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="000000"
                maxLength={6}
                className="w-full px-5 py-4 bg-[#2a2a2a] border border-white/10 rounded-2xl text-white text-center text-3xl tracking-[0.5em] placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#C8D900] focus:border-transparent"
              />
            </div>

            <button
              onClick={handleNext}
              disabled={otp.length !== 6}
              className="w-full bg-[#C8D900] text-[#0a0a0a] py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-[#d4e500] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Vérifier
              <ChevronRight className="w-6 h-6" />
            </button>

            <button
              onClick={() => setStep(0)}
              className="w-full mt-4 text-white/60 py-3 text-sm hover:text-white transition-colors"
            >
              Modifier le numéro
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center p-6">
      <div className="max-w-md w-full">
        <div className="bg-[#1a1a1a] rounded-3xl p-8 shadow-2xl border border-white/5">
          <h2 className="text-3xl font-bold text-white mb-2">Profil Sportif</h2>
          <p className="text-white/60 mb-8">Complétez votre profil</p>

          <div className="space-y-5 mb-8">
            <div>
              <label className="block text-white font-semibold mb-3">Nom complet</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Mohamed Salah"
                className="w-full px-5 py-4 bg-[#2a2a2a] border border-white/10 rounded-2xl text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#C8D900] focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-white font-semibold mb-3">Club</label>
              <input
                type="text"
                value={club}
                onChange={(e) => setClub(e.target.value)}
                placeholder="Liverpool FC"
                className="w-full px-5 py-4 bg-[#2a2a2a] border border-white/10 rounded-2xl text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#C8D900] focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-white font-semibold mb-3">Discipline</label>
              <select
                value={discipline}
                onChange={(e) => setDiscipline(e.target.value)}
                className="w-full px-5 py-4 bg-[#2a2a2a] border border-white/10 rounded-2xl text-white focus:outline-none focus:ring-2 focus:ring-[#C8D900] focus:border-transparent"
              >
                <option>Football</option>
                <option>Basketball</option>
                <option>Athlétisme</option>
                <option>Rugby</option>
                <option>Tennis</option>
                <option>Autre</option>
              </select>
            </div>

            <div>
              <label className="block text-white font-semibold mb-3">Revenus mensuels estimés (FCFA)</label>
              <input
                type="text"
                value={revenus}
                onChange={(e) => setRevenus(e.target.value)}
                placeholder="5 000 000"
                className="w-full px-5 py-4 bg-[#2a2a2a] border border-white/10 rounded-2xl text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#C8D900] focus:border-transparent"
              />
            </div>
          </div>

          <button
            onClick={handleNext}
            disabled={!name}
            className="w-full bg-[#C8D900] text-[#0a0a0a] py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-[#d4e500] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Commencer
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
}
