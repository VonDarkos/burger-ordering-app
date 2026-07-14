
import { useCartStore } from "../../../store/CartStore"
import type { CartItem } from "../../../types/CartType"
import "./CartItemCard.css"
type CartItemCardProps = {
    item:CartItem,
}

export default function CartItemCard({item}:CartItemCardProps) {
    const increaseQuantity = useCartStore((state)=>state.increaseQuantity)
    const decreaseQuantity = useCartStore((state)=>state.decreaseQuantity)
    const removeFromCart = useCartStore((state)=>state.removeFromCart)
  return (
    <div className="cart-item-card">
        <img src={item.image} alt={item.name} />
        <h3>{item.name}</h3>
        <p>{item.price}€</p>
        <p>Quantity: {item.quantity}</p>
        <button onClick={()=>increaseQuantity(item.id)}>+</button>
        <button onClick={()=>decreaseQuantity(item.id)}>-</button>
        <button onClick={()=>removeFromCart(item.id)}>Remove</button>
        <p>Total: {item.price * item.quantity}€</p>
    </div>
  )
}
