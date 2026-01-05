
import React, { useState, useRef, useMemo, useEffect } from 'react';
import Navbar from './components/Navbar';
import WishSection from './components/WishSection';
import RankingBoard from './components/RankingBoard';
import PropCard from './components/PropCard';
import UploadModal from './components/UploadModal';
import PropDetail from './components/PropDetail';
import AdminDashboard from './components/AdminDashboard';
import AuthModal from './components/AuthModal';
import { MOCK_PROPS } from './constants';
import { PropItem, WishItem } from './types';
import { Lock, X, Shield, Zap } from 'lucide-react';
import { LanguageCode, translations } from './i18n';
import { hashData, protectData, revealData, maskIdentity } from './services/securityService';

// SHA-256 hash of 'admin123' + salt for secure verification
const ADMIN_HASH_KEY = '57393430636636383636623666613665363462373766633666373738623637363632363363323537633231313331393664366632373130323336333237303330';

const MOCK_WISHES: WishItem[] = [
  { id: 'w1', propName: 'Moonlight Greatsword', series: 'Elden Ring', character: 'Ranni', imageUrl: 'https://picsum.photos/seed/moonlight/200', heat: 8540 },
  { id: 'w2', propName: 'Chainsaw Head', series: 'Chainsaw Man', character: 'Denji', imageUrl: 'https://picsum.photos/seed/denji/200', heat: 7200 },
  { id: 'w3', propName: 'Slayer\'s Crucible', series: 'DOOM Eternal', character: 'Doom Slayer', imageUrl: 'https://picsum.photos/seed/doom/200', heat: 6100 }
];

