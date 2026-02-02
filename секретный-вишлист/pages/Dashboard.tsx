
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Wishlist } from '../types';
import { storageService } from '../services/storageService';
import { Button } from '../components/Button';
import { 
  Plus, 
  ArrowRight, 
  Gift, 
  PartyPopper, 
  Cake, 
  Pizza, 
  Gamepad2, 
  Music, 
  Headphones,
  FerrisWheel
} from 'lucide-react';

interface DashboardProps {
  user: User;
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, onLogout }) => {
  const [wishlists, setWishlists] = useState<Wishlist[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const lists = storageService.getWishlistsByOwner(user.id);
    setWishlists(lists);
  }, [user.id]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-20 relative">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-20 gap-8 relative z-10 animate-slide-up">
        <div>
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-4 drop-shadow-[4px_4px_0px_#fff]">
            Мой <span className="text-[#7B2CBF]">Вишлист</span>
          </h1>
        </div>
        <div className="flex gap-4 w-full md:w-auto">
          <Button variant="outline" size="lg" onClick={onLogout}>Выход</Button>
          <Button variant="secondary" size="lg" onClick={() => navigate('/create')}>
            <Plus className="mr-2" /> Создать
          </Button>
        </div>
      </header>

      <div className="grid sm:grid-cols-2 gap-12 relative z-10">
        {wishlists.map((list, idx) => (
          <div key={list.id} className="animate-pop" style={{animationDelay: `${idx * 0.1}s`}}>
            <WishlistCard list={list} />
          </div>
        ))}
        
        <div 
          onClick={() => navigate('/create')}
          className="bubble-card p-20 flex flex-col items-center justify-center border-dashed border-[#1a1a1a]/20 bg-white/50 cursor-pointer group animate-pop"
          style={{animationDelay: `${wishlists.length * 0.1}s`}}
        >
          <div className="w-24 h-24 rounded-full border-[4px] border-dashed border-[#1a1a1a] flex items-center justify-center mb-8 text-black/20 group-hover:scale-110 transition-all">
            <Plus size={48} />
          </div>
          <span className="font-black text-black/20 text-3xl uppercase tracking-tighter">Новый список</span>
        </div>
      </div>
    </div>
  );
};

const WishlistCard: React.FC<{ list: Wishlist }> = ({ list }) => {
  const navigate = useNavigate();
  const itemCount = storageService.getItemsByWishlistOwner(list.id).length;
  
  const colors = ['bg-[#FFD93D]', 'bg-[#FF85A1]', 'bg-[#9DF9AC]', 'bg-[#7B2CBF]'];
  const index = Math.abs(list.id.charCodeAt(0)) % colors.length;
  const bgColor = colors[index];

  const icons = [
    <Cake size={120} />, 
    <FerrisWheel size={120} />, 
    <PartyPopper size={120} />, 
    <Pizza size={120} />, 
    <Gift size={120} />, 
    <Headphones size={120} />,
    <Music size={120} />
  ];
  const icon = icons[Math.abs(list.id.charCodeAt(1)) % icons.length];

  return (
    <div 
      onClick={() => navigate(`/wishlist/${list.id}`)}
      className="bubble-card flex flex-col cursor-pointer group h-full"
    >
      <div className={`h-48 ${bgColor} border-b-[4px] border-[#1a1a1a] flex items-center justify-center p-4 group-hover:scale-105 transition-transform duration-300 overflow-hidden relative text-white/90`}>
        {icon}
      </div>
      <div className="flex-1 p-8 flex flex-col justify-between">
        <div>
          <h3 className="text-4xl font-black mb-4 leading-none tracking-tight group-hover:text-[#7B2CBF] transition-colors">{list.title}</h3>
          <p className="text-xl font-bold text-black/50 line-clamp-2">{list.description || 'Нажми, чтобы добавить желания...'}</p>
        </div>
        <div className="flex justify-between items-center mt-10">
          <span className="bg-[#1a1a1a] text-white px-6 py-2 rounded-full text-sm font-black tracking-widest uppercase shadow-[4px_4px_0px_#9DF9AC] flex items-center gap-2">
            <Gift size={16} /> {itemCount} ПОДАРКОВ
          </span>
          <div className="w-16 h-16 rounded-full border-[4px] border-[#1a1a1a] flex items-center justify-center font-black bg-white group-hover:bg-[#FFD93D] group-hover:scale-110 transition-all shadow-[4px_4px_0px_#1a1a1a] text-2xl">
            <ArrowRight size={24} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
