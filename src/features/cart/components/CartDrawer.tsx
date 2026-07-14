import { useUIStore } from "../../../store/UIStore";
import CartList from "./CartList";
import CartSummary from "./CartSummary";
import "./CartDrawer.css";

export default function CartDrawer() {
  const isCartOpen = useUIStore((state) => state.isCartOpen);
  const closeCart = useUIStore((state) => state.closeCart);

  return (
    <>
      <div
        className={`cart-overlay ${isCartOpen ? "show" : "hide"}`}
        onClick={closeCart}
      />

      <section className={`cart-drawer ${isCartOpen ? "open" : "closed"}`}>
        <div className="cart-drawer__header">
          <h2>Your Cart</h2>
          <button onClick={closeCart}>Close</button>
        </div>

        <CartList />
        <CartSummary />
      </section>
    </>
  );
}