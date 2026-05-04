import { useState } from 'react';
import { ChevronRight, Shield, ArrowRight } from 'lucide-react';

interface OnboardingProps {
  onComplete: (profile: { name: string; club: string; discipline: string; phone: string }) => void;
}

const slides = [
  {
    number: '01',
    headline: 'Ton argent travaille autant que toi.',
    sub: 'Les meilleurs athlètes d\'Afrique méritent une banque à leur niveau. Goal Business Bank est là pour ça.',
    accent: '#c9a227',
    bg: 'from-[#0a0f1e] to-[#111827]',
  },
  {
    number: '02',
    headline: 'Protège ce que tu as bâti.',
    sub: 'Épargne intelligente, gestion de revenus, investissements — tout en un seul endroit, taillé pour ta carrière.',
    accent: '#1a6b3c',
    bg: 'from-[#0a0f1e] to-[#0f1a12]',
  },
  {
    number: '03',
    headline: 'L\'Afrique a besoin de ses champions.',
    sub: 'Rejoins des milliers d\'athlètes africains qui construisent leur avenir financier dès aujourd\'hui.',
    accent: '#c9a227',
    bg: 'from-[#0a0f1e] to-[#111827]',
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
      <div className={`min-h-screen bg-gradient-to-b ${slide.bg} flex flex-col relative overflow-hidden transition-all duration-500`}>
        {/* Top bar */}
        <div className="flex items-center justify-between px-6 pt-14 pb-4">
          <img src="/logo.png" alt="Goal Business Bank Africa" className="h-10 w-auto" />
          <button
            onClick={skipSlides}
            className="text-white/40 text-sm font-medium tracking-wide hover:text-white/70 transition-colors"
          >
            Passer
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col justify-center px-8 pb-8">
          {/* Number */}
          <span
            className="text-8xl font-black leading-none mb-8 select-none"
            style={{ color: slide.accent, opacity: 0.15 }}
          >
            {slide.number}
          </span>

          {/* Headline */}
          <h1 className="text-4xl font-black text-white leading-tight mb-6 text-balance">
            {slide.headline}
          </h1>

          {/* Separator */}
          <div className="w-12 h-1 rounded-full mb-6" style={{ backgroundColor: slide.accent }} />

          {/* Sub */}
          <p className="text-white/60 text-lg leading-relaxed text-pretty">
            {slide.sub}
          </p>
        </div>

        {/* Bottom */}
        <div className="px-8 pb-16">
          {/* Dots */}
          <div className="flex items-center gap-2 mb-8">
            {slides.map((_, i) => (
              <div
                key={i}
                className="rounded-full transition-all duration-300"
                style={{
                  backgroundColor: i === slideIndex ? slide.accent : 'rgba(255,255,255,0.2)',
                  width: i === slideIndex ? 28 : 8,
                  height: 8,
                }}
              />
            ))}
          </div>

          {/* CTA */}
          <button
            onClick={goNextSlide}
            className="w-full py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 transition-all active:scale-95"
            style={{ backgroundColor: slide.accent, color: '#0a0f1e' }}
          >
            {slideIndex < slides.length - 1 ? 'Suivant' : 'Commencer'}
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        {/* Decorative circle */}
        <div
          className="absolute -top-32 -right-32 w-80 h-80 rounded-full opacity-5"
          style={{ backgroundColor: slide.accent }}
        />
        <div
          className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full opacity-5"
          style={{ backgroundColor: slide.accent }}
        />
      </div>
    );
  }

  // --- PHONE ---
  if (stage === 'phone') {
    return (
      <div className="min-h-screen bg-[#0a0f1e] flex flex-col">
        <div className="flex items-center justify-center px-6 pt-14 pb-4">
          <img src="/logo.png" alt="Goal Business Bank Africa" className="h-12 w-auto" />
        </div>

        <div className="flex-1 flex flex-col justify-center px-6 pb-8">
          <div className="mb-10">
            <h2 className="text-3xl font-black text-white mb-3">Bienvenue.</h2>
            <p className="text-white/50 text-base leading-relaxed">
              Entrez votre numéro de téléphone pour créer ou accéder à votre compte Goal Bank.
            </p>
          </div>

          <div className="mb-6">
            <label className="block text-white/70 text-sm font-semibold mb-3 tracking-wide uppercase">
              Numéro de téléphone
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+229 XX XX XX XX"
              className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-2xl text-white text-lg placeholder:text-white/25 focus:outline-none focus:ring-2 focus:border-transparent"
              style={{ '--tw-ring-color': '#c9a227' } as React.CSSProperties}
              onFocus={(e) => (e.target.style.boxShadow = '0 0 0 2px #c9a227')}
              onBlur={(e) => (e.target.style.boxShadow = '')}
            />
          </div>

          <div className="flex items-start gap-3 mb-10 p-4 bg-white/5 rounded-xl border border-white/5">
            <Shield className="w-5 h-5 text-[#c9a227] mt-0.5 shrink-0" />
            <p className="text-white/50 text-sm leading-relaxed">
              Vos données sont chiffrées et protégées. Nous ne partageons jamais vos informations.
            </p>
          </div>

          <button
            onClick={() => phone && setStage('otp')}
            disabled={!phone}
            className="w-full py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
            style={{ backgroundColor: '#c9a227', color: '#0a0f1e' }}
          >
            Recevoir le code
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    );
  }

  // --- OTP ---
  if (stage === 'otp') {
    return (
      <div className="min-h-screen bg-[#0a0f1e] flex flex-col">
        <div className="flex items-center px-6 pt-14 pb-4">
          <button
            onClick={() => setStage('phone')}
            className="text-white/40 hover:text-white transition-colors mr-4"
          >
            &#8592;
          </button>
          <img src="/logo.png" alt="Goal Business Bank Africa" className="h-10 w-auto mx-auto mr-10" />
        </div>

        <div className="flex-1 flex flex-col justify-center px-6 pb-8">
          <div className="mb-10">
            <h2 className="text-3xl font-black text-white mb-3">Vérification</h2>
            <p className="text-white/50 text-base">
              Code envoyé au <span className="text-[#c9a227] font-semibold">{phone}</span>
            </p>
          </div>

          <div className="mb-6">
            <label className="block text-white/70 text-sm font-semibold mb-3 tracking-wide uppercase">
              Code à 6 chiffres
            </label>
            <input
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
              placeholder="000000"
              maxLength={6}
              inputMode="numeric"
              className="w-full px-5 py-5 bg-white/5 border border-white/10 rounded-2xl text-white text-3xl text-center tracking-[0.6em] placeholder:text-white/20 focus:outline-none"
              onFocus={(e) => (e.target.style.boxShadow = '0 0 0 2px #c9a227')}
              onBlur={(e) => (e.target.style.boxShadow = '')}
            />
          </div>

          <button
            onClick={() => setStage('phone')}
            className="text-[#c9a227] text-sm font-medium text-center mb-10 hover:underline"
          >
            Changer de numéro
          </button>

          <button
            onClick={() => otp.length === 6 && setStage('profile')}
            disabled={otp.length !== 6}
            className="w-full py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
            style={{ backgroundColor: '#c9a227', color: '#0a0f1e' }}
          >
            Vérifier
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    );
  }

  // --- PROFILE ---
  return (
    <div className="min-h-screen bg-[#0a0f1e] flex flex-col">
      <div className="flex items-center px-6 pt-14 pb-4">
        <button
          onClick={() => setStage('otp')}
          className="text-white/40 hover:text-white transition-colors mr-4"
        >
          &#8592;
        </button>
        <img src="/logo.png" alt="Goal Business Bank Africa" className="h-10 w-auto mx-auto mr-10" />
      </div>

      <div className="flex-1 flex flex-col px-6 pb-8 overflow-y-auto">
        <div className="mb-8 pt-4">
          <h2 className="text-3xl font-black text-white mb-3">Votre profil</h2>
          <p className="text-white/50 text-base">
            Complétez vos informations pour personnaliser votre expérience.
          </p>
        </div>

        <div className="space-y-5 mb-8">
          <div>
            <label className="block text-white/70 text-sm font-semibold mb-3 tracking-wide uppercase">
              Nom complet
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="ex. Didier Drogba"
              className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-2xl text-white placeholder:text-white/25 focus:outline-none"
              onFocus={(e) => (e.target.style.boxShadow = '0 0 0 2px #c9a227')}
              onBlur={(e) => (e.target.style.boxShadow = '')}
            />
          </div>

          <div>
            <label className="block text-white/70 text-sm font-semibold mb-3 tracking-wide uppercase">
              Club ou équipe
            </label>
            <input
              type="text"
              value={club}
              onChange={(e) => setClub(e.target.value)}
              placeholder="ex. Tonnerre FC"
              className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-2xl text-white placeholder:text-white/25 focus:outline-none"
              onFocus={(e) => (e.target.style.boxShadow = '0 0 0 2px #c9a227')}
              onBlur={(e) => (e.target.style.boxShadow = '')}
            />
          </div>

          <div>
            <label className="block text-white/70 text-sm font-semibold mb-3 tracking-wide uppercase">
              Discipline
            </label>
            <select
              value={discipline}
              onChange={(e) => setDiscipline(e.target.value)}
              className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-2xl text-white focus:outline-none appearance-none"
              onFocus={(e) => (e.target.style.boxShadow = '0 0 0 2px #c9a227')}
              onBlur={(e) => (e.target.style.boxShadow = '')}
              style={{ backgroundImage: 'none' }}
            >
              <option value="Football" className="bg-[#0a0f1e]">Football</option>
              <option value="Basketball" className="bg-[#0a0f1e]">Basketball</option>
              <option value="Athletisme" className="bg-[#0a0f1e]">Athletisme</option>
              <option value="Rugby" className="bg-[#0a0f1e]">Rugby</option>
              <option value="Tennis" className="bg-[#0a0f1e]">Tennis</option>
              <option value="Boxe" className="bg-[#0a0f1e]">Boxe</option>
              <option value="Natation" className="bg-[#0a0f1e]">Natation</option>
              <option value="Autre" className="bg-[#0a0f1e]">Autre</option>
            </select>
          </div>

          <div>
            <label className="block text-white/70 text-sm font-semibold mb-3 tracking-wide uppercase">
              Revenus mensuels estimés (FCFA)
            </label>
            <input
              type="text"
              value={revenus}
              onChange={(e) => setRevenus(e.target.value)}
              placeholder="ex. 5 000 000"
              className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-2xl text-white placeholder:text-white/25 focus:outline-none"
              onFocus={(e) => (e.target.style.boxShadow = '0 0 0 2px #c9a227')}
              onBlur={(e) => (e.target.style.boxShadow = '')}
            />
          </div>
        </div>

        <button
          onClick={() => name && onComplete({ name, club, discipline, phone })}
          disabled={!name}
          className="w-full py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
          style={{ backgroundColor: '#c9a227', color: '#0a0f1e' }}
        >
          Accéder à mon compte
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
