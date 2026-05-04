import { useState } from 'react';
import { ChevronRight, Shield, ArrowRight, ArrowLeft } from 'lucide-react';

interface OnboardingProps {
  onComplete: (profile: { name: string; club: string; discipline: string; phone: string }) => void;
}

const slides = [
  {
    headline: 'Ton argent travaille autant que toi.',
    sub: 'Les meilleurs athlètes d\'Afrique méritent une banque à leur niveau.',
    accent: '#c9a227',
  },
  {
    headline: 'Protège ce que tu as bâti.',
    sub: 'Épargne intelligente, gestion de revenus, investissements — tout en un.',
    accent: '#1a6b3c',
  },
  {
    headline: 'L\'Afrique a besoin de ses champions.',
    sub: 'Rejoins des milliers d\'athlètes qui construisent leur avenir financier.',
    accent: '#c9a227',
  },
];

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [stage, setStage] = useState<'slides' | 'phone' | 'otp' | 'profile'>('slides');
  const [slideIndex, setSlideIndex] = useState(0);
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [name, setName] = useState('');
  const [club, setClub] = useState('');
  const [discipline, setDiscipline] = useState('Football');
  const [revenus, setRevenus] = useState('');

  const goNextSlide = () => {
    if (slideIndex < slides.length - 1) {
      setSlideIndex(slideIndex + 1);
    } else {
      setStage('phone');
    }
  };

  const skipSlides = () => setStage('phone');

  // --- SLIDES ---
  if (stage === 'slides') {
    const slide = slides[slideIndex];
    return (
      <div className="fixed inset-0 bg-[#0a0f1a] flex flex-col">
        {/* Header */}
        <header className="flex items-center justify-between px-5 pt-12 pb-4 sm:px-8 sm:pt-14">
          <img 
            src="/logo.png" 
            alt="Goal Bank" 
            className="h-8 w-auto sm:h-10" 
          />
          <button
            onClick={skipSlides}
            className="text-white/40 text-sm font-medium hover:text-white/60 transition-colors"
          >
            Passer
          </button>
        </header>

        {/* Main content */}
        <main className="flex-1 flex flex-col justify-center px-5 sm:px-8 md:px-12 lg:px-16 max-w-xl mx-auto w-full">
          {/* Headline */}
          <h1 
            className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight mb-4 text-balance"
          >
            {slide.headline}
          </h1>

          {/* Accent bar */}
          <div 
            className="w-16 h-1.5 rounded-full mb-4" 
            style={{ backgroundColor: slide.accent }} 
          />

          {/* Subtext */}
          <p className="text-white/50 text-base sm:text-lg leading-relaxed">
            {slide.sub}
          </p>
        </main>

        {/* Footer */}
        <footer className="px-5 pb-10 sm:px-8 sm:pb-12 max-w-xl mx-auto w-full">
          {/* Dots */}
          <div className="flex items-center gap-2 mb-6">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setSlideIndex(i)}
                aria-label={`Slide ${i + 1}`}
                className="rounded-full transition-all duration-300"
                style={{
                  backgroundColor: i === slideIndex ? slide.accent : 'rgba(255,255,255,0.15)',
                  width: i === slideIndex ? 24 : 8,
                  height: 8,
                }}
              />
            ))}
          </div>

          {/* Button */}
          <button
            onClick={goNextSlide}
            className="w-full py-4 rounded-xl font-bold text-base flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
            style={{ backgroundColor: slide.accent, color: '#0a0f1a' }}
          >
            {slideIndex < slides.length - 1 ? 'Suivant' : 'Commencer'}
            <ArrowRight className="w-5 h-5" />
          </button>
        </footer>
      </div>
    );
  }

  // --- PHONE ---
  if (stage === 'phone') {
    return (
      <div className="fixed inset-0 bg-[#0a0f1a] flex flex-col">
        {/* Header */}
        <header className="flex items-center justify-center px-5 pt-12 pb-4 sm:px-8 sm:pt-14">
          <img src="/logo.png" alt="Goal Bank" className="h-10 w-auto sm:h-12" />
        </header>

        {/* Main */}
        <main className="flex-1 flex flex-col justify-center px-5 sm:px-8 max-w-md mx-auto w-full">
          <div className="mb-8">
            <h2 className="text-2xl sm:text-3xl font-black text-white mb-2">Bienvenue.</h2>
            <p className="text-white/50 text-sm sm:text-base">
              Entrez votre numéro pour créer ou accéder à votre compte.
            </p>
          </div>

          <div className="mb-5">
            <label className="block text-white/60 text-xs font-semibold mb-2 uppercase tracking-wide">
              Numéro de téléphone
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+229 XX XX XX XX"
              className="w-full px-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white text-base placeholder:text-white/25 focus:outline-none focus:border-[#c9a227] focus:ring-1 focus:ring-[#c9a227] transition-colors"
            />
          </div>

          <div className="flex items-start gap-3 mb-8 p-3 bg-white/5 rounded-xl">
            <Shield className="w-4 h-4 text-[#c9a227] mt-0.5 shrink-0" />
            <p className="text-white/40 text-xs leading-relaxed">
              Vos données sont chiffrées et protégées.
            </p>
          </div>

          <button
            onClick={() => phone && setStage('otp')}
            disabled={!phone}
            className="w-full py-4 rounded-xl font-bold text-base flex items-center justify-center gap-2 bg-[#c9a227] text-[#0a0f1a] transition-all active:scale-[0.98] disabled:opacity-40"
          >
            Recevoir le code
            <ChevronRight className="w-5 h-5" />
          </button>
        </main>

        <footer className="h-10" />
      </div>
    );
  }

  // --- OTP ---
  if (stage === 'otp') {
    return (
      <div className="fixed inset-0 bg-[#0a0f1a] flex flex-col">
        {/* Header */}
        <header className="flex items-center px-5 pt-12 pb-4 sm:px-8 sm:pt-14">
          <button
            onClick={() => setStage('phone')}
            className="text-white/50 hover:text-white transition-colors p-1 -ml-1"
            aria-label="Retour"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <img src="/logo.png" alt="Goal Bank" className="h-8 w-auto mx-auto" />
          <div className="w-5" />
        </header>

        {/* Main */}
        <main className="flex-1 flex flex-col justify-center px-5 sm:px-8 max-w-md mx-auto w-full">
          <div className="mb-8">
            <h2 className="text-2xl sm:text-3xl font-black text-white mb-2">Vérification</h2>
            <p className="text-white/50 text-sm sm:text-base">
              Code envoyé au <span className="text-[#c9a227] font-medium">{phone}</span>
            </p>
          </div>

          <div className="mb-5">
            <label className="block text-white/60 text-xs font-semibold mb-2 uppercase tracking-wide">
              Code à 6 chiffres
            </label>
            <input
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
              placeholder="000000"
              maxLength={6}
              inputMode="numeric"
              autoComplete="one-time-code"
              className="w-full px-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white text-2xl text-center tracking-[0.4em] placeholder:text-white/20 focus:outline-none focus:border-[#c9a227] focus:ring-1 focus:ring-[#c9a227] transition-colors"
            />
          </div>

          <button
            onClick={() => setStage('phone')}
            className="text-[#c9a227] text-sm font-medium mb-8 hover:underline"
          >
            Changer de numéro
          </button>

          <button
            onClick={() => otp.length === 6 && setStage('profile')}
            disabled={otp.length !== 6}
            className="w-full py-4 rounded-xl font-bold text-base flex items-center justify-center gap-2 bg-[#c9a227] text-[#0a0f1a] transition-all active:scale-[0.98] disabled:opacity-40"
          >
            Vérifier
            <ChevronRight className="w-5 h-5" />
          </button>
        </main>

        <footer className="h-10" />
      </div>
    );
  }

  // --- PROFILE ---
  return (
    <div className="fixed inset-0 bg-[#0a0f1a] flex flex-col overflow-hidden">
      {/* Header */}
      <header className="flex items-center px-5 pt-12 pb-4 sm:px-8 sm:pt-14 shrink-0">
        <button
          onClick={() => setStage('otp')}
          className="text-white/50 hover:text-white transition-colors p-1 -ml-1"
          aria-label="Retour"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <img src="/logo.png" alt="Goal Bank" className="h-8 w-auto mx-auto" />
        <div className="w-5" />
      </header>

      {/* Main - scrollable */}
      <main className="flex-1 overflow-y-auto px-5 sm:px-8 pb-8">
        <div className="max-w-md mx-auto w-full">
          <div className="mb-6 pt-2">
            <h2 className="text-2xl sm:text-3xl font-black text-white mb-2">Votre profil</h2>
            <p className="text-white/50 text-sm sm:text-base">
              Complétez vos informations pour personnaliser votre expérience.
            </p>
          </div>

          <div className="space-y-4 mb-6">
            {/* Nom */}
            <div>
              <label className="block text-white/60 text-xs font-semibold mb-2 uppercase tracking-wide">
                Nom complet
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="ex. Didier Drogba"
                className="w-full px-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white text-base placeholder:text-white/25 focus:outline-none focus:border-[#c9a227] focus:ring-1 focus:ring-[#c9a227] transition-colors"
              />
            </div>

            {/* Club */}
            <div>
              <label className="block text-white/60 text-xs font-semibold mb-2 uppercase tracking-wide">
                Club ou équipe
              </label>
              <input
                type="text"
                value={club}
                onChange={(e) => setClub(e.target.value)}
                placeholder="ex. Tonnerre FC"
                className="w-full px-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white text-base placeholder:text-white/25 focus:outline-none focus:border-[#c9a227] focus:ring-1 focus:ring-[#c9a227] transition-colors"
              />
            </div>

            {/* Discipline */}
            <div>
              <label className="block text-white/60 text-xs font-semibold mb-2 uppercase tracking-wide">
                Discipline
              </label>
              <select
                value={discipline}
                onChange={(e) => setDiscipline(e.target.value)}
                className="w-full px-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white text-base focus:outline-none focus:border-[#c9a227] focus:ring-1 focus:ring-[#c9a227] transition-colors appearance-none"
                style={{ 
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='rgba(255,255,255,0.5)' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`,
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: 'right 12px center'
                }}
              >
                <option value="Football" className="bg-[#0a0f1a]">Football</option>
                <option value="Basketball" className="bg-[#0a0f1a]">Basketball</option>
                <option value="Athletisme" className="bg-[#0a0f1a]">Athlétisme</option>
                <option value="Rugby" className="bg-[#0a0f1a]">Rugby</option>
                <option value="Tennis" className="bg-[#0a0f1a]">Tennis</option>
                <option value="Boxe" className="bg-[#0a0f1a]">Boxe</option>
                <option value="Natation" className="bg-[#0a0f1a]">Natation</option>
                <option value="Autre" className="bg-[#0a0f1a]">Autre</option>
              </select>
            </div>

            {/* Revenus */}
            <div>
              <label className="block text-white/60 text-xs font-semibold mb-2 uppercase tracking-wide">
                Revenus mensuels (FCFA)
              </label>
              <input
                type="text"
                value={revenus}
                onChange={(e) => setRevenus(e.target.value)}
                placeholder="ex. 5 000 000"
                inputMode="numeric"
                className="w-full px-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white text-base placeholder:text-white/25 focus:outline-none focus:border-[#c9a227] focus:ring-1 focus:ring-[#c9a227] transition-colors"
              />
            </div>
          </div>

          <button
            onClick={() => name && onComplete({ name, club, discipline, phone })}
            disabled={!name}
            className="w-full py-4 rounded-xl font-bold text-base flex items-center justify-center gap-2 bg-[#c9a227] text-[#0a0f1a] transition-all active:scale-[0.98] disabled:opacity-40"
          >
            Accéder à mon compte
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </main>
    </div>
  );
}
