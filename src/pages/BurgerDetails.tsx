import { useBurgersQuery } from "../features/burgers/components/hooks/useBurgersQuery";
import { useParams } from "react-router-dom";
import { useCartStore } from "../store/CartStore";
import "./BurgerDetails.css";
import { useFavoriteStore } from "../store/FavoritesStore";
import { useToastStore } from "../store/ToastStore";

export default function BurgersDetails() {
  const { id } = useParams<{ id: string }>();

  const {data: burgers = [],isPending,isError,error,} = useBurgersQuery();
  const favorites = useFavoriteStore((state)=>state.favorites)
  const addToFavorites = useFavoriteStore((state)=>state.addToFavorites)
  const deleteFavorites = useFavoriteStore((state)=>state.deleteFavorites)
  const addToCart = useCartStore((state) => state.addToCart);
  const showToast = useToastStore((state)=>state.showToast)
 


  if (isPending) {
  return <p>Caricamento...</p>;
}

if (isError) {
  return <p>{error.message}</p>;
}

if (burgers.length === 0) {
  return <p>Nessun burger trovato</p>;
}

  const burger = burgers.find((burger) => String(burger.id) === String(id));

  if (!burger) return <div>Burger not Found</div>;

  const addCart = () => {
     showToast(`${burger.name} added to cart`)
    addToCart({
      id: burger.id,
      name: burger.name,
      image: burger.image,
      price: burger.price,
      quantity: 1,
    });
  };

  const isFavorites = favorites.some((favorite)=>favorite.id===burger.id) 

  const toggleFavorite = ()=>{
    if (isFavorites) {
    deleteFavorites(burger.id);
    showToast(`${burger.name} removed from favorites`);
  } else {
    addToFavorites(burger);
    showToast(`${burger.name} added to favorites`);
  }
  }

  return (
    <main className="burger-detail-page">
      <section className="burger-detail">
        <div className="burger-detail__media">
          <img src={burger.image} alt={burger.name} />
        </div>

        <div className="burger-detail__content">
          <span className="burger-detail__eyebrow">Signature Burger</span>

          <h1>{burger.name}</h1>

          <p className="burger-detail__description">
            {burger.description}
          </p>

          <div className="burger-detail__meta">
            <div>
              <span>Calories</span>
              <strong>{burger.calorie}</strong>
            </div>

            <div>
              <span>Price</span>
              <strong>€{burger.price}</strong>
            </div>
          </div>

          <div className="buttons">
            <button onClick={addCart}>Add to Cart</button>
            <button
            className={`favorite-button ${isFavorites ? "favorite-button--active" : ""}`}
            onClick={toggleFavorite}
            >
            {isFavorites ? "Remove from favorites" : "Add to Favorites"}
          </button>
          </div>
        </div>
      </section>
    </main>
  );
}