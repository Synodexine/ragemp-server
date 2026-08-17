import { create } from "zustand";

type PlayerState = {
    money: number;
    setMoney: (money: number) => void;
    externalId: number;
    setExternalId: (externalId: number) => void;
};

export const usePlayerStore = create<PlayerState>((set) => ({
    money: 0,
    externalId: 0,
    setMoney: (money: number) => set({ money }),
    setExternalId: (externalId: number) => set({ externalId }),
}));