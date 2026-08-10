import { useBurgersQuery } from "../features/burgers/components/hooks/useBurgersQuery"
import BurgerCard from "../features/burgers/components/BurgerCard"
import "./MenuBurgers.css"
import BurgerFilters from "../features/burgers/components/BurgerFilters"
import BurgerSkeleton from "../features/burgers/components/BurgerSkeleton"
import { useFilteredBurgers } from "../features/burgers/components/hooks/useFilteredBurgers"

export default function MenuBurgers() {

  const {data: burgers = [],isPending,isError,error} = useBurgersQuery();
  const filteredBurgers = useFilteredBurgers(burgers)
  if (isPending) {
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
if (isError) {return <p className="menu-burgers__state menu-burgers__state--error">{error.message}</p>};
if (burgers.length === 0) {return <p className="menu-burgers__state">No Burgers</p>};
    
  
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
