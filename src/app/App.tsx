import { useState } from 'react';
import { Home, CreditCard, Clock, Search } from 'lucide-react';
import Dashboard from './components/Dashboard';
import Onboarding from './components/Onboarding';
import Revenus from './components/Revenus';
import Epargne from './components/Epargne';
import Apprentissage from './components/Apprentissage';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<'onboarding' | 'dashboard' | 'revenus' | 'epargne' | 'apprentissage'>('onboarding');
  const [userProfile, setUserProfile] = useState({
    name: '',
    club: '',
    discipline: '',
    phone: ''
  });

  const handleOnboardingComplete = (profile: typeof userProfile) => {
    setUserProfile(profile);
    setCurrentScreen('dashboard');
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'onboarding':
        return <Onboarding onComplete={handleOnboardingComplete} />;
      case 'dashboard':
        return <Dashboard userProfile={userProfile} onNavigate={setCurrentScreen} />;
      case 'revenus':
        return <Revenus onNavigate={setCurrentScreen} />;
      case 'epargne':
        return <Epargne onNavigate={setCurrentScreen} />;
      case 'apprentissage':
        return <Apprentissage onNavigate={setCurrentScreen} />;
      default:
        return <Dashboard userProfile={userProfile} onNavigate={setCurrentScreen} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#1a2a1a]">
      {renderScreen()}

      {currentScreen !== 'onboarding' && (
        <nav className="fixed bottom-0 left-0 right-0 bg-[#0d1a0d]/95 backdrop-blur-xl border-t border-[#C8D900]/10">
          <div className="max-w-lg mx-auto px-4 py-3">
            <div className="flex items-center justify-around relative">
              {/* Home */}
              <button
                onClick={() => setCurrentScreen('dashboard')}
                className="flex flex-col items-center gap-1 py-2 px-4"
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                  currentScreen === 'dashboard' ? 'bg-[#C8D900]/20' : ''
                }`}>
                  <Home className={`w-5 h-5 ${currentScreen === 'dashboard' ? 'text-[#C8D900]' : 'text-white/40'}`} />
                </div>
                <span className={`text-[10px] font-medium ${currentScreen === 'dashboard' ? 'text-[#C8D900]' : 'text-white/40'}`}>
                  Home
                </span>
              </button>

              {/* Cards - Center floating button */}
              <button
                onClick={() => setCurrentScreen('epargne')}
                className="flex flex-col items-center gap-1 -mt-8"
              >
                <div className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg shadow-[#C8D900]/30 transition-all ${
                  currentScreen === 'epargne' ? 'bg-[#C8D900]' : 'bg-[#C8D900]'
                }`}>
                  <CreditCard className="w-6 h-6 text-[#0a0a0a]" />
                </div>
                <span className={`text-[10px] font-medium ${currentScreen === 'epargne' ? 'text-[#C8D900]' : 'text-white/40'}`}>
                  Cards
                </span>
              </button>

              {/* History */}
              <button
                onClick={() => setCurrentScreen('revenus')}
                className="flex flex-col items-center gap-1 py-2 px-4"
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                  currentScreen === 'revenus' ? 'bg-[#C8D900]/20' : ''
                }`}>
                  <Clock className={`w-5 h-5 ${currentScreen === 'revenus' ? 'text-[#C8D900]' : 'text-white/40'}`} />
                </div>
                <span className={`text-[10px] font-medium ${currentScreen === 'revenus' ? 'text-[#C8D900]' : 'text-white/40'}`}>
                  History
                </span>
              </button>

              {/* Search */}
              <button
                onClick={() => setCurrentScreen('apprentissage')}
                className="flex flex-col items-center gap-1 py-2 px-4"
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                  currentScreen === 'apprentissage' ? 'bg-[#C8D900]/20' : ''
                }`}>
                  <Search className={`w-5 h-5 ${currentScreen === 'apprentissage' ? 'text-[#C8D900]' : 'text-white/40'}`} />
                </div>
                <span className={`text-[10px] font-medium ${currentScreen === 'apprentissage' ? 'text-[#C8D900]' : 'text-white/40'}`}>
                  Search
                </span>
              </button>
            </div>
          </div>
        </nav>
      )}
    </div>
  );
}
