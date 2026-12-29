
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function AddProduct() {
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    image: "",
    stock: "",
    status: true
  });

  const [error, setError] = useState("");

  // Common input styling
  const inputStyle = {
    width: "100%",
    padding: "12px",
    border: "1px solid #d1d5db",
    borderRadius: "6px",
    fontSize: "15px",
    boxSizing: "border-box"
  };

  useEffect(() => {
    const savedCategories = JSON.parse(
      localStorage.getItem("categories") || "[]"
    );

    setCategories(savedCategories);
  }, []);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (
      !form.name.trim() ||
      !form.description.trim() ||
      !form.price ||
      !form.category ||
      !form.image.trim() ||
      form.stock === ""
    ) {
      setError("Please fill all fields.");
      return;
    }

    if (Number(form.price) <= 0 || Number(form.stock) < 0) {
      setError("Enter a valid price and stock quantity.");
      return;
    }

    const products = JSON.parse(
      localStorage.getItem("products") || "[]"
    );

    const nextId = products.length > 0
      ? Math.max(...products.map((p) => Number(p.id))) + 1
      : 1;

    const newProduct = {
      id: nextId,
      name: form.name.trim(),
      description: form.description.trim(),
      price: Number(form.price),
      category: form.category,
      image: form.image.trim(),
      stock: Number(form.stock),
      status: form.status
    };

    products.push(newProduct);

    localStorage.setItem(
      "products",
      JSON.stringify(products)
    );

    alert("Product added successfully!");

    navigate("/admin/products");
  }

  return (
    <div
      className="admin-products"
      style={{
        padding: "30px",
        minHeight: "100vh",
        boxSizing: "border-box"
      }}
    >
      <h1 style={{
        textAlign: "center",
        fontSize: "36px",
        marginBottom: "30px"
      }}>
        Add Product
      </h1>

      <div style={{
        maxWidth: "550px",
        margin: "0 auto",
        background: "#ffffff",
        padding: "30px",
        borderRadius: "12px",
        boxShadow: "0 2px 12px rgba(0,0,0,0.08)"
      }}>

        {error && (
          <p style={{
            color: "red",
            marginBottom: "15px"
          }}>
            {error}
          </p>
        )}

        <form
          onSubmit={handleSubmit}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            width: "100%"
          }}
        >

          <input
            style={inputStyle}
            name="name"
            placeholder="Product Name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <textarea
            style={{
              ...inputStyle,
              minHeight: "110px",
              resize: "vertical"
            }}
            name="description"
            placeholder="Product Description"
            value={form.description}
            onChange={handleChange}
            required
          />

          <input
            style={inputStyle}
            type="number"
            name="price"
            placeholder="Product Price"
            value={form.price}
            onChange={handleChange}
            min="0.01"
            step="0.01"
            required
          />

          <select
            style={inputStyle}
            name="category"
            value={form.category}
            onChange={handleChange}
            required
          >
            <option value="">Select Category</option>

            {categories.map((category) => (
              <option key={category.id} value={category.name}>
                {category.name}
              </option>
            ))}
          </select>

          <input
            style={inputStyle}
            type="url"
            name="image"
            placeholder="Product Image URL"
            value={form.image}
            onChange={handleChange}
            required
          />

          <input
            style={inputStyle}
            type="number"
            name="stock"
            placeholder="Stock Quantity"
            value={form.stock}
            onChange={handleChange}
            min="0"
            step="1"
            required
          />

          <label style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            fontSize: "15px"
          }}>
            <input
              type="checkbox"
              name="status"
              checked={form.status}
              onChange={handleChange}
            />
            Active Product
          </label>

          <button
            type="submit"
            style={{
              padding: "13px",
              background: "#2563eb",
              color: "white",
              border: "none",
              borderRadius: "6px",
              fontSize: "16px",
              cursor: "pointer"
            }}
          >
            Save Product
          </button>

          <button
            type="button"
            onClick={() => navigate("/admin/products")}
            style={{
              padding: "13px",
              background: "#6b7280",
              color: "white",
              border: "none",
              borderRadius: "6px",
              fontSize: "16px",
              cursor: "pointer"
            }}
          >
            Cancel
          </button>

        </form>
      </div>
    </div>
  );
}

export default AddProduct;
