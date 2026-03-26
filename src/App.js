import React, { useState, useEffect } from "react";

const API = "http://localhost:8080";

function App() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");

  const [customer, setCustomer] = useState("");
  const [productId, setProductId] = useState("");
  const [orderQty, setOrderQty] = useState("");

  const loadProducts = () => {
    fetch(API + "/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const addProduct = () => {
    fetch(API + "/products", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name, price, quantity })
    })
      .then(res => res.json())
      .then(() => {
        alert("Product added!");
        loadProducts();
      });
  };

  const placeOrder = () => {
    fetch(API + "/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        customerName: customer,
        items: [
          {
            product: { id: productId },
            quantity: orderQty
          }
        ]
      })
    })
      .then(res => res.json())
      .then(() => alert("Order placed!"));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>🍎 Fruits Shop</h1>

      <h2>Add Product</h2>
      <input placeholder="Name" onChange={e => setName(e.target.value)} />
      <input placeholder="Price" type="number" onChange={e => setPrice(e.target.value)} />
      <input placeholder="Quantity" type="number" onChange={e => setQuantity(e.target.value)} />
      <button onClick={addProduct}>Add</button>

      <h2>Products</h2>
      <ul>
        {products.map(p => (
          <li key={p.id}>
            ID:{p.id} | {p.name} | ₹{p.price} | Qty:{p.quantity}
          </li>
        ))}
      </ul>

      <h2>Place Order</h2>
      <input placeholder="Customer Name" onChange={e => setCustomer(e.target.value)} />
      <input placeholder="Product ID" onChange={e => setProductId(e.target.value)} />
      <input placeholder="Quantity" type="number" onChange={e => setOrderQty(e.target.value)} />
      <button onClick={placeOrder}>Order</button>
    </div>
  );
}

export default App;
