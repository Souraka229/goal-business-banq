import { useState } from 'react';
import { ArrowRight, ArrowLeft, Check, ChevronDown } from 'lucide-react';

interface OnboardingProps {
  onComplete: (profile: { name: string; club: string; discipline: string; phone: string }) => void;
}

const slides = [
  {
    id: 1,
    title: 'Secure Your\nFuture',
    subtitle: 'Financial freedom starts with smart money management',
    accent: 'GOAL',
  },
  {
    id: 2,
    title: 'Build\nWealth',
    subtitle: 'Invest, save, and grow your money with confidence',
    accent: 'GROW',
  },
  {
    id: 3,
    title: 'Empower\nAfrica',
    subtitle: 'Join thousands of athletes taking control of their finances',
    accent: 'WIN',
  },
];

const disciplines = ['Football', 'Basketball', 'Athletics', 'Tennis', 'Rugby', 'Boxing', 'Other'];

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [step, setStep] = useState(0);
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [profile, setProfile] = useState({
    name: '',
    club: '',
    discipline: '',
  });

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleComplete = () => {
    onComplete({
      ...profile,
      phone,
    });
  };

  // Slides (0, 1, 2)
  if (step < 3) {
    const slide = slides[step];
    return (
      <div className="fixed inset-0 bg-gradient-to-b from-[#2d4a2d] via-[#1a2a1a] to-[#0d1a0d] flex flex-col">
        {/* Skip button */}
        <div className="flex justify-end p-6">
          <button
            onClick={() => setStep(3)}
            className="text-white/50 text-sm font-medium"
          >
            Skip
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col justify-center px-8">
          <div className="mb-6">
            <span className="text-[#C8D900] text-sm font-bold tracking-[0.3em]">
              {slide.accent}
            </span>
          </div>
          <h1 className="text-white text-5xl font-bold leading-tight whitespace-pre-line mb-4">
            {slide.title}
          </h1>
          <p className="text-white/60 text-lg leading-relaxed max-w-xs">
            {slide.subtitle}
          </p>
        </div>

        {/* Bottom */}
        <div className="p-8">
          {/* Progress dots */}
          <div className="flex items-center gap-2 mb-8">
            {slides.map((_, i) => (
              <div
                key={i}
                className={`h-1.5 rounded-full transition-all ${
                  i === step ? 'w-8 bg-[#C8D900]' : 'w-1.5 bg-white/20'
                }`}
              />
            ))}
          </div>

          {/* Next button */}
          <button
            onClick={() => setStep(step + 1)}
            className="w-full h-14 bg-[#C8D900] rounded-full flex items-center justify-center gap-2 font-semibold text-[#0a0a0a] active:scale-[0.98] transition-transform"
          >
            {step === 2 ? 'Get Started' : 'Continue'}
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    );
  }

  // Phone input (step 3)
  if (step === 3) {
    return (
      <div className="fixed inset-0 bg-gradient-to-b from-[#2d4a2d] via-[#1a2a1a] to-[#0d1a0d] flex flex-col">
        <div className="p-6">
          <button
            onClick={() => setStep(2)}
            className="w-10 h-10 rounded-full bg-[#C8D900]/10 border border-[#C8D900]/20 flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5 text-[#C8D900]" />
          </button>
        </div>

        <div className="flex-1 px-8">
          <div className="mb-2">
            <span className="text-[#C8D900] text-sm font-bold tracking-[0.2em]">WELCOME</span>
          </div>
          <h1 className="text-white text-3xl font-bold mb-2">Enter your phone</h1>
          <p className="text-white/50 text-sm mb-8">We&apos;ll send you a verification code</p>

          <div className="space-y-4">
            <div className="flex items-center gap-3 h-14 bg-[#1a2a1a]/50 border border-[#C8D900]/10 rounded-2xl px-4">
              <div className="flex items-center gap-2 pr-3 border-r border-white/10">
                <span className="text-white font-medium">+237</span>
                <ChevronDown className="w-4 h-4 text-white/40" />
              </div>
              <input
                type="tel"
                placeholder="6XX XXX XXX"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 9))}
                className="flex-1 bg-transparent text-white text-lg font-medium placeholder:text-white/30 focus:outline-none"
              />
            </div>
          </div>
        </div>

        <div className="p-8">
          <button
            onClick={() => setStep(4)}
            disabled={phone.length < 9}
            className="w-full h-14 bg-[#C8D900] rounded-full flex items-center justify-center gap-2 font-semibold text-[#0a0a0a] disabled:opacity-40 disabled:cursor-not-allowed active:scale-[0.98] transition-all"
          >
            Send Code
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    );
  }

  // OTP verification (step 4)
  if (step === 4) {
    return (
      <div className="fixed inset-0 bg-gradient-to-b from-[#2d4a2d] via-[#1a2a1a] to-[#0d1a0d] flex flex-col">
        <div className="p-6">
          <button
            onClick={() => setStep(3)}
            className="w-10 h-10 rounded-full bg-[#C8D900]/10 border border-[#C8D900]/20 flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5 text-[#C8D900]" />
          </button>
        </div>

        <div className="flex-1 px-8">
          <div className="mb-2">
            <span className="text-[#C8D900] text-sm font-bold tracking-[0.2em]">VERIFY</span>
          </div>
          <h1 className="text-white text-3xl font-bold mb-2">Enter code</h1>
          <p className="text-white/50 text-sm mb-8">
            Code sent to +237 {phone.slice(0, 3)} *** {phone.slice(-2)}
          </p>

          <div className="flex justify-center gap-3 mb-6">
            {otp.map((digit, index) => (
              <input
                key={index}
                id={`otp-${index}`}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleOtpChange(index, e.target.value)}
                className="w-12 h-14 bg-[#1a2a1a]/50 border border-[#C8D900]/20 rounded-xl text-center text-white text-xl font-bold focus:outline-none focus:border-[#C8D900]"
              />
            ))}
          </div>

          <button className="text-[#C8D900] text-sm font-medium">
            Resend code
          </button>
        </div>

        <div className="p-8">
          <button
            onClick={() => setStep(5)}
            disabled={otp.some((d) => !d)}
            className="w-full h-14 bg-[#C8D900] rounded-full flex items-center justify-center gap-2 font-semibold text-[#0a0a0a] disabled:opacity-40 disabled:cursor-not-allowed active:scale-[0.98] transition-all"
          >
            Verify
            <Check className="w-5 h-5" />
          </button>
        </div>
      </div>
    );
  }

  // Profile form (step 5)
  return (
    <div className="fixed inset-0 bg-gradient-to-b from-[#2d4a2d] via-[#1a2a1a] to-[#0d1a0d] flex flex-col overflow-y-auto">
      <div className="p-6">
        <button
          onClick={() => setStep(4)}
          className="w-10 h-10 rounded-full bg-[#C8D900]/10 border border-[#C8D900]/20 flex items-center justify-center"
        >
          <ArrowLeft className="w-5 h-5 text-[#C8D900]" />
        </button>
      </div>

      <div className="flex-1 px-8 pb-8">
        <div className="mb-2">
          <span className="text-[#C8D900] text-sm font-bold tracking-[0.2em]">PROFILE</span>
        </div>
        <h1 className="text-white text-3xl font-bold mb-2">Complete your profile</h1>
        <p className="text-white/50 text-sm mb-8">Tell us about yourself</p>

        <div className="space-y-4 mb-8">
          <div>
            <label className="text-white/50 text-xs uppercase tracking-wider mb-2 block">Full Name</label>
            <input
              type="text"
              placeholder="John Doe"
              value={profile.name}
              onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              className="w-full h-14 bg-[#1a2a1a]/50 border border-[#C8D900]/10 rounded-2xl px-4 text-white placeholder:text-white/30 focus:outline-none focus:border-[#C8D900]/30"
            />
          </div>

          <div>
            <label className="text-white/50 text-xs uppercase tracking-wider mb-2 block">Club / Team</label>
            <input
              type="text"
              placeholder="FC Barcelona"
              value={profile.club}
              onChange={(e) => setProfile({ ...profile, club: e.target.value })}
              className="w-full h-14 bg-[#1a2a1a]/50 border border-[#C8D900]/10 rounded-2xl px-4 text-white placeholder:text-white/30 focus:outline-none focus:border-[#C8D900]/30"
            />
          </div>

          <div>
            <label className="text-white/50 text-xs uppercase tracking-wider mb-2 block">Sport</label>
            <div className="flex flex-wrap gap-2">
              {disciplines.map((d) => (
                <button
                  key={d}
                  onClick={() => setProfile({ ...profile, discipline: d })}
                  className={`px-4 py-2.5 rounded-full text-sm font-medium transition-all ${
                    profile.discipline === d
                      ? 'bg-[#C8D900] text-[#0a0a0a]'
                      : 'bg-[#1a2a1a]/50 text-white/60 border border-[#C8D900]/10'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>
        </div>

        <button
          onClick={handleComplete}
          disabled={!profile.name || !profile.discipline}
          className="w-full h-14 bg-[#C8D900] rounded-full flex items-center justify-center gap-2 font-semibold text-[#0a0a0a] disabled:opacity-40 disabled:cursor-not-allowed active:scale-[0.98] transition-all"
        >
          Complete Setup
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
