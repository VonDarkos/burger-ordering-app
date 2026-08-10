import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import type { Burger } from "../../../../types/BurgerType";

export function useFilteredBurgers(burgers:Burger[]) {

  const [searchParams] = useSearchParams();

  const searchTerm =
    searchParams.get("search")?.toLowerCase().trim() ?? "";

  const sortOrder = searchParams.get("sort") ?? "default";

  const filteredBurgers = useMemo(() => {
    const filtered = burgers.filter((burger) =>
      burger.name.toLowerCase().includes(searchTerm)
    );

    const sorted = [...filtered];

    switch (sortOrder) {
      case "name-asc":
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;

      case "name-desc":
        sorted.sort((a, b) => b.name.localeCompare(a.name));
        break;

      case "price-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;

      case "price-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;

      default:
        break;
    }

    return sorted;
  }, [burgers, searchTerm, sortOrder]);

  return filteredBurgers;
}