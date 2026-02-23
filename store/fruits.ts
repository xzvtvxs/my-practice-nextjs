import { create } from "zustand";

interface FruitsStore {
  appleCount: number;
  peachCount: number;
  peareCount: number;
  appleIncrement: () => void;
  appleDecrement: () => void;
  peachIncrement: () => void;
  peachDecrement: () => void;
  peareIncrement: () => void;
  peareDecrement: () => void;
  clearFruits: () => void;
  setFruits: (newApples: number, newPeach: number, newPeare: number) => void;
}

export const useFruitsStore = create<FruitsStore>((setStore) => {
  return {
    appleCount: 0,
    peachCount: 0,
    peareCount: 0,
    appleIncrement: () => {
      setStore((store) => {
        return { appleCount: store.appleCount + 1 };
      });
    },
    appleDecrement: () => {
      setStore((store) => {
        return { appleCount: store.appleCount - 1 };
      });
    },
    peachIncrement: () => {
      setStore((store) => {
        return { peachCount: store.peachCount + 1 };
      });
    },
    peachDecrement: () => {
      setStore((store) => {
        return { peachCount: store.peachCount - 1 };
      });
    },
    peareIncrement: () => {
      setStore((store) => {
        return { peareCount: store.peareCount + 1 };
      });
    },
    peareDecrement: () => {
      setStore((store) => {
        return { peareCount: store.peareCount - 1 };
      });
    },

    clearFruits: () => {
      setStore(() => {
        return {
          appleCount: 0,
          peachCount: 0,
          peareCount: 0,
        };
      });
    },

    setFruits: (newApples: number, newPeach: number, newPeare: number) => {
      setStore(() => {
        return {
          appleCount: newApples,
          peachCount: newPeach,
          peareCount: newPeare,
        };
      });
    },
  };
});
