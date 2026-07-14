import { Outlet } from "react-router-dom";
import Header from "./header/Header";
import CartDrawer from "../features/cart/components/CartDrawer";
import Toast from "../features/toast/components/Toast";

export default function Layout() {
  return (
   <>
   <Header/>
   <CartDrawer/>
   <Toast/>
   <main>
    <Outlet></Outlet>
   </main>
   </>
  )
}
