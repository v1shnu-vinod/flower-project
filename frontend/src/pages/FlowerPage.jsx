import { useState } from "react";

function FlowerPage() {
  const [flowers, setFlowers] = useState([
    {
      id: 1,
      name: "Rose",
      size: "Medium",
      colour: "Red",
      price: 50,
      createdDate: "2026-02-08",
    },
    {
      id: 2,
      name: "Lily",
      size: "Large",
      colour: "White",
      price: 80,
      createdDate: "2026-02-08",
    },
  ]);

  const [formData, setFormData] = useState({
    name: "",
    size: "",
    colour: "",
    price: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleAddFlower = () => {
    if (!formData.name) return;

    const newFlower = {
      id: flowers.length + 1,
      name: formData.name,
      size: formData.size,
      colour: formData.colour,
      price: formData.price,
      createdDate: new Date().toISOString().split("T")[0],
    };

    setFlowers([...flowers, newFlower]);

    setFormData({
      name: "",
      size: "",
      colour: "",
      price: "",
    });
  };

  return (
    <div>
      <h2>Add Flower</h2>

      <div style={{ marginBottom: "20px" }}>
        <input
          name="name"
          placeholder="Flower Name"
          value={formData.name}
          onChange={handleChange}
        />{" "}
        <input
          name="size"
          placeholder="Size"
          value={formData.size}
          onChange={handleChange}
        />{" "}
        <input
          name="colour"
          placeholder="Colour"
          value={formData.colour}
          onChange={handleChange}
        />{" "}
        <input
          name="price"
          placeholder="Price"
          type="number"
          value={formData.price}
          onChange={handleChange}
        />{" "}
        <button onClick={handleAddFlower}>Add</button>
      </div>

      <table border="1" cellPadding="10" cellSpacing="0" width="100%">
        <thead>
          <tr>
            <th>ID</th>
            <th>Flower Name</th>
            <th>Size</th>
            <th>Colour</th>
            <th>Price</th>
            <th>Inserted Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {flowers.map((flower) => (
            <tr key={flower.id}>
              <td>{flower.id}</td>
              <td>{flower.name}</td>
              <td>{flower.size}</td>
              <td>{flower.colour}</td>
              <td>{flower.price}</td>
              <td>{flower.createdDate}</td>
              <td>
                <button>Edit</button>{" "}
                <button>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default FlowerPage;
