import Cookies from 'js-cookie';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';


const cookiesStorage = {
  getItem: (name) => {
    const value = Cookies.get(name);
    return value ? value : null
  },
  setItem: (name, value) => {
    Cookies.set(name, value, {
      expires: 7,
      path: '/',
      sameSite: 'lax',
    })
  },
  removeItem: (name) => {
    Cookies.remove(name);
  }
}


const useAuthStore = create(
  persist(
    (set, get) => ({
      // Initial state
      user: null,
      token: null,
      isAuthenticated: false,
      userType: null,

      setAuth: (detail) => {
        set({
          user: detail?.user?.name,
          token: detail.token,
          isAuthenticated: detail?.authenticated,
          userType: detail?.user?.role,
        });
        console.log("✅ Auth state after update:", get());
      },
      getToken: () => get().token,
      logout: () => set({
        user: null,
        token: null,
        isAuthenticated: false,
        userType: null
      })

    }),
    { name: 'callify-auth-storage', storage: createJSONStorage(() => cookiesStorage) }
  )
)


export default useAuthStore;