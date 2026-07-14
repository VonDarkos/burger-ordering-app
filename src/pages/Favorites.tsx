import BurgerCard from "../features/burgers/components/BurgerCard"
import { useFavoriteStore } from "../store/FavoritesStore"
import "./Favorites.css"

export default function Favorites() {
  const favorites = useFavoriteStore((state)=>state.favorites)


  if (favorites.length === 0) return <p className="menu-burgers__state">No Burgers</p>;

  return (
    <div className="favorites">
      <section className="burger-grid">
        {favorites.map((burger)=>
            <BurgerCard key={burger.id} burger={burger}  />       
        )}
      </section>
    </div>
  )
}
