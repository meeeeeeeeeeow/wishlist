
import { Wishlist, WishlistItem, ItemStatus, WishlistItemOwnerView, User } from '../types';

const STORAGE_KEY_WISHLISTS = 'secret_wishlist_lists';
const STORAGE_KEY_ITEMS = 'secret_wishlist_items';
const STORAGE_KEY_AUTH = 'secret_wishlist_auth';

const generateId = () => Math.random().toString(36).substr(2, 9);

export const storageService = {
  getCurrentUser: (): User | null => {
    const data = localStorage.getItem(STORAGE_KEY_AUTH);
    return data ? JSON.parse(data) : null;
  },

  login: (email: string, name: string): User => {
    const user: User = { id: generateId(), email, name };
    localStorage.setItem(STORAGE_KEY_AUTH, JSON.stringify(user));
    return user;
  },

  logout: () => {
    localStorage.removeItem(STORAGE_KEY_AUTH);
  },

  getWishlistsByOwner: (ownerId: string): Wishlist[] => {
    const data = localStorage.getItem(STORAGE_KEY_WISHLISTS);
    const lists: Wishlist[] = data ? JSON.parse(data) : [];
    return lists.filter(l => l.ownerId === ownerId);
  },

  getWishlistByShareId: (shareId: string): Wishlist | null => {
    const data = localStorage.getItem(STORAGE_KEY_WISHLISTS);
    const lists: Wishlist[] = data ? JSON.parse(data) : [];
    return lists.find(l => l.shareId === shareId) || null;
  },

  createWishlist: (ownerId: string, title: string, description: string, currency: string): Wishlist => {
    const newList: Wishlist = {
      id: generateId(),
      ownerId,
      title,
      description,
      currency,
      shareId: generateId(),
      createdAt: new Date().toISOString(),
    };
    const data = localStorage.getItem(STORAGE_KEY_WISHLISTS);
    const lists = data ? JSON.parse(data) : [];
    lists.push(newList);
    localStorage.setItem(STORAGE_KEY_WISHLISTS, JSON.stringify(lists));
    return newList;
  },

  getItemsByWishlistOwner: (wishlistId: string): WishlistItemOwnerView[] => {
    const data = localStorage.getItem(STORAGE_KEY_ITEMS);
    const allItems: WishlistItem[] = data ? JSON.parse(data) : [];
    const filtered = allItems.filter(i => i.wishlistId === wishlistId);
    return filtered.map(({ status, reservedBy, reservedAt, purchasedAt, ...rest }) => rest);
  },

  getItemsByWishlistGuest: (wishlistId: string): WishlistItem[] => {
    const data = localStorage.getItem(STORAGE_KEY_ITEMS);
    const allItems: WishlistItem[] = data ? JSON.parse(data) : [];
    return allItems.filter(i => i.wishlistId === wishlistId);
  },

  addItem: (wishlistId: string, itemData: Partial<WishlistItem>): WishlistItem => {
    const newItem: WishlistItem = {
      id: generateId(),
      wishlistId,
      title: itemData.title || '',
      price: itemData.price || 0,
      link: itemData.link || '',
      note: itemData.note || '',
      priority: itemData.priority || 0,
      imageUrl: itemData.imageUrl || '',
      status: ItemStatus.AVAILABLE,
    };
    const data = localStorage.getItem(STORAGE_KEY_ITEMS);
    const items = data ? JSON.parse(data) : [];
    items.push(newItem);
    localStorage.setItem(STORAGE_KEY_ITEMS, JSON.stringify(items));
    return newItem;
  },

  updateItem: (itemId: string, itemData: Partial<WishlistItem>) => {
    const data = localStorage.getItem(STORAGE_KEY_ITEMS);
    let items: WishlistItem[] = data ? JSON.parse(data) : [];
    items = items.map(i => i.id === itemId ? { ...i, ...itemData } : i);
    localStorage.setItem(STORAGE_KEY_ITEMS, JSON.stringify(items));
  },

  deleteItem: (itemId: string) => {
    const data = localStorage.getItem(STORAGE_KEY_ITEMS);
    let items: WishlistItem[] = data ? JSON.parse(data) : [];
    items = items.filter(i => i.id !== itemId);
    localStorage.setItem(STORAGE_KEY_ITEMS, JSON.stringify(items));
  },

  reserveItem: (itemId: string, guestName: string): boolean => {
    const data = localStorage.getItem(STORAGE_KEY_ITEMS);
    let items: WishlistItem[] = data ? JSON.parse(data) : [];
    const itemIndex = items.findIndex(i => i.id === itemId);
    
    if (itemIndex === -1 || items[itemIndex].status !== ItemStatus.AVAILABLE) {
      return false;
    }

    items[itemIndex].status = ItemStatus.RESERVED;
    items[itemIndex].reservedBy = guestName;
    items[itemIndex].reservedAt = new Date().toISOString();
    localStorage.setItem(STORAGE_KEY_ITEMS, JSON.stringify(items));
    return true;
  },

  unreserveItem: (itemId: string, guestName: string): boolean => {
    const data = localStorage.getItem(STORAGE_KEY_ITEMS);
    let items: WishlistItem[] = data ? JSON.parse(data) : [];
    const itemIndex = items.findIndex(i => i.id === itemId);

    if (itemIndex === -1 || items[itemIndex].reservedBy !== guestName) {
      return false;
    }

    items[itemIndex].status = ItemStatus.AVAILABLE;
    delete items[itemIndex].reservedBy;
    delete items[itemIndex].reservedAt;
    localStorage.setItem(STORAGE_KEY_ITEMS, JSON.stringify(items));
    return true;
  }
};

if (!localStorage.getItem(STORAGE_KEY_WISHLISTS)) {
  const seedOwner = storageService.login('demo@example.com', 'Lucky Owner');
  const seedList = storageService.createWishlist(seedOwner.id, 'Мой День Рождения 🎂', 'Вещи, которые сделают меня счастливее!', 'RUB');
  storageService.addItem(seedList.id, { title: 'Игровая консоль', price: 55000 });
  storageService.addItem(seedList.id, { title: 'Крутые кроссовки', price: 12000 });
}
