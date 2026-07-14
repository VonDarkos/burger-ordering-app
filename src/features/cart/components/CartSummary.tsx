
import { useCartStore } from '../../../store/CartStore'
import "./CartSummary.css"
export default function CartSummary() {
    const cart = useCartStore((state)=>state.cart)
    const clearCart = useCartStore((state)=>state.clearCart)

    const totalBurgers = cart.reduce((tot,item)=>tot + item.quantity , 0)
    const totalPrice = cart.reduce((tot, item)=>tot + item.price * item.quantity , 0)
    
 return (
  <div className="cart-summary">
    <h3>Total Burgers: {totalBurgers}</h3>
    <h3>Total Price: {totalPrice}€</h3>
    <button onClick={clearCart}>Clear Cart</button>
  </div>
)
}
