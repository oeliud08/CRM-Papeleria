import { useState, useEffect } from "react";
import { getProducts, deleteProduct, createProduct } from "../services/api";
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
  //useStates for create products
  const [showForm, setShowForm] = useState(false);
  const [formName, setFormName] = useState("");
  const [formCategory, setFormCategory] = useState("Cuadernos");
  const [formPrice, setFormPrice] = useState("");
  const [formCost, setFormCost] = useState("");
  const [formStock, setFormStock] = useState("");

  useEffect(() => {
    getProducts()
      .then(setProducts)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const filtered = products.filter(
    (product) =>
      product.name.toLowerCase().includes(search.toLowerCase()) &&
      (category === "Todos" || product.category === category),
  );

  const handleDelete = async (product) => {
    if (
      !window.confirm(
        `¿Estás seguro de eliminar el producto "${product.name}"?`,
      )
    ) {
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

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      await createProduct({
        name: formName,
        category: formCategory,
        price: parseFloat(formPrice),
        cost: parseFloat(formCost),
        stock: parseInt(formStock, 10),
      });
      // Reset form fields
      const updated = await getProducts();
      setProducts(updated);
      setActionError("");
      setFormName("");
      setFormCategory("Cuadernos");
      setFormPrice("");
      setFormCost("");
      setFormStock("");
      setShowForm(false);
    } catch (err) {
      setActionError(`Error al agregar el producto: ${err.message}`);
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
          onClick={() => setShowForm(true)}
        >
          + Agregar producto
        </button>
      </div>
      {showForm && (
        <form className="add-product-form" onSubmit={handleAddProduct}>
          <input
            type="text"
            placeholder="Nombre del producto"
            value={formName}
            onChange={(e) => setFormName(e.target.value)}
            required
          />
          <select
            value={formCategory}
            onChange={(e) => setFormCategory(e.target.value)}
          >
            <option>Cuadernos</option>
            <option>Escritura</option>
            <option>Arte</option>
            <option>Mochilas</option>
            <option>Oficina</option>
          </select>
          <input
            type="number"
            placeholder="Precio"
            value={formPrice}
            onChange={(e) => setFormPrice(e.target.value)}
            min="0"
            step="0.01"
            required
          />
          <input
            type="number"
            placeholder="Costo"
            value={formCost}
            onChange={(e) => setFormCost(e.target.value)}
            min="0"
            step="0.01"
            required
          />
          <input
            type="number"
            placeholder="Stock"
            value={formStock}
            onChange={(e) => setFormStock(e.target.value)}
            min="0"
            step="1"
            required
          />
          <button type="submit" className="add-product-button">
            Guardar
          </button>
          <button
            type="button"
            className="cancel-button"
            onClick={() => setShowForm(false)}
          >
            Cancelar
          </button>
        </form>
      )}
      {actionError && <p className="error-message">{actionError}</p>}
      <SearchBar value={search} onChange={setSearch} />
      <CategoryFilter
        categories={[
          "Todos",
          "Cuadernos",
          "Escritura",
          "Arte",
          "Mochilas",
          "Oficina",
        ]}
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
