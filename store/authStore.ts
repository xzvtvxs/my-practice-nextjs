import { User } from "@/types/austhTypes";
import { create } from "zustand";

interface AuthStore {
  user: User | null;
  setUser: (newUser: User) => void;
  clearUser: () => void;
}

export const useUserStore = create<AuthStore>((setStore) => {
  return {
    user: null,
    setUser: (newUser) => {
      setStore(() => {
        return {
          user: newUser,
        };
      });
    },
    clearUser: () => {
      setStore(() => {
        return {
          user: null,
        };
      });
    },
  };
});
