import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem } from "../types/CartType";


type CartStore = {
    cart:CartItem[],
    addToCart: (item:CartItem)=>void,
    removeFromCart : (id:string)=>void,
    clearCart : ()=>void,
    increaseQuantity:(id:string)=>void,
    decreaseQuantity:(id:string)=>void,
    getTotal:()=>number,
    getTotalItems:()=>number,
}

export const useCartStore = create<CartStore>()(persist((set,get)=>({
    cart:[],
    addToCart: (item)=>{
        set((state)=>{
            const exist = state.cart.some((burger)=>burger.id===item.id)
            return{
                cart: exist ? 
                state.cart.map((burger)=>burger.id===item.id ? {...burger, quantity:burger.quantity+1} : burger)
                :
                [...state.cart,{...item,quantity:1}]
            }
        })
    },
    removeFromCart:(id)=>{
        set((state)=>({cart:state.cart.filter((burger)=>burger.id!==id)}))
    },

    clearCart:()=>{
        set({cart:[]})
    },

    increaseQuantity:(id)=>{
        set((state)=>({
            cart:state.cart.map((burger)=>burger.id===id ? {...burger, quantity:burger.quantity+1}:burger)
        }))
    },

    decreaseQuantity:(id)=>{
        set((state)=>({
            cart:state.cart.map((burger)=>burger.id===id ? {...burger,quantity:burger.quantity-1}:burger).filter((item)=>item.quantity>0)
        }))
    },

    getTotal:()=>{
        return get().cart.reduce((total,burger)=>total+burger.quantity*burger.price,0)
    },

    getTotalItems:()=>{
        return get().cart.reduce((total,burger)=>total+burger.quantity,0)
    },
}),
{name:"cart-storage" , partialize:(state)=>({cart:state.cart})}))