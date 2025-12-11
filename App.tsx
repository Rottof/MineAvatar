import React, { useState, useEffect } from 'react';
import { AvatarView, RGBColor } from './types';
import { DEFAULT_USERNAME, PRESET_COLORS, VIEW_OPTIONS } from './constants';
import { SkinDisplay } from './components/SkinDisplay';
import { ColorControls } from './components/ColorControls';
import { User, Search, RefreshCw, Layers } from 'lucide-react';

const App: React.FC = () => {
  const [username, setUsername] = useState<string>(DEFAULT_USERNAME);
  const [inputVal, setInputVal] = useState<string>(DEFAULT_USERNAME);
  const [view, setView] = useState<AvatarView>(AvatarView.BODY);
  const [bgColor, setBgColor] = useState<RGBColor>(PRESET_COLORS[1].value); // Default to White
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); // For mobile

  // Debounce input to avoid rapid API calls if we were doing auto-search
  // But for this app, explicit search button is better for UX to prevent flickering
  
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputVal.trim()) {
      setUsername(inputVal.trim());
    }
  };

  const handleRandom = () => {
     const randomNames = ['Notch', 'Jeb_', 'Dream', 'Technoblade', 'Grian', 'Mumbo', 'Philza'];
     const r = randomNames[Math.floor(Math.random() * randomNames.length)];
     setInputVal(r);
     setUsername(r);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 selection:bg-emerald-500/30">
      {/* Background decoration */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-emerald-500/5 blur-[120px]" />
        <div className="absolute top-[40%] -right-[10%] w-[40%] h-[40%] rounded-full bg-blue-500/5 blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Header */}
        <header className="mb-10 text-center sm:text-left sm:flex sm:items-end sm:justify-between border-b border-slate-800 pb-6">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight text-white mb-2">
              <span className="text-emerald-400">Mine</span>Avatar Studio
            </h1>
            <p className="text-slate-400 max-w-lg">
              Generate high-quality renders of any Minecraft skin. Customize backgrounds, views, and download instantly.
            </p>
          </div>
          <div className="mt-4 sm:mt-0">
             <a href="https://minecraft.net" target="_blank" rel="noreferrer" className="text-xs text-slate-500 hover:text-emerald-400 transition-colors">
               Not affiliated with Mojang Studios
             </a>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Controls */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* User Input Card */}
            <div className="bg-slate-800/50 backdrop-blur-xl rounded-xl border border-slate-700 p-6 shadow-sm">
              <form onSubmit={handleSearch} className="space-y-4">
                <label className="block text-sm font-medium text-slate-300">
                  Minecraft Username
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-slate-500" />
                  </div>
                  <input
                    type="text"
                    value={inputVal}
                    onChange={(e) => setInputVal(e.target.value)}
                    className="block w-full pl-10 pr-12 py-3 bg-slate-900 border border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-white placeholder-slate-500 transition-all"
                    placeholder="e.g. Steve"
                    spellCheck={false}
                  />
                  <div className="absolute inset-y-0 right-0 flex items-center pr-1">
                     <button 
                        type="button" 
                        onClick={handleRandom}
                        className="p-2 text-slate-500 hover:text-emerald-400 transition-colors"
                        title="Random Popular Username"
                     >
                        <RefreshCw className="w-4 h-4" />
                     </button>
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full flex items-center justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-slate-900 bg-emerald-400 hover:bg-emerald-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition-colors"
                >
                  <Search className="w-4 h-4 mr-2" />
                  Generate Avatar
                </button>
              </form>
            </div>

            {/* View Selection */}
            <div className="bg-slate-800/50 backdrop-blur-xl rounded-xl border border-slate-700 p-6 shadow-sm">
                <div className="flex items-center space-x-2 mb-4">
                    <Layers className="w-5 h-5 text-emerald-400" />
                    <h3 className="text-lg font-semibold text-white">View Mode</h3>
                </div>
                <div className="grid grid-cols-2 gap-3">
                    {VIEW_OPTIONS.map((opt) => (
                        <button
                            key={opt.id}
                            onClick={() => setView(opt.id as AvatarView)}
                            className={`px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                                view === opt.id 
                                ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' 
                                : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                            }`}
                        >
                            {opt.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Color Controls */}
            <ColorControls color={bgColor} onChange={setBgColor} />

          </div>

          {/* Right Column: Preview */}
          <div className="lg:col-span-8 flex flex-col">
             <div className="sticky top-8">
                 <div className="bg-slate-800/30 rounded-2xl p-1 border border-slate-700/50">
                    <div className="bg-slate-900/50 rounded-xl p-8 lg:p-12 flex justify-center items-center min-h-[500px] border border-slate-800/50">
                        <SkinDisplay username={username} view={view} bgColor={bgColor} />
                    </div>
                 </div>
                 
                 <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="bg-slate-800/40 p-4 rounded-lg border border-slate-700/50">
                        <div className="text-slate-400 text-xs uppercase tracking-wider font-semibold mb-1">Status</div>
                        <div className="text-emerald-400 font-medium flex items-center">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 mr-2 animate-pulse"></span>
                            Online
                        </div>
                    </div>
                    <div className="bg-slate-800/40 p-4 rounded-lg border border-slate-700/50">
                        <div className="text-slate-400 text-xs uppercase tracking-wider font-semibold mb-1">Format</div>
                        <div className="text-white font-medium">.PNG (Transparent supported)</div>
                    </div>
                    <div className="bg-slate-800/40 p-4 rounded-lg border border-slate-700/50">
                        <div className="text-slate-400 text-xs uppercase tracking-wider font-semibold mb-1">API Latency</div>
                        <div className="text-white font-medium">~45ms</div>
                    </div>
                 </div>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default App;