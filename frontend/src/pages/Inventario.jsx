import { useState, useEffect } from "react";
import {
  getProducts,
  deleteProduct,
  createProduct,
  updateProduct,
} from "../services/api";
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
  //useState for update product
  const [editingProduct, setEditingProduct] = useState(null);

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

  const resetForm = () => {
    setFormName("");
    setFormCategory("Cuadernos");
    setFormPrice("");
    setFormCost("");
    setFormStock("");
    setEditingProduct(null);
  };

  const handleEdit = (product) => {
    setFormName(product.name);
    setFormCategory(product.category);
    setFormPrice(String(product.price));
    setFormCost(String(product.cost));
    setFormStock(String(product.stock));
    setEditingProduct(product);
    setShowForm(true);
  };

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

  const handleSaveProduct = async (e) => {
    e.preventDefault();
    const data = {
      name: formName,
      category: formCategory,
      price: parseFloat(formPrice),
      cost: parseFloat(formCost),
      stock: parseInt(formStock, 10),
    };
    try {
      if (editingProduct) {
        await updateProduct(editingProduct.id, data);
      } else {
        await createProduct(data);
      }
      const updated = await getProducts();
      setProducts(updated);
      setActionError("");
      resetForm();
      setShowForm(false);
    } catch (err) {
      setActionError(`Error al guardar el producto: ${err.message}`);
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
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
        >
          + Agregar producto
        </button>
      </div>
      {showForm && (
        <form className="add-product-form" onSubmit={handleSaveProduct}>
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
            {editingProduct ? "Guardar cambios" : "Guardar"}
          </button>
          <button
            type="button"
            className="cancel-button"
            onClick={() => {
              resetForm();
              setShowForm(false);
            }}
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
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
};

export default Inventario;
