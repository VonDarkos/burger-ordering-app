import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { Burger } from "../types/BurgerType"



type FavoritesStore ={
    favorites:Burger[],
    addToFavorites:(burger:Burger)=>void,
    deleteFavorites:(id:string)=>void,
    isFavorite : (id:string)=>boolean
}

export const useFavoriteStore= create<FavoritesStore>()(persist((set,get)=>({
    favorites:[],
    addToFavorites: (burger)=>{
      
        set((state)=>{
            const exist = state.favorites.some((item)=>item.id===burger.id)
            if(exist) return state
            return{favorites:[...state.favorites,burger]}
        })
    },
    deleteFavorites:(id)=>{
        set((state)=>({favorites:state.favorites.filter((item)=>item.id!==id)}))
    },
    isFavorite:(id)=>{
        return get().favorites.some((item)=>item.id===id)
    }
}),{name:"favorites-storage", partialize:(state)=>({favorites:state.favorites})}))