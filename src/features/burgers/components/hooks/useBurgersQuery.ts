import { useQuery } from "@tanstack/react-query";
import type { Burger } from "../../../../types/BurgerType";
import { extraBurgers } from "../../../../data/extraBurgers";

const fetchBurgers = async (): Promise<Burger[]> => {
  const res = await fetch(
    "https://mcd-burger-api.github.io/data/products.json"
  );

  if (!res.ok) {
    throw new Error("Error loading burgers");
  }

  const data = await res.json();

  return [...data.products, ...extraBurgers];
};

export function useBurgersQuery() {
  return useQuery({
    queryKey: ["burgers"],
    queryFn: fetchBurgers,
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
}