
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { User, Wishlist, WishlistItemOwnerView } from '../types';
import { storageService } from '../services/storageService';
import { Button } from '../components/Button';
import { GoogleGenAI } from "@google/genai";
import { 
  ChevronLeft, 
  Plus, 
  Copy, 
  CheckCircle, 
  Trash2, 
  Pencil, 
  Gift, 
  ExternalLink, 
  Sparkles,
  X,
  Save,
  Wand2,
  Loader2,
  Image as ImageIcon
} from 'lucide-react';

interface WishlistOwnerViewProps { user: User; }

const WishlistOwnerView: React.FC<WishlistOwnerViewProps> = ({ user }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [wishlist, setWishlist] = useState<Wishlist | null>(null);
  const [items, setItems] = useState<WishlistItemOwnerView[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [editingItem, setEditingItem] = useState<WishlistItemOwnerView | null>(null);
  const [copySuccess, setCopySuccess] = useState(false);
  const [newItem, setNewItem] = useState({ title: '', price: 0, link: '', note: '', imageUrl: '' });
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    if (id) {
      const list = storageService.getWishlistsByOwner(user.id).find(l => l.id === id);
      if (list) {
        setWishlist(list);
        setItems(storageService.getItemsByWishlistOwner(id));
      } else navigate('/dashboard');
    }
  }, [id, user.id, navigate]);

  const generateNewEmoji = async (text: string) => {
    if (!text) return;
    setIsGenerating(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [
            { text: `A high-quality 3D claymorphism icon of "${text}", vibrant pop colors, soft studio lighting, clean bold shapes, isolated on a pure white background, cute aesthetic, 4k render style.` }
          ]
        },
        config: {
          imageConfig: { aspectRatio: "1:1" }
        }
      });

      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          const base64 = part.inlineData.data;
          const url = `data:image/png;base64,${base64}`;
          if (editingItem) {
            setEditingItem({ ...editingItem, imageUrl: url });
          } else {
            setNewItem({ ...newItem, imageUrl: url });
          }
          break;
        }
      }
    } catch (err) {
      console.error("AI Generation failed", err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (id && newItem.title) {
      storageService.addItem(id, newItem);
      setItems(storageService.getItemsByWishlistOwner(id));
      setNewItem({ title: '', price: 0, link: '', note: '', imageUrl: '' });
      setIsAdding(false);
    }
  };

  const handleUpdateItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingItem) {
      storageService.updateItem(editingItem.id, editingItem);
      setItems(storageService.getItemsByWishlistOwner(id!));
      setEditingItem(null);
    }
  };

  const shareUrl = `${window.location.origin}/#/share/${wishlist?.shareId}`;
  const copyToClipboard = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  if (!wishlist) return null;

  return (
    <div className="max-w-5xl mx-auto px-4 py-16">
      <header className="mb-16">
        <button onClick={() => navigate('/dashboard')} className="mb-10 text-black/60 hover:text-black flex items-center gap-3 font-bold uppercase tracking-widest text-xs transition-colors">
          <ChevronLeft size={16} /> Назад в Хаб
        </button>
        <div className="flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="flex-1">
            <h1 className="text-6xl font-black tracking-tighter mb-4">{wishlist.title}</h1>
            <p className="text-xl font-bold text-black/40">{wishlist.description || 'Твоя зона комфорта и желаний.'}</p>
          </div>
          <div className="bubble-card p-8 bg-[#dec4ff]/20 border-[4px] border-[#1a1a1a] flex-1 w-full md:max-w-md relative overflow-hidden backdrop-blur-md">
            <h3 className="text-xs font-black text-[#1a1a1a] uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
              Секретная ссылка <Sparkles size={14} className="text-[#7B2CBF]" />
            </h3>
            <div className="flex gap-3 relative">
              <input readOnly value={shareUrl} className="flex-1 bg-white/50 pill-input border-[4px] border-[#1a1a1a] text-sm font-bold h-12" />
              <Button size="sm" variant="yellow" onClick={copyToClipboard} className="h-12 px-6">
                {copySuccess ? <CheckCircle size={18} /> : <Copy size={18} />}
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex justify-between items-center mb-10">
        <h2 className="text-4xl font-black tracking-tight">Твой список ({items.length})</h2>
        <Button variant="secondary" onClick={() => setIsAdding(true)} className="px-8 py-4 rounded-[24px]">
          <Plus className="mr-2" /> Добавить
        </Button>
      </div>

      {(isAdding || editingItem) && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-[12px] z-50 flex items-center justify-center p-4" onClick={() => { setIsAdding(false); setEditingItem(null); }}>
          <div className="bubble-card bg-[#dec4ff] w-full max-w-lg p-10 border-[4px] shadow-[12px_12px_0px_#1a1a1a]" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-4xl font-black tracking-tight text-[#1a1a1a]">
                {editingItem ? 'Обновить' : 'Новый'} Подарок
              </h3>
              <button onClick={() => { setIsAdding(false); setEditingItem(null); }} className="w-10 h-10 border-[4px] border-[#1a1a1a] rounded-full flex items-center justify-center hover:bg-white transition-all">
                <X size={18} />
              </button>
            </div>
            <form onSubmit={editingItem ? handleUpdateItem : handleAddItem} className="space-y-6">
              
              <div className="flex justify-center mb-4">
                <div className="relative group">
                  <div className="w-44 h-44 bg-white border-[4px] border-[#1a1a1a] rounded-[40px] shadow-[8px_8px_0px_#1a1a1a] flex items-center justify-center overflow-hidden">
                    {isGenerating ? (
                      <div className="flex flex-col items-center gap-2">
                        <Loader2 className="animate-spin text-[#7B2CBF]" size={48} />
                        <span className="text-[10px] font-black uppercase">Магия...</span>
                      </div>
                    ) : (editingItem?.imageUrl || newItem.imageUrl) ? (
                      <img src={editingItem?.imageUrl || newItem.imageUrl} className="w-full h-full object-cover animate-pop" />
                    ) : (
                      <div className="text-black/10"><ImageIcon size={64} /></div>
                    )}
                  </div>
                  <button 
                    type="button"
                    onClick={() => generateNewEmoji(editingItem ? editingItem.title : newItem.title)}
                    disabled={isGenerating || !(editingItem ? editingItem.title : newItem.title)}
                    className="absolute -bottom-2 -right-2 bg-[#FFD93D] border-[4px] border-[#1a1a1a] p-3 rounded-2xl shadow-[4px_4px_0px_#1a1a1a] hover:scale-110 active:scale-95 transition-all disabled:opacity-50"
                  >
                    <Wand2 size={24} />
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest ml-6">Название</label>
                <input 
                  required 
                  value={editingItem ? editingItem.title : newItem.title} 
                  onChange={e => editingItem ? setEditingItem({...editingItem, title: e.target.value}) : setNewItem({...newItem, title: e.target.value})} 
                  className="w-full pill-input text-xl h-16 bg-white border-[4px] border-[#1a1a1a]" 
                  placeholder="Что ты хочешь?" 
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest ml-6">Цена ({wishlist.currency})</label>
                  <input 
                    type="number" 
                    value={editingItem ? editingItem.price : newItem.price} 
                    onChange={e => editingItem ? setEditingItem({...editingItem, price: Number(e.target.value)}) : setNewItem({...newItem, price: Number(e.target.value)})} 
                    className="w-full pill-input text-xl h-16 bg-white border-[4px] border-[#1a1a1a]" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest ml-6">Ссылка</label>
                  <input 
                    value={editingItem ? editingItem.link : newItem.link} 
                    onChange={e => editingItem ? setEditingItem({...editingItem, link: e.target.value}) : setNewItem({...newItem, link: e.target.value})} 
                    className="w-full pill-input text-xl h-16 bg-white border-[4px] border-[#1a1a1a]" 
                    placeholder="https://..." 
                  />
                </div>
              </div>
              <Button type="submit" variant="coral" fullWidth size="lg" className="py-6 text-2xl rounded-[30px]">
                {editingItem ? <><Save className="mr-2" /> Сохранить</> : <><Gift className="mr-2" /> Добавить</>}
              </Button>
            </form>
          </div>
        </div>
      )}

      <div className="grid gap-10">
        {items.map(item => (
          <div 
            key={item.id} 
            onClick={() => setEditingItem(item)}
            className="bubble-card p-8 bg-white flex items-center justify-between group cursor-pointer border-[4px] border-[#1a1a1a] shadow-[10px_10px_0px_#1a1a1a]"
          >
            <div className="flex items-center gap-10">
              <div className="w-32 h-32 bg-[#dec4ff] border-[4px] border-[#1a1a1a] rounded-[32px] overflow-hidden flex items-center justify-center shadow-[6px_6px_0px_#1a1a1a] group-hover:rotate-3 transition-transform shrink-0">
                {item.imageUrl ? (
                  <img src={item.imageUrl} className="w-full h-full object-cover" />
                ) : (
                  <Gift size={48} />
                )}
              </div>
              <div>
                <h4 className="text-4xl md:text-5xl font-black tracking-tighter mb-2 uppercase italic">{item.title}</h4>
                <p className="font-black text-black/30 tracking-wider uppercase text-xl">
                  {item.price} {wishlist.currency}
                </p>
                {item.note && <p className="text-sm font-bold text-black/60 mt-4 line-clamp-1 italic">"{item.note}"</p>}
              </div>
            </div>
            <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity" onClick={e => e.stopPropagation()}>
              <Button variant="outline" size="sm" className="px-5 py-5" onClick={() => setEditingItem(item)}>
                <Pencil size={20} />
              </Button>
              <Button variant="outline" size="sm" className="px-5 py-5" onClick={() => {
                storageService.deleteItem(item.id);
                if (id) setItems(storageService.getItemsByWishlistOwner(id));
              }}>
                <Trash2 size={20} className="text-red-500" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WishlistOwnerView;
