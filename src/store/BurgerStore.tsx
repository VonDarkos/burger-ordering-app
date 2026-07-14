import { create } from "zustand"
import type { Burger } from "../types/BurgerType"
import { extraBurgers } from "../data/extraBurgers"

type BurgerStore = {
    burgers:Burger[],
    loading:boolean,
    error:null|string,
    fetchBurgers : ()=>Promise<void>
    getBurgerById: (id:string)=>Burger | undefined
}

export const useBurgerStore = create<BurgerStore>((set,get)=>({
    burgers:[],
    loading:false,
    error:null,
    fetchBurgers: async()=>{
        try{
            set({loading:true, error:null})
            const res = await fetch("https://mcd-burger-api.github.io/data/products.json")
            if(!res.ok){
                throw new Error("Error loading burgers")
            }
            const data = await res.json()
            set({ burgers: [...data.products, ...extraBurgers] })
        }
        catch(err){
            set({error: "Ops something goes wrong"})
        }
        finally{
            set({loading:false})
        }
    },
    getBurgerById: (id) => {
  return get().burgers.find((burger) => String(burger.id) === id);
}
}))