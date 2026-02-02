
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User } from '../types';
import { storageService } from '../services/storageService';
import { Button } from '../components/Button';
import { ChevronLeft, Sparkles, Wand2 } from 'lucide-react';

interface CreateWishlistProps {
  user: User;
}

const CreateWishlist: React.FC<CreateWishlistProps> = ({ user }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [currency, setCurrency] = useState('RUB');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title) {
      const newList = storageService.createWishlist(user.id, title, description, currency);
      navigate(`/wishlist/${newList.id}`);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <button 
        onClick={() => navigate('/dashboard')}
        className="mb-8 text-[#1a1a1a] opacity-50 hover:opacity-100 flex items-center gap-2 font-black uppercase tracking-widest text-xs transition-opacity"
      >
        <ChevronLeft size={16} /> Назад в Дашборд
      </button>

      <div className="bubble-card p-10 bg-white">
        <h1 className="text-4xl font-black text-[#1a1a1a] mb-2 flex items-center gap-3">
          Новый Вишлист <Sparkles className="text-[#7B2CBF]" />
        </h1>
        <p className="font-bold text-black/50 mb-10">Придумайте тему для ваших будущих подарков.</p>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="space-y-2">
            <label className="text-sm font-black uppercase tracking-widest ml-4">Название списка</label>
            <input 
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Напр., Мой День Рождения"
              className="w-full pill-input text-xl"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-black uppercase tracking-widest ml-4">Описание (опционально)</label>
            <textarea 
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Пару слов для друзей..."
              rows={3}
              className="w-full pill-input text-xl min-h-[120px] rounded-[32px] resize-none"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-black uppercase tracking-widest ml-4">Валюта</label>
            <select 
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="w-full pill-input text-xl bg-white"
            >
              <option value="RUB">RUB (₽)</option>
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="GBP">GBP (£)</option>
            </select>
          </div>

          <Button type="submit" variant="yellow" size="lg" fullWidth className="text-2xl py-6 mt-4">
            Создать вишлист <Wand2 className="ml-2" />
          </Button>
        </form>
      </div>
    </div>
  );
};

export default CreateWishlist;
