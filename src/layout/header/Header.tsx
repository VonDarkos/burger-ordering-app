import { useCartStore } from "../../store/CartStore";
import { useUIStore } from "../../store/UIStore";
import NavBar from "./NavBar"
import "./style/Header.css";
export default function Header() {

const toggleCart = useUIStore((state)=>state.toggleCart)

const cart = useCartStore((state)=>state.cart)
const totalItems = cart.reduce((total,item)=>total+item.quantity,0)


  return (
    <header>
        <section className="content-header">
           <div className="logo"><img src="/images/burger-store-logo.png" alt="Burger Store" /></div>
            <NavBar/>
            <button className="cart-button" type="button" onClick={toggleCart}><img src="/icon/shopping-bag.colorable.svg" alt="Cart" /><span className="cart-button__badge">{totalItems}</span></button>
        </section>
        
        
    </header>
  )
}
