import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product } from './data';

export interface CartItem {
  product: Product;
  selectedSize: string;
  selectedColor: string;
  quantity: number;
  customNote?: string;
}

interface CartStoreState {
  cart: CartItem[];
  wishlist: Product[];
  isCartOpen: boolean;
  addToCart: (product: Product, selectedSize: string, selectedColor: string, quantity?: number, customNote?: string) => void;
  removeFromCart: (productId: string, selectedSize: string) => void;
  updateQuantity: (productId: string, selectedSize: string, newQty: number) => void;
  clearCart: () => void;
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;
  openCart: () => void;
  closeCart: () => void;
  getTotalPrice: () => number;
  getTotalItems: () => number;
}

export const useCartStore = create<CartStoreState>()(
  persist(
    (set, get) => ({
      cart: [],
      wishlist: [],
      isCartOpen: false,

      addToCart: (product: Product, selectedSize: string, selectedColor: string, quantity = 1, customNote = '') => {
        set((state: CartStoreState) => {
          const existingIndex = state.cart.findIndex(
            (item: CartItem) => item.product.id === product.id && item.selectedSize === selectedSize
          );

          if (existingIndex > -1) {
            const updatedCart = [...state.cart];
            updatedCart[existingIndex].quantity += quantity;
            if (customNote) updatedCart[existingIndex].customNote = customNote;
            return { cart: updatedCart, isCartOpen: true };
          }

          return {
            cart: [
              ...state.cart,
              { product, selectedSize, selectedColor, quantity, customNote },
            ],
            isCartOpen: true,
          };
        });
      },

      removeFromCart: (productId: string, selectedSize: string) => {
        set((state: CartStoreState) => ({
          cart: state.cart.filter(
            (item: CartItem) => !(item.product.id === productId && item.selectedSize === selectedSize)
          ),
        }));
      },

      updateQuantity: (productId: string, selectedSize: string, newQty: number) => {
        if (newQty <= 0) {
          get().removeFromCart(productId, selectedSize);
          return;
        }
        set((state: CartStoreState) => ({
          cart: state.cart.map((item: CartItem) => {
            if (item.product.id === productId && item.selectedSize === selectedSize) {
              return { ...item, quantity: newQty };
            }
            return item;
          }),
        }));
      },

      clearCart: () => set({ cart: [] }),

      toggleWishlist: (product: Product) => {
        set((state: CartStoreState) => {
          const exists = state.wishlist.some((p: Product) => p.id === product.id);
          if (exists) {
            return { wishlist: state.wishlist.filter((p: Product) => p.id !== product.id) };
          }
          return { wishlist: [...state.wishlist, product] };
        });
      },

      isInWishlist: (productId: string) => {
        return get().wishlist.some((p: Product) => p.id === productId);
      },

      openCart: () => set({ isCartOpen: true }),
      closeCart: () => set({ isCartOpen: false }),

      getTotalPrice: () => {
        return get().cart.reduce((total: number, item: CartItem) => {
          const itemPrice = item.product.salePrice || item.product.price;
          return total + itemPrice * item.quantity;
        }, 0);
      },

      getTotalItems: () => {
        return get().cart.reduce((count: number, item: CartItem) => count + item.quantity, 0);
      },
    }),
    {
      name: 'zebquil-cart-storage',
    }
  )
);
