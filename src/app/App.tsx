import { useState, useEffect } from 'react';
import { TrendingUp, BookOpen, CreditCard, Home } from 'lucide-react';
import Dashboard from './components/Dashboard';
import Onboarding from './components/Onboarding';
import Revenus from './components/Revenus';
import Epargne from './components/Epargne';
import Apprentissage from './components/Apprentissage';
import SplashScreen from './components/SplashScreen';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [isFirstVisit, setIsFirstVisit] = useState(true);
  const [currentScreen, setCurrentScreen] = useState<'onboarding' | 'dashboard' | 'revenus' | 'epargne' | 'apprentissage'>('onboarding');
  const [userProfile, setUserProfile] = useState({
    name: '',
    club: '',
    discipline: '',
    phone: ''
  });

  useEffect(() => {
    const hasVisited = localStorage.getItem('goalbank_visited');
    if (hasVisited) {
      setIsFirstVisit(false);
      setShowSplash(false);
    }
  }, []);

  const handleSplashComplete = () => {
    setShowSplash(false);
    localStorage.setItem('goalbank_visited', 'true');
  };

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
    <div className="min-h-screen bg-[#C8D900]">
      {showSplash && isFirstVisit && (
        <SplashScreen onComplete={handleSplashComplete} />
      )}
      {renderScreen()}

      {currentScreen !== 'onboarding' && (
        <nav className="fixed bottom-0 left-0 right-0 bg-[#1a1a1a] px-6 py-6">
          <div className="max-w-md mx-auto flex items-center justify-around">
            <button
              onClick={() => setCurrentScreen('dashboard')}
              className={`flex flex-col items-center gap-1.5 transition-colors ${
                currentScreen === 'dashboard' ? 'text-[#C8D900]' : 'text-white/40'
              }`}
            >
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${
                currentScreen === 'dashboard' ? 'bg-[#C8D900]' : 'bg-transparent'
              }`}>
                <Home className={`w-6 h-6 ${currentScreen === 'dashboard' ? 'text-[#0a0a0a]' : 'text-white/40'}`} />
              </div>
            </button>

            <button
              onClick={() => setCurrentScreen('revenus')}
              className={`flex flex-col items-center gap-1.5 transition-colors ${
                currentScreen === 'revenus' ? 'text-[#C8D900]' : 'text-white/40'
              }`}
            >
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${
                currentScreen === 'revenus' ? 'bg-[#C8D900]' : 'bg-transparent'
              }`}>
                <TrendingUp className={`w-6 h-6 ${currentScreen === 'revenus' ? 'text-[#0a0a0a]' : 'text-white/40'}`} />
              </div>
            </button>

            <button
              onClick={() => setCurrentScreen('epargne')}
              className={`flex flex-col items-center gap-1.5 transition-colors ${
                currentScreen === 'epargne' ? 'text-[#C8D900]' : 'text-white/40'
              }`}
            >
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${
                currentScreen === 'epargne' ? 'bg-[#C8D900]' : 'bg-transparent'
              }`}>
                <CreditCard className={`w-6 h-6 ${currentScreen === 'epargne' ? 'text-[#0a0a0a]' : 'text-white/40'}`} />
              </div>
            </button>

            <button
              onClick={() => setCurrentScreen('apprentissage')}
              className={`flex flex-col items-center gap-1.5 transition-colors ${
                currentScreen === 'apprentissage' ? 'text-[#C8D900]' : 'text-white/40'
              }`}
            >
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${
                currentScreen === 'apprentissage' ? 'bg-[#C8D900]' : 'bg-transparent'
              }`}>
                <BookOpen className={`w-6 h-6 ${currentScreen === 'apprentissage' ? 'text-[#0a0a0a]' : 'text-white/40'}`} />
              </div>
            </button>
          </div>
        </nav>
      )}
    </div>
  );
}
