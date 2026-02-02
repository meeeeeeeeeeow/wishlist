
export enum ItemStatus {
  AVAILABLE = 'available',
  RESERVED = 'reserved',
  PURCHASED = 'purchased',
}

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface WishlistItem {
  id: string;
  wishlistId: string;
  title: string;
  price: number;
  link: string;
  note: string;
  priority: number;
  status: ItemStatus;
  imageUrl?: string;
  reservedBy?: string;
  reservedAt?: string;
  purchasedAt?: string;
}

export interface Wishlist {
  id: string;
  ownerId: string;
  title: string;
  description: string;
  currency: string;
  shareId: string;
  createdAt: string;
}

export type WishlistItemOwnerView = Omit<WishlistItem, 'status' | 'reservedBy' | 'reservedAt' | 'purchasedAt'>;

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}
