import { useState } from "react";
import { products } from "../services/products";
import SearchBar from "../components/inventory/SearchBar";
import CategoryFilter from "../components/inventory/CategoryFilter";
import ProductTable from "../components/inventory/ProductTable";
import "./Inventario.css";

const Inventario = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Todos");

  const filtered = products.filter(
    (product) =>
      product.name.toLowerCase().includes(search.toLowerCase()) &&
      (category === "Todos" || product.category === category)
  );

  return (
    <div className="inventario-page">
      <div className="inventario-header">
        <div>
          <h1>Inventario</h1>
          <p>Controla precios, costos y existencias</p>
        </div>
        <button
          className="add-product-button"
          onClick={() => console.log("Agregar producto")}
        >
          + Agregar producto
        </button>
      </div>
      <SearchBar value={search} onChange={setSearch} />
      <CategoryFilter
        categories={["Todos", "Cuadernos", "Escritura", "Arte", "Mochilas", "Oficina"]}
        selected={category}
        onSelect={setCategory}
      />
      <ProductTable
        products={filtered}
        onEdit={(p) => console.log("Editar:", p.name)}
      />
    </div>
  );
};

export default Inventario;
