import { Link } from "react-router-dom"
import "./style/NavBar.css";

export default function NavBar() {
  return (
    
    <nav>
      <Link className="link-menu" to="/">Menu Burger</Link>
      <Link className="link-menu" to="/favorites">Favorites</Link>
    </nav>
  )
}