const App: React.FC = () => {
  const [currentLang, setCurrentLang] = useState<LanguageCode>('zh');
  const [props, setProps] = useState<PropItem[]>(MOCK_PROPS);
  const [wishes, setWishes] = useState<WishItem[]>(MOCK_WISHES);
  
  // Modals
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [selectedProp, setSelectedProp] = useState<PropItem | null>(null);
  const [isAdminPanelOpen, setIsAdminPanelOpen] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  
  // Auth State
  const [user, setUser] = useState<{email: string} | null>(null);
  const isRegistered = !!user;

  const [activeCategoryKey, setActiveCategoryKey] = useState<string>('latest');
  const [adminPassword, setAdminPassword] = useState('');
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  
  const galleryRef = useRef<HTMLDivElement>(null);
  const t = translations[currentLang] || translations['en'];

  // Persist session with Encryption
  useEffect(() => {
    const savedEncryptedUser = localStorage.getItem('aetherforge_vault');
    if (savedEncryptedUser) {
      const decrypted = revealData(savedEncryptedUser);
      if (decrypted) setUser(decrypted);
    }
  }, []);

  const handleRegister = (email: string) => {
    const newUser = { email };
    setUser(newUser);
    // Store encrypted PII
    localStorage.setItem('aetherforge_vault', protectData(newUser));
    setShowAuthModal(false);
  };

  const checkAuth = (action: () => void) => {
    if (!isRegistered) {
      setShowAuthModal(true);
    } else {
      action();
    }
  };

  const filteredProps = useMemo(() => {
    let result = [...props];
    if (activeCategoryKey === 'Official') {
      result = result.filter(p => p.isOfficial);
    } else if (activeCategoryKey !== 'latest' && activeCategoryKey !== 'wiki') {
      result = result.filter(p => p.category === activeCategoryKey);
    }
    return result.sort((a, b) => {
      if (a.isPinned && !b.isPinned) return -1;
      if (!a.isPinned && b.isPinned) return 1;
      return 0;
    });
  }, [props, activeCategoryKey]);

  const handleWish = (newWishData: any) => {
    checkAuth(() => {
      const newWish: WishItem = {
        id: Date.now().toString(),
        propName: newWishData.propName,
        series: newWishData.series,
        character: newWishData.character,
        imageUrl: newWishData.imageUrl,
        heat: 1
      };
      setWishes([newWish, ...wishes]);
      const rankingEl = document.getElementById('ranking-board');
      rankingEl?.scrollIntoView({ behavior: 'smooth' });
    });
  };

  const handleSupport = (id: string) => {
    checkAuth(() => {
      setWishes(prev => prev.map(w => w.id === id ? { ...w, heat: w.heat + 100 } : w));
    });
  };

  const handleCategoryClick = (key: string) => {
    setActiveCategoryKey(key);
    setTimeout(() => {
      galleryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 10);
  };

  const handleUpload = (newPropData: any) => {
    const newProp: PropItem = {
      id: Date.now().toString(),
      title: newPropData.title,
      creator: user ? maskIdentity(user.email.split('@')[0]) : 'Artisan',
      imageUrl: newPropData.imageUrl || 'https://picsum.photos/seed/new/800/1000',
      category: 'Weapon',
      series: 'Creation',
      description: '...',
      materials: ['Handmade'],
      likes: 0,
      comments: [],
      createdAt: new Date().toISOString(),
      isPinned: false,
      isOfficial: false
    };
    setProps([newProp, ...props]);
    setActiveCategoryKey('latest');
  };

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsAuthenticating(true);
    const inputHash = await hashData(adminPassword);
    if (inputHash === ADMIN_HASH_KEY) {
      setIsAdminPanelOpen(true);
      setShowLoginModal(false);
      setAdminPassword('');
    } else {
      alert('Guardian access denied: Cipher mismatch.');
    }
    setIsAuthenticating(false);
  };

  // Fix: Define missing publishOfficial function for AdminDashboard
  const publishOfficial = (data: { title: string; content: string }) => {
    console.log('Publishing official decree:', data);
    alert(`Official Decree Broadcasted: ${data.title}`);
  };

  return (
    <div className="min-h-screen bg-[#F2F2F2] flex flex-col font-sans text-[#141519]">
      <Navbar 
        onUploadClick={() => checkAuth(() => setIsUploadModalOpen(true))} 
        currentLang={currentLang}
        onLangChange={setCurrentLang}
        onCategoryClick={handleCategoryClick}
        activeCategoryKey={activeCategoryKey}
      />
      
      <main className="flex-1">
        <WishSection currentLang={currentLang} onWish={handleWish} />
        
        <div id="ranking-board" className="bg-white">
          <RankingBoard 
            wishes={wishes} 
            currentLang={currentLang} 
            onSupport={handleSupport} 
            onJumpToDiscussions={() => handleCategoryClick('latest')}
          />
        </div>

        <div ref={galleryRef} className="max-w-7xl mx-auto px-4 py-20 bg-white">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b-8 border-[#141519] pb-8">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-4 h-4 text-[#F47521]" />
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#F47521]">{t.showcase}</span>
              </div>
              <h2 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter leading-none">
                {activeCategoryKey === 'latest' ? t.new_masterpieces : (translations[currentLang]?.[activeCategoryKey.toLowerCase()] || activeCategoryKey)}
              </h2>
            </div>
          </div>

          <div className="columns-1 sm:columns-2 lg:columns-4 gap-6 space-y-6">
            {filteredProps.map(prop => (
              <div key={prop.id} className="break-inside-avoid">
                <PropCard prop={prop} onClick={(p) => checkAuth(() => setSelectedProp(p))} />
              </div>
            ))}
          </div>
        </div>
      </main>

      <footer className="bg-[#141519] text-white pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
            <div className="flex flex-col gap-8 md:col-span-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#F47521] rounded-full flex items-center justify-center font-black text-2xl italic text-white shadow-xl shadow-orange-500/20">A</div>
                <span className="font-black text-3xl tracking-tighter uppercase italic">AetherForge</span>
              </div>
              <p className="text-lg text-gray-400 font-medium max-w-md leading-relaxed">{t.footer_desc}</p>
            </div>
            <div>
              <h4 className="text-sm font-black uppercase tracking-[0.2em] mb-8 border-l-4 border-[#F47521] pl-4">{t.community}</h4>
              <ul className="flex flex-col gap-5 text-xs font-black uppercase tracking-widest text-gray-500">
                <li className="hover:text-white cursor-pointer transition-colors" onClick={() => !isRegistered && setShowAuthModal(true)}>
                  {isRegistered ? `Artisan: ${maskIdentity(user!.email)}` : 'Join the Guild'}
                </li>
                <li className="hover:text-white cursor-pointer transition-colors">{t.guides}</li>
                <li className="hover:text-white cursor-pointer transition-colors">{t.wiki}</li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-black uppercase tracking-[0.2em] mb-8 border-l-4 border-[#F47521] pl-4">System</h4>
              <ul className="flex flex-col gap-5 text-xs font-black uppercase tracking-widest text-gray-500">
                <li 
                  onClick={() => setShowLoginModal(true)}
                  className="hover:text-[#F47521] cursor-pointer flex items-center gap-2"
                >
                  <Lock className="w-3 h-3" /> {t.admin_portal}
                </li>
                <li className="hover:text-white cursor-pointer transition-colors">Security</li>
                <li className="hover:text-white cursor-pointer transition-colors">API</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-12 text-[10px] text-gray-600 font-black uppercase tracking-[0.3em] flex flex-col md:flex-row justify-between gap-6">
            <span>© 2025 AETHERFORGE INDUSTRIES. ALL RIGHTS RESERVED.</span>
            <div className="flex gap-8">
              <span className="hover:text-white cursor-pointer">Protocol</span>
              <span className="hover:text-white cursor-pointer">Privacy Vault</span>
              <span className="hover:text-white cursor-pointer">Artifact Rights</span>
            </div>
          </div>
        </div>
      </footer>

      {showAuthModal && (
        <AuthModal 
          onClose={() => setShowAuthModal(false)}
          onRegister={handleRegister}
          currentLang={currentLang}
        />
      )}

      {showLoginModal && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/95 backdrop-blur-2xl">
          <div className="bg-white w-full max-w-md p-12 flex flex-col gap-8 shadow-2xl rounded-none border-t-8 border-[#F47521]">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <Shield className="w-6 h-6 text-[#F47521]" />
                <h2 className="text-3xl font-black italic uppercase tracking-tighter">{t.admin_login}</h2>
              </div>
              <button onClick={() => setShowLoginModal(false)}><X className="w-6 h-6 text-gray-400 hover:text-black" /></button>
            </div>
            <form onSubmit={handleAdminLogin} className="flex flex-col gap-8">
              <div>
                <label className="block text-[10px] font-black uppercase text-gray-400 tracking-[0.2em] mb-3">Guardian Cipher</label>
                <input 
                  type="password" 
                  disabled={isAuthenticating}
                  className="w-full bg-gray-50 border-b-2 border-gray-200 py-4 outline-none focus:border-[#F47521] text-xl font-black tracking-[0.4em] transition-all disabled:opacity-50"
                  value={adminPassword}
                  onChange={e => setAdminPassword(e.target.value)}
                  autoFocus
                />
              </div>
              <button 
                disabled={isAuthenticating || !adminPassword}
                className="bg-[#141519] text-white font-black py-5 uppercase text-sm tracking-[0.2em] hover:bg-[#F47521] transition-all disabled:opacity-50 shadow-xl"
              >
                {isAuthenticating ? 'DECRYPTING...' : t.admin_enter}
              </button>
            </form>
          </div>
        </div>
      )}

      {isAdminPanelOpen && (
        <AdminDashboard 
          props={props}
          wishes={wishes}
          currentLang={currentLang}
          onDeletePost={(id) => setProps(prev => prev.filter(p => p.id !== id))}
          onTogglePin={id => setProps(prev => prev.map(p => p.id === id ? {...p, isPinned: !p.isPinned} : p))}
          onToggleOfficial={id => setProps(prev => prev.map(p => p.id === id ? {...p, isOfficial: !p.isOfficial} : p))}
          onUpdateWish={(id, heat) => setWishes(prev => prev.map(w => w.id === id ? {...w, heat} : w))}
          onDeleteWish={(id) => setWishes(prev => prev.filter(w => w.id !== id))}
          onPublishOfficial={publishOfficial}
          onClose={() => setIsAdminPanelOpen(false)}
        />
      )}

      {isUploadModalOpen && (
        <UploadModal 
          onClose={() => setIsUploadModalOpen(false)} 
          onUpload={handleUpload} 
          currentLang={currentLang}
        />
      )}
      
      {selectedProp && (
        <PropDetail prop={selectedProp} onClose={() => setSelectedProp(null)} currentLang={currentLang} />
      )}
    </div>
  );
};

export default App;
