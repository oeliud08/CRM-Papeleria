import { useState, useEffect } from "react";
import { getProducts } from "../services/api";
import SearchBar from "../components/inventory/SearchBar";
import CategoryFilter from "../components/inventory/CategoryFilter";
import ProductTable from "../components/inventory/ProductTable";
import "./Inventario.css";

const Inventario = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Todos");
  const [actionError, setActionError] = useState("");

  useEffect(() => {
    getProducts()
      .then(setProducts)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const filtered = products.filter(
    (product) =>
      product.name.toLowerCase().includes(search.toLowerCase()) &&
      (category === "Todos" || product.category === category)
  );
  
  const handleDelete = async (product) => {
    if (window.confirm(`¿Estás seguro de eliminar el producto "${product.name}"?`)) {
      return;
    }
    try {
      await deleteProduct(product.id);
      const updated = await getProducts();
      setProducts(updated);
      setActionError("");
    } catch (err) {
      setActionError(`Error al eliminar el producto: ${err.message}`);
    }
  };

  if (loading) {
    return (
      <div className="inventario-page">
        <p>Cargando...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="inventario-page">
        <p className="error-message">{error}</p>
      </div>
    );
  }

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
      {actionError && <p className="error-message">{actionError}</p>}
      <SearchBar value={search} onChange={setSearch} />
      <CategoryFilter
        categories={["Todos", "Cuadernos", "Escritura", "Arte", "Mochilas", "Oficina"]}
        selected={category}
        onSelect={setCategory}
      />
      <ProductTable
        products={filtered}
        onEdit={(p) => console.log("Editar:", p.name)}
        onDelete={handleDelete}
      />
    </div>
  );
};

export default Inventario;
