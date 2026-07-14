import { useEffect } from "react"
import { useBurgerStore } from "../store/BurgerStore"
import BurgerCard from "../features/burgers/components/BurgerCard"
import "./MenuBurgers.css"
import { useFilteredBurgers } from "../features/burgers/components/hooks/useFilteredBurgers"
import BurgerFilters from "../features/burgers/components/BurgerFilters"
import BurgerSkeleton from "../features/burgers/components/BurgerSkeleton"
export default function MenuBurgers() {

  const burgers = useBurgerStore((state)=>state.burgers)
  const loading = useBurgerStore((state)=>state.loading)
  const error = useBurgerStore((state)=>state.error)
  const filteredBurgers = useFilteredBurgers()
  const fetchBurgers = useBurgerStore((state)=>state.fetchBurgers)

  useEffect(()=>{
    fetchBurgers()
  },[fetchBurgers])

  if (loading) {
  return (
    <main className="menu-burgers">
      <h1 className="menu-burgers__title">Burger Menu</h1>

      <section className="burger-grid">
        {Array.from({ length: 8 }).map((_, index) => (
          <BurgerSkeleton key={index} />
        ))}
      </section>
    </main>
  );
}
if (error) return <p className="menu-burgers__state menu-burgers__state--error">{error}</p>;
if (burgers.length === 0) return <p className="menu-burgers__state">No Burgers</p>;
    
  
 return (
  <main className="menu-burgers">
    <h1 className="menu-burgers__title">Burger Menu</h1>

    <p className="menu-burgers__subtitle">
      Choose your favorite burger and add it to your cart.
    </p>

    <BurgerFilters />

    {filteredBurgers.length === 0 ? (
      <p className="menu-burgers__state">
        No burgers match your search.
      </p>
    ) : (
      <section className="burger-grid">
        {filteredBurgers.map((burger) => (
          <BurgerCard key={burger.id} burger={burger} />
        ))}
      </section>
    )}

    <h3 className="searching-api">
      Turns out free burger APIs are on a diet... so I grilled the rest myself. 🍔👨‍🍳
    </h3>
  </main>
);
}
