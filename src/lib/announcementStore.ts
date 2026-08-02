import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AnnouncementStore {
  text: string;
  isEnabled: boolean;
  setAnnouncement: (text: string) => void;
  toggleAnnouncement: (enabled: boolean) => void;
}

export const useAnnouncementStore = create<AnnouncementStore>()(
  persist(
    (set) => ({
      text: '✦ FREE EXPRESS SHIPPING ACROSS PAKISTAN & WORLDWIDE DELIVERY ✦ ZEBQUIL WEAR — HAUTE COUTURE 2026/2027 ✦ FESTIVE SALE UP TO 40% OFF ✦ COMPLIMENTARY BESPOKE FITTING ✦ CASH ON DELIVERY AVAILABLE ✦',
      isEnabled: true,
      setAnnouncement: (text) => set({ text }),
      toggleAnnouncement: (enabled) => set({ isEnabled: enabled }),
    }),
    {
      name: 'zebquil-announcement',
    }
  )
);
