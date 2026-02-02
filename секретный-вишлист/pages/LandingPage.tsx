
import React, { useState } from 'react';
import { Button } from '../components/Button';
import { Rocket, PartyPopper, FerrisWheel, Sparkles } from 'lucide-react';

interface LandingPageProps {
  onLogin: (email: string, name: string) => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && name) {
      onLogin(email, name);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Banner */}
      <div className="bg-[#7B2CBF] py-8 border-b-[6px] border-[#1a1a1a] relative">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-white text-4xl md:text-6xl font-black italic tracking-tighter uppercase">
            Summer 2025.8 <br className="md:hidden" /> Carnival Day
          </h2>
        </div>
      </div>

      <div className="flex-1 p-4 md:p-12 flex items-center justify-center relative overflow-hidden">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center w-full relative z-10">
          <div className="space-y-8 text-center lg:text-left animate-pop">
             <h1 className="text-6xl md:text-9xl font-black text-[#1a1a1a] leading-none drop-shadow-[8px_8px_0px_#fff]">
              Secret<br/>
              <span className="text-[#7B2CBF]">Wishlist</span>
            </h1>
            <p className="text-2xl md:text-3xl font-bold text-[#1a1a1a] max-w-lg mx-auto lg:mx-0 leading-tight">
              Создавай бабблы желаний. Друзья бронируют, а ты получаешь гору сюрпризов! <FerrisWheel className="inline-block ml-2 text-[#7B2CBF]" size={32} />
            </p>
            <div className="flex justify-center lg:justify-start gap-6">
               <div className="w-20 h-20 bg-[#FFD93D] border-[4px] border-[#1a1a1a] rounded-full flex items-center justify-center shadow-[6px_6px_0px_#1a1a1a]">
                 <PartyPopper size={40} />
               </div>
               <div className="w-20 h-20 bg-[#9DF9AC] border-[4px] border-[#1a1a1a] rounded-[24px] flex items-center justify-center shadow-[6px_6px_0px_#1a1a1a] rotate-12">
                 <FerrisWheel size={40} />
               </div>
            </div>
          </div>

          <div className="bubble-card p-8 md:p-12 animate-pop" style={{animationDelay: '0.2s'}}>
            <h2 className="text-3xl font-black mb-8 text-[#1a1a1a] flex items-center gap-3">
              Пора начинать! <Rocket className="text-[#7B2CBF]" />
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-black uppercase tracking-widest ml-4">Твой Ник</label>
                <input 
                  type="text" required value={name} onChange={(e) => setName(e.target.value)}
                  placeholder="Напр. Супер-Олег" className="w-full pill-input text-xl"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-black uppercase tracking-widest ml-4">Email</label>
                <input 
                  type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                  placeholder="hello@carnival.day" className="w-full pill-input text-xl"
                />
              </div>
              <Button type="submit" variant="yellow" size="lg" fullWidth className="text-2xl py-6 mt-4">
                Зайти на праздник <Sparkles className="ml-2" />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
