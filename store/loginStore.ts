import { User } from "@/types/austhTypes";
import { create } from "zustand";

interface LoginStore {
  user: User | null;
  setUser: (newUser: User) => void;
  clearUser: () => void;
}

export const useUserLoginStore = create<LoginStore>((setStore) => {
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
