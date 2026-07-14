import type { ChangeEvent } from "react";
import { useSearchParams } from "react-router-dom";
import "./style/BurgerFilters.css"
export default function BurgerFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  const searchTerm = searchParams.get("search") ?? "";
  const sortOrder = searchParams.get("sort") ?? "default";

  const handleSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const newParams = new URLSearchParams(searchParams);

    if (value) {
      newParams.set("search", value);
    } else {
      newParams.delete("search");
    }

    setSearchParams(newParams);
  };

  const handleSortChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    const newParams = new URLSearchParams(searchParams);

    if (value === "default") {
      newParams.delete("sort");
    } else {
      newParams.set("sort", value);
    }

    setSearchParams(newParams);
  };

  const resetFilters = () => {
    setSearchParams({});
  };

  return (
    <div className="burger-filters">
      <input
        type="text"
        value={searchTerm}
        onChange={handleSearchChange}
        placeholder="Search a burger"
      />

      <select value={sortOrder} onChange={handleSortChange}>
        <option value="default">Default</option>
        <option value="name-asc">Name (A → Z)</option>
        <option value="name-desc">Name (Z → A)</option>
        <option value="price-asc">Price (Low → High)</option>
        <option value="price-desc">Price (High → Low)</option>
      </select>

      <button type="button" onClick={resetFilters}>
        Reset Filters
      </button>
    </div>
  );
}