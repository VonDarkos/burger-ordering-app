import { Link } from "react-router-dom"
import type { Burger } from "../../../types/BurgerType"
import "./style/BurgerCardStyle.css";
import { useCartStore } from "../../../store/CartStore";
import { useFavoriteStore } from "../../../store/FavoritesStore";
import { useToastStore } from "../../../store/ToastStore";


 type BurgerCardProps = {
    burger:Burger
}


export default function BurgerCard({burger}:BurgerCardProps) {

  const favorites = useFavoriteStore((state)=>state.favorites)
  const addToFavorites = useFavoriteStore((state)=>state.addToFavorites)
  const deleteFavorites = useFavoriteStore((state)=>state.deleteFavorites)
  const addToCart = useCartStore((state)=>state.addToCart)
  const showToast = useToastStore((state)=>state.showToast)
  const cartItem = {
    id:burger.id,
    name:burger.name,
    image:burger.image,
    price:burger.price,
    quantity: 1

  }


  const addBurger = ()=>{
    addToCart(cartItem)
    showToast(`${burger.name} added to cart`)
  }

  

  const isFavorites = favorites.some((favorite)=>favorite.id===burger.id)

  

  const toggleFavorite = ()=>{
     if (isFavorites) {
    deleteFavorites(burger.id);
    showToast(`${burger.name} removed from favorites`);
  } else {
    addToFavorites(burger);
    showToast(`${burger.name} added to favorites`);
  }
    isFavorites ? deleteFavorites(burger.id) : addToFavorites(burger)
    
  }
  
  return (
    <div className="burger-card">
    
  <Link to={`/burgers/${burger.id}`} className="burger-card__image-link">
      <img
        className="burger-card__image"
        src={burger.image}
        alt={burger.name}
        onError={(e) => {
          e.currentTarget.src = "/images/burger-default-placeholder.jpg";
        }}
      />
</Link>
  <div className="burger-card__content">
    <h2>{burger.name}</h2>
    <p className="burger-card__price">€{burger.price}</p>
    <div className="burger-card__actions">
      <Link className="burger-card__link" to={`/burgers/${burger.id}`}>
        Learn More
      </Link>

      <button className="add-button" onClick={addBurger}>
        Add to my Cart
      </button>
      <button
      className={`favorite-button ${isFavorites ? "favorite-button--active" : ""}`}
      onClick={toggleFavorite}
      >
      {isFavorites ? "Remove from favorites" : "Add to Favorites"}
    </button>
    </div>
  </div>
</div>
    
  )
}
