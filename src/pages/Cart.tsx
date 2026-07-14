import { useCartStore } from "../store/CartStore"

export default function Cart() {
  const cart = useCartStore((state)=>state.cart)
  const getTotalItems = useCartStore((state)=>state.getTotalItems)
  const increaseQuantity = useCartStore((state)=>state.increaseQuantity)
  const decreaseQuantity = useCartStore((state)=>state.decreaseQuantity)
  const clearCart = useCartStore((state)=>state.clearCart)
  const removeFromCart = useCartStore((state)=>state.removeFromCart)
  const getTotal = useCartStore((state)=>state.getTotal)
  const cartTotalItems = getTotalItems()
  const totalCart = getTotal()
  if(cart.length===0)return<p>Nessun prodotto aggiunto</p>

  return (
    <section>
      {cart.map((burger)=>
      <div key={burger.id}>
        <img src={burger.image}  alt={burger.name} />
        <h2>{burger.name}</h2>
        <p>Quantity: {burger.quantity}</p>
        <p>Price: {burger.price}€</p>
        <p>Total Price Burger: {burger.quantity * burger.price}€</p>
        <button onClick={()=>removeFromCart(burger.id)}>Remove from Cart</button>
        <button onClick={()=>increaseQuantity(burger.id)}>+</button>
        <button onClick={()=>decreaseQuantity(burger.id)}>-</button>
       
      </div>
      )}
      <p>Total Price:{totalCart}€</p>
       <p>Total Burgers: {cartTotalItems}</p>
       <button onClick={clearCart}>Clear Cart</button>
    </section>
  )
}
