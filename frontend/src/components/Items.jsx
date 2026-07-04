import { useState } from "react";
import "./Items.css";

function Items({ setResult }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [items, setItems] = useState([]);

  const addItem = () => {
    if (!name || !price) return;

    setItems([...items, { name, price: Number(price) }]);

    setName("");
    setPrice("");
  };

  const calculate = async () => {
    const response = await fetch(
      "http://localhost:5000/api/items/calculateItems",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(items),
      }
    );

    const data = await response.json();
    setResult(data);
  };

  return (
    <div className="container">
      <div className="form-box">
        <h2>Items Calculator</h2>

        <label>Item Name</label>
        <input
          type="text"
          placeholder="Enter Item Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label>Price</label>
        <input
          type="number"
          placeholder="Enter Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <button onClick={addItem}>Add Item</button>

        {items.length > 0 && (
          <>
            <h3>Added Items</h3>

            <table>
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Price</th>
                </tr>
              </thead>

              <tbody>
                {items.map((item, index) => (
                  <tr key={index}>
                    <td>{item.name}</td>
                    <td>{item.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <button className="calculate-btn" onClick={calculate}>
              Calculate
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default Items;