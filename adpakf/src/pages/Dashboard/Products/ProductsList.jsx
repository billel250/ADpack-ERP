import { useEffect, useState } from "react";
import api from "../../../api/axios";
import "./ProductsList.css";

function ProductsList({ onProductsUpdate }) {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [editProduct, setEditProduct] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const filteredProducts = products.filter((prod) => {
    const name = (prod.name || "").toLowerCase();
    const category = (prod.category || "").toLowerCase();
    const term = searchTerm.toLowerCase();
    return name.includes(term) || category.includes(term);
  });

  const fetchProducts = async () => {
    try {
      const res = await api.get("/products");
      setProducts(res.data);
    } catch (err) {
      console.error(err);
      setError("Erreur chargement produits");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Supprimer ce produit ?")) return;
    try {
      await api.delete(`/products/${id}`);
      await fetchProducts();
      if (onProductsUpdate) onProductsUpdate();
      window.dispatchEvent(new Event('stockUpdated'));
      setSuccess("Produit supprimé !");
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Erreur suppression");
      setSuccess("");
    }
  };

  const handleUpdate = async (product) => {
    try {
      await api.put(`/products/${product.id}`, product);
      setEditProduct(null);
      await fetchProducts();
      setSuccess("Produit mis à jour !");
      setError("");
      if (onProductsUpdate) onProductsUpdate();
      window.dispatchEvent(new Event('stockUpdated'));
    } catch (err) {
      setError(err.response?.data?.message || "Erreur mise à jour");
      setSuccess("");
    }
  };

  return (
    <div className="products-container">
      <div className="products-header">Liste des Produits</div>

      <div className="search-bar-products">
        <input
          type="text"
          placeholder="Rechercher par nom ou catégorie..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="products-search-input"
        />
      </div>

      {success && <div className="products-alert products-alert-success">{success}</div>}
      {error && <div className="products-alert products-alert-error">{error}</div>}

      <div className="products-table-wrapper">
        <table className="products-table">
          <thead>
            <tr>
              <th>Nom</th>
              <th>U.M</th>
              <th>Catégorie</th>
              <th>Quantité</th>
              <th>Prix Achat</th>
              <th>Prix Vente (Kg)</th>
              <th>Prix Vente (Pièce)</th>
              <th>Alerte Stock</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredProducts.map((prod) => (
              <tr key={prod.id}>
                <td>
                  {editProduct?.id === prod.id ? (
                    <input
                      type="text"
                      className="products-input"
                      value={editProduct.name}
                      onChange={(e) =>
                        setEditProduct({ ...editProduct, name: e.target.value })
                      }
                    />
                  ) : (
                    prod.name
                  )}
                </td>

                <td>
                  {editProduct?.id === prod.id ? (
                    <select
                      className="products-input"
                      value={editProduct.unit_of_measure || "Kg"}
                      onChange={(e) =>
                        setEditProduct({ ...editProduct, unit_of_measure: e.target.value })
                      }
                    >
                      <option value="Kg">Kg</option>
                      <option value="pieces">pièces</option>
                    </select>
                  ) : (
                    prod.unit_of_measure || "Kg"
                  )}
                </td>

                <td>
                  {editProduct?.id === prod.id ? (
                    <input
                      type="text"
                      className="products-input"
                      value={editProduct.category || ""}
                      onChange={(e) =>
                        setEditProduct({ ...editProduct, category: e.target.value })
                      }
                    />
                  ) : (
                    prod.category || "-"
                  )}
                </td>
                <td>
                  {editProduct?.id === prod.id ? (
                    <input
                      type="number"
                      className="products-input"
                      value={editProduct.quantity}
onChange={(e) => {
                        const newVal = Number(e.target.value);
                        setEditProduct({
                          ...editProduct,
                          quantity: newVal,
                          alert_quantity: Math.max(editProduct.alert_quantity, newVal),
                        });
                      }}
                    />
                  ) : (
                    prod.quantity
                  )}
                </td>

                <td>
                  {editProduct?.id === prod.id ? (
                    <input
                      type="number"
                      className="products-input"
                      value={editProduct.purchase_price}
                      onChange={(e) =>
                        setEditProduct({ ...editProduct, purchase_price: Number(e.target.value) })
                      }
                    />
                  ) : (
                    prod.purchase_price
                  )}
                </td>

                <td>
                  {editProduct?.id === prod.id ? (
                    <div className="dual-price-edit">
                       <label>Kg: </label>
                       <input
                        type="number"
                        className="products-input"
                        value={editProduct.sale_price_kg}
                        onChange={(e) =>
                          setEditProduct({ ...editProduct, sale_price_kg: Number(e.target.value) })
                        }
                      />
                    </div>
                  ) : (
                    <span>{prod.sale_price_kg} DA <small>(Kg)</small></span>
                  )}
                </td>

                <td>
                  {editProduct?.id === prod.id ? (
                    <div className="dual-price-edit">
                      <label>Pcs: </label>
                      <input
                        type="number"
                        className="products-input"
                        value={editProduct.sale_price_piece}
                        onChange={(e) =>
                          setEditProduct({ ...editProduct, sale_price_piece: Number(e.target.value) })
                        }
                      />
                    </div>
                  ) : (
                    <span>{prod.sale_price_piece} DA <small>(Pcs)</small></span>
                  )}
                </td>

                <td
                  className={
                    prod.quantity <= prod.alert_quantity * 0.1
                      ? "alert-danger"
                      : prod.quantity <= prod.alert_quantity * 0.5
                        ? "alert-warning"
                        : "alert-safe"
                  }
                >
                  {prod.quantity}
                </td>

                <td className="products-actions">
                  {editProduct?.id === prod.id ? (
                    <button
                      className="products-button products-button-edit"
                      onClick={() => handleUpdate(editProduct)}
                    >
                      Sauvegarder
                    </button>
                  ) : (
                    <>
                      <button
                        className="products-button products-button-edit"
                        onClick={() => setEditProduct(prod)}
                      >
                        Modifier
                      </button>
                      <button
                        className="products-button products-button-delete"
                        onClick={() => handleDelete(prod.id)}
                      >
                        Supprimer
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ProductsList;