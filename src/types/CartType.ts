import type { Burger } from "./BurgerType";

export type CartItem = Pick<Burger, "id"|"name"|"image"|"price"> & {quantity:number}