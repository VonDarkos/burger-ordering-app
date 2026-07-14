import { Route,Routes } from "react-router-dom";
import MenuBurgers from "../pages/MenuBurgers";
import BurgersDetails from "../pages/BurgersDetails";
import Cart from "../pages/Cart";
import Favorites from "../pages/Favorites";
import Error404Page from "../pages/Error404Page";
import Layout from "../layout/Layout";
export default function Router() {
  return (


        <Routes>
            <Route element={<Layout/>}>
                <Route path="/" element={<MenuBurgers/>}/>
                <Route path="/burgers/:id" element={<BurgersDetails/>}/>
                <Route path="/cart" element={<Cart/>}/>
                <Route path="/favorites" element={<Favorites/>} />
                <Route path="/*" element={<Error404Page/>}/>
            </Route>
        </Routes>
    
    
  )
}
