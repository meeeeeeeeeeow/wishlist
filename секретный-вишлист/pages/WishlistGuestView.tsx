
import React, { useState, useEffect, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { Wishlist, WishlistItem, ItemStatus } from '../types';
import { storageService } from '../services/storageService';
import { Button } from '../components/Button';
import { 
  Gift, 
  Ghost, 
  X, 
  ShoppingCart, 
  Heart, 
  Ban, 
  ExternalLink, 
  Glasses, 
  Sparkles,
  ArrowUpDown,
  Filter,
  PartyPopper,
  MessageCircle,
  Moon
} from 'lucide-react';

const WishlistGuestView: React.FC = () => {
  const { shareId } = useParams<{ shareId: string }>();
  const [wishlist, setWishlist] = useState<Wishlist | null>(null);
  const [items, setItems] = useState<WishlistItem[]>([]);
  const [guestName, setGuestName] = useState<string>('');
  const [isPromptingName, setIsPromptingName] = useState(false);
  const [celebration, setCelebration] = useState(false);
  const [selectedItem, setSelectedItem] = useState<WishlistItem | null>(null);
  
  const [sortBy, setSortBy] = useState<'price-asc' | 'price-desc'>('price-asc');
  const [maxBudget, setMaxBudget] = useState<number>(100000);

  const fetchItems = useCallback(() => {
    if (wishlist) {
      const data = storageService.getItemsByWishlistGuest(wishlist.id);
      setItems(data);
      if (selectedItem) {
        const updated = data.find(i => i.id === selectedItem.id);
        if (updated) setSelectedItem(updated);
      }
    }
  }, [wishlist, selectedItem]);

  useEffect(() => {
    if (shareId) {
      const list = storageService.getWishlistByShareId(shareId);
      if (list) setWishlist(list);
    }
    const savedName = localStorage.getItem('secret_wishlist_guest_name');
    if (savedName) setGuestName(savedName);
  }, [shareId]);

  useEffect(() => {
    fetchItems();
    const interval = setInterval(fetchItems, 10000);
    return () => clearInterval(interval);
  }, [fetchItems]);

  const handleReserve = (item: WishlistItem) => {
    if (!guestName) {
      setIsPromptingName(true);
      return;
    }
    if (item.status === ItemStatus.AVAILABLE) {
      const success = storageService.reserveItem(item.id, guestName);
      if (success) {
        fetchItems();
        setCelebration(true);
        setTimeout(() => setCelebration(false), 2000);
      }
    } else if (item.status === ItemStatus.RESERVED && item.reservedBy === guestName) {
      const success = storageService.unreserveItem(item.id, guestName);
      if (success) fetchItems();
    }
  };

  const handleNameSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (guestName) {
      localStorage.setItem('secret_wishlist_guest_name', guestName);
      setIsPromptingName(false);
    }
  };

  if (!wishlist) return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <Ghost size={64} className="mb-4" />
      <h1 className="text-3xl font-black uppercase">Списка нет</h1>
    </div>
  );

  const filteredItems = items
    .filter(item => item.price <= maxBudget)
    .sort((a, b) => sortBy === 'price-asc' ? a.price - b.price : b.price - a.price);

  return (
    <div className="min-h-screen pb-20 relative overflow-hidden">
      {celebration && (
        <div className="fixed inset-0 pointer-events-none z-[100] flex items-center justify-center">
          <div className="animate-pop text-[#7B2CBF]">
            <PartyPopper size={160} />
          </div>
        </div>
      )}

      <div className="bg-[#7B2CBF] border-b-[6px] border-[#1a1a1a] py-24 px-4 relative">
        <div className="max-w-4xl mx-auto text-center relative z-10 animate-pop">
          <div className="inline-block bg-[#9DF9AC] border-[4px] border-[#1a1a1a] rounded-full px-8 py-2 text-xs font-black uppercase tracking-widest mb-8 shadow-[4px_4px_0px_#1a1a1a]">
            ✨ КАРНАВАЛ ЖЕЛАНИЙ ✨
          </div>
          <h1 className="text-6xl md:text-9xl font-black text-white mb-6 drop-shadow-[8px_8px_0px_#1a1a1a] uppercase italic tracking-tighter">
            {wishlist.title}
          </h1>
          <p className="text-2xl font-bold text-white/80 max-w-2xl mx-auto">
            {wishlist.description || "Бронируй, чтобы никто другой не подарил то же самое!"}
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 -mt-12 relative z-10">
        <div className="bubble-card p-10 flex flex-col md:flex-row gap-8 items-center mb-16 animate-slide-up border-[4px] border-[#1a1a1a]">
          <div className="flex flex-col gap-2 flex-1 w-full">
            <span className="font-black text-[10px] uppercase tracking-widest ml-4 flex items-center gap-2">
              <ArrowUpDown size={12} /> Сортировка
            </span>
            <select 
              value={sortBy} 
              onChange={e => setSortBy(e.target.value as any)}
              className="w-full bg-white pill-input border-[4px] border-[#1a1a1a]"
            >
              <option value="price-asc">Дешевле 🔽</option>
              <option value="price-desc">Дороже 🔼</option>
            </select>
          </div>
          <div className="flex flex-col gap-2 flex-1 w-full">
             <span className="font-black text-[10px] uppercase tracking-widest ml-4 flex items-center gap-2">
               <Filter size={12} /> Макс. бюджет
             </span>
             <div className="flex items-center gap-6">
               <input 
                 type="range" min="0" max="100000" step="1000" 
                 value={maxBudget} onChange={e => setMaxBudget(Number(e.target.value))}
                 className="flex-1 accent-[#7B2CBF] cursor-pointer"
               />
               <span className="font-black text-[#7B2CBF] text-2xl min-w-[120px] border-[4px] border-[#1a1a1a] p-3 bg-white rounded-2xl text-center shadow-[4px_4px_0px_#1a1a1a]">
                 {maxBudget}
               </span>
             </div>
          </div>
        </div>

        <div className="space-y-12">
          {filteredItems.length > 0 ? filteredItems.map((item, idx) => (
            <div key={item.id} className="animate-slide-up" style={{animationDelay: `${idx * 0.1}s`}}>
              <ItemCard 
                item={item} 
                currency={wishlist.currency} 
                guestName={guestName} 
                onReserve={() => handleReserve(item)}
                onClick={() => setSelectedItem(item)}
              />
            </div>
          )) : (
            <div className="text-center py-20 animate-pop">
              <div className="mb-4 text-black/10 flex justify-center">
                <Moon size={120} />
              </div>
              <p className="text-3xl font-black text-black/20 uppercase tracking-tighter">В этом бюджете пусто...</p>
            </div>
          )}
        </div>
      </div>

      {isPromptingName && (
        <div className="fixed inset-0 bg-[#7B2CBF]/80 backdrop-blur-md z-[60] flex items-center justify-center p-4">
          <div className="bubble-card bg-white w-full max-w-md p-12 animate-pop border-[4px] border-[#1a1a1a]">
            <h3 className="text-4xl font-black mb-4 text-center italic uppercase">Кто ты?</h3>
            <p className="font-bold text-black/60 mb-10 text-lg text-center">Это секретный список! Твой ник нужен только для брони.</p>
            <form onSubmit={handleNameSubmit} className="space-y-6">
              <input 
                required autoFocus value={guestName} onChange={e => setGuestName(e.target.value)}
                placeholder="Твое имя" className="w-full pill-input text-xl border-[4px] border-[#1a1a1a]"
              />
              <Button variant="primary" fullWidth size="lg" className="h-20 text-2xl">
                Смотреть <PartyPopper className="ml-2" />
              </Button>
            </form>
          </div>
        </div>
      )}

      {selectedItem && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[70] flex items-center justify-center p-4" onClick={() => setSelectedItem(null)}>
          <div className="bubble-card bg-white w-full max-w-2xl p-10 animate-pop relative border-[4px] border-[#1a1a1a]" onClick={e => e.stopPropagation()}>
            <button 
              onClick={() => setSelectedItem(null)}
              className="absolute top-6 right-6 w-12 h-12 border-[4px] border-[#1a1a1a] rounded-full flex items-center justify-center hover:bg-[#FFD93D] transition-all"
            >
              <X size={24} />
            </button>
            
            <div className="flex flex-col md:flex-row gap-12 items-center text-center md:text-left">
              <div className="w-48 h-48 md:w-64 md:h-64 rounded-[48px] border-[4px] border-[#1a1a1a] flex items-center justify-center shadow-[12px_12px_0px_#1a1a1a] shrink-0 bg-white overflow-hidden">
                {selectedItem.imageUrl ? (
                  <img src={selectedItem.imageUrl} className="w-full h-full object-cover" />
                ) : (
                  <Gift size={80} className="text-black/10" />
                )}
              </div>
              <div className="flex-1">
                <h2 className="text-5xl md:text-7xl font-black leading-none mb-4 uppercase tracking-tighter italic">{selectedItem.title}</h2>
                <p className="text-4xl font-black text-[#7B2CBF] mb-10">{selectedItem.price} {wishlist.currency}</p>
                <div className="flex flex-col gap-4">
                  {selectedItem.link && (
                    <Button variant="yellow" fullWidth size="lg" onClick={() => window.open(selectedItem.link, '_blank')} className="py-6 text-2xl">
                      В магазин <ShoppingCart className="ml-2" />
                    </Button>
                  )}
                  <Button 
                    variant={selectedItem.status === ItemStatus.RESERVED && selectedItem.reservedBy === guestName ? 'outline' : (selectedItem.status === ItemStatus.RESERVED ? 'ghost' : 'coral')}
                    disabled={selectedItem.status === ItemStatus.RESERVED && selectedItem.reservedBy !== guestName}
                    onClick={() => handleReserve(selectedItem)}
                    fullWidth size="lg" className="py-6 text-2xl"
                  >
                    {selectedItem.status === ItemStatus.RESERVED && selectedItem.reservedBy === guestName ? 'Снять бронь' : (selectedItem.status === ItemStatus.RESERVED ? 'ЗАНЯТО' : 'БЕРУ! ✨')}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const ItemCard: React.FC<{ item: WishlistItem; currency: string; guestName: string; onReserve: () => void; onClick: () => void; }> = ({ item, currency, guestName, onReserve, onClick }) => {
  const isMe = item.status === ItemStatus.RESERVED && item.reservedBy === guestName;
  const isTaken = item.status === ItemStatus.RESERVED && item.reservedBy !== guestName;
  
  return (
    <div 
      onClick={onClick}
      className={`
        bubble-card p-8 flex flex-col md:flex-row gap-8 items-center group relative cursor-pointer border-[4px] border-[#1a1a1a] shadow-[10px_10px_0px_#1a1a1a]
        ${isTaken ? 'bg-gray-100 opacity-60 grayscale' : (isMe ? 'bg-[#9DF9AC]' : 'bg-white')}
      `}
    >
      {isTaken && (
        <div className="absolute top-4 right-4 bg-white border-[3px] border-[#1a1a1a] rounded-2xl px-4 py-2 -rotate-6 z-20 text-xs font-black shadow-[4px_4px_0px_#1a1a1a] uppercase">
          Занято 🤫
        </div>
      )}
      {isMe && (
        <div className="absolute top-4 right-4 bg-[#FFD93D] border-[3px] border-[#1a1a1a] rounded-2xl px-4 py-2 rotate-6 z-20 text-xs font-black shadow-[4px_4px_0px_#1a1a1a] uppercase">
          Беру я! 💖
        </div>
      )}
      
      <div className={`w-32 h-32 rounded-[32px] border-[4px] border-[#1a1a1a] flex items-center justify-center shadow-[8px_8px_0px_#1a1a1a] shrink-0 transition-transform group-hover:scale-110 group-hover:rotate-3 overflow-hidden ${isTaken ? 'bg-gray-200' : 'bg-[#dec4ff]'}`}>
        {item.imageUrl ? (
          <img src={item.imageUrl} className="w-full h-full object-cover" />
        ) : (
          <Gift size={48} className="text-[#1a1a1a]" />
        )}
      </div>
      <div className="flex-1 text-center md:text-left">
        <h4 className={`text-4xl font-black mb-2 tracking-tighter uppercase italic ${isTaken ? 'line-through decoration-[#FF85A1] decoration-[6px]' : ''}`}>
          {item.title}
        </h4>
        <p className="text-3xl font-black text-[#7B2CBF] drop-shadow-[2px_2px_0px_#fff]">
          {item.price} {currency}
        </p>
      </div>
      <div className="shrink-0 w-full md:w-auto" onClick={e => e.stopPropagation()}>
        <Button 
          variant={isMe ? 'outline' : (isTaken ? 'ghost' : 'coral')}
          disabled={isTaken}
          onClick={onReserve}
          size="lg"
          fullWidth
          className="h-20 px-12 transition-all group-hover:translate-x-1"
        >
          {isMe ? 'ПЕРЕДУМАЛ' : (isTaken ? 'ЗАНЯТО' : 'БЕРУ! ✨')}
        </Button>
      </div>
    </div>
  );
};

export default WishlistGuestView;
