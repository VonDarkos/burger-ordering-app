import { useCartStore } from '../../../store/CartStore'
import CartItemCard from './CartItemCard'
import "./CartList.css";

export default function CartList() {
  const cart = useCartStore((state) => state.cart)

  if (cart.length === 0) {
    return (
      <div className="cart-list cart-list--empty">
        <h2>Empty cart</h2>
        <p>Your cart is currently empty.</p>
      </div>
    )
  }

  return (
    <div className="cart-list">
      {cart.map((item) =>
        <CartItemCard key={item.id} item={item} />
      )}
    </div>
  )
}