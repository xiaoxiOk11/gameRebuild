import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
const { persist, createJSONStorage } = require('zustand/middleware')

interface SelectedCountry {
    code: string;
    name: string;
    dialCode: string;
    preg: string;
    id:number
  }
interface UserState {
    token: string
    userInfo:object
    selectedCountry:SelectedCountry
    setToken: (name: string) => void
    setUserInfo:(userInfo:any) => void
    setSelectedCountry:(selectedCountry:any) => void
}

const useUserStore = create<UserState>()(
    persist(
        (set:any) => ({
            token: "",
            userInfo:{},
            selectedCountry:{},
            setSelectedCountry:(selectedCountry:any) => set({ selectedCountry }),
            setToken: (token:string) => set({ token }),
            setUserInfo:(userInfo:any) => set({ userInfo }),
        }), {
        name: 'user-storage',
        storage: createJSONStorage(() => AsyncStorage),
    }
    )
)
export default useUserStore