
import React from 'react';
import { GlobeIcon, HomeIcon, MapPinIcon, UserIcon, QuestionMarkCircleIcon, SparklesIcon, ShoppingBagIcon } from './Icons';
import { ViewState, User } from '../types';

interface NavbarProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
  currentUser: User;
  onUpgrade: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, setView, currentUser, onUpgrade }) => {
  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView(ViewState.FEED)}>
            <div className="w-8 h-8 bg-gradient-to-br from-teal-400 to-blue-600 rounded-lg flex items-center justify-center text-white">
              <GlobeIcon className="w-5 h-5" />
            </div>
            <span className="font-bold text-xl tracking-tight text-slate-900">Expat <span className="text-teal-600">Net</span></span>
            {currentUser.isPremium && <span className="bg-gradient-to-r from-amber-400 to-orange-500 text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold ml-1 tracking-wide uppercase">Plus</span>}
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-4">
            <NavButton 
                active={currentView === ViewState.FEED} 
                onClick={() => setView(ViewState.FEED)} 
                icon={<HomeIcon className="w-5 h-5" />} 
                label="Home" 
            />
            <NavButton 
                active={currentView === ViewState.QA} 
                onClick={() => setView(ViewState.QA)} 
                icon={<QuestionMarkCircleIcon className="w-5 h-5" />} 
                label="Q&A" 
            />
            <NavButton 
                active={currentView === ViewState.MARKETPLACE} 
                onClick={() => setView(ViewState.MARKETPLACE)} 
                icon={<ShoppingBagIcon className="w-5 h-5" />} 
                label="Market" 
            />
            <NavButton 
                active={currentView === ViewState.EXPLORE} 
                onClick={() => setView(ViewState.EXPLORE)} 
                icon={<MapPinIcon className="w-5 h-5" />} 
                label="Explore" 
            />
            <NavButton 
                active={currentView === ViewState.PROFILE} 
                onClick={() => setView(ViewState.PROFILE)} 
                icon={<UserIcon className="w-5 h-5" />} 
                label="Profile" 
            />
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-3">
             {!currentUser.isPremium && (
                 <button 
                    onClick={onUpgrade}
                    className="hidden md:flex items-center gap-1.5 bg-amber-100 text-amber-700 hover:bg-amber-200 px-3 py-1.5 rounded-full text-xs font-bold transition-colors"
                 >
                    <SparklesIcon className="w-3.5 h-3.5" />
                    <span>Upgrade</span>
                 </button>
             )}
             
            {/* Mobile Menu Button (Simplified) */}
            <div className="md:hidden flex items-center">
                <button className="p-2 rounded-full bg-slate-100 text-slate-600">
                    <UserIcon className="w-5 h-5" />
                </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Mobile Bottom Nav (Fixed) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 flex justify-around p-3 pb-safe z-50">
        <MobileNavButton active={currentView === ViewState.FEED} onClick={() => setView(ViewState.FEED)} icon={<HomeIcon className="w-6 h-6" />} />
        <MobileNavButton active={currentView === ViewState.QA} onClick={() => setView(ViewState.QA)} icon={<QuestionMarkCircleIcon className="w-6 h-6" />} />
        <MobileNavButton active={currentView === ViewState.MARKETPLACE} onClick={() => setView(ViewState.MARKETPLACE)} icon={<ShoppingBagIcon className="w-6 h-6" />} />
        <MobileNavButton active={currentView === ViewState.PROFILE} onClick={() => setView(ViewState.PROFILE)} icon={<UserIcon className="w-6 h-6" />} />
      </div>
    </nav>
  );
};

const NavButton = ({ active, onClick, icon, label }: { active: boolean; onClick: () => void; icon: React.ReactNode; label: string }) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-2 px-3 py-2 rounded-full transition-all ${
      active 
        ? 'bg-teal-50 text-teal-700 font-medium' 
        : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
    }`}
  >
    {icon}
    <span className="hidden lg:inline">{label}</span>
  </button>
);

const MobileNavButton = ({ active, onClick, icon }: { active: boolean; onClick: () => void; icon: React.ReactNode }) => (
    <button 
        onClick={onClick}
        className={`p-2 rounded-xl transition-colors ${active ? 'text-teal-600 bg-teal-50' : 'text-slate-400'}`}
    >
        {icon}
    </button>
);

export default Navbar;