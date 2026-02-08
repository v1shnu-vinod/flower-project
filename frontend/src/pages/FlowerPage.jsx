import { useEffect, useState } from "react";
import {
  getAllFlowers,
  addFlower,
  deleteFlower,
  updateFlower,
} from "../api/flowerApi";
import "./FlowerPage.css";

function FlowerPage() {
  const [flowers, setFlowers] = useState([]);
  const [formData, setFormData] = useState({
    flowerName: "",
    flowerSize: "",
    flowerColour: "",
    flowerPrice: "",
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    loadFlowers();
  }, []);

  const loadFlowers = () => {
    getAllFlowers()
      .then((response) => setFlowers(response.data))
      .catch((error) => console.error("Error fetching flowers", error));
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSaveFlower = () => {
    if (!formData.flowerName) return;

    if (editingId) {
      updateFlower(editingId, formData)
        .then(() => {
          loadFlowers();
          resetForm();
        })
        .catch(console.error);
    } else {
      addFlower(formData)
        .then(() => {
          loadFlowers();
          resetForm();
        })
        .catch(console.error);
    }
  };

  const resetForm = () => {
    setFormData({
      flowerName: "",
      flowerSize: "",
      flowerColour: "",
      flowerPrice: "",
    });
    setEditingId(null);
  };

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this flower?")) return;

    deleteFlower(id)
      .then(() => loadFlowers())
      .catch((error) => console.error("Error deleting flower", error));
  };

  const handleEdit = (flower) => {
    setEditingId(flower.id);
    setFormData({
      flowerName: flower.flowerName,
      flowerSize: flower.flowerSize,
      flowerColour: flower.flowerColour,
      flowerPrice: flower.flowerPrice,
    });
  };

  return (
    <div className="page-container">
      <h1>Flower Management</h1>

      <div className="card">
        <h2>{editingId ? "Edit Flower" : "Add Flower"}</h2>

        <div className="form-row">
          <input
            name="flowerName"
            placeholder="Flower Name"
            value={formData.flowerName}
            onChange={handleChange}
          />
          <input
            name="flowerSize"
            placeholder="Size"
            value={formData.flowerSize}
            onChange={handleChange}
          />
          <input
            name="flowerColour"
            placeholder="Colour"
            value={formData.flowerColour}
            onChange={handleChange}
          />
          <input
            name="flowerPrice"
            placeholder="Price"
            type="number"
            value={formData.flowerPrice}
            onChange={handleChange}
          />
          <button className="btn-primary" onClick={handleSaveFlower}>
            {editingId ? "Update" : "Add"}
          </button>
        </div>
      </div>

      <div className="card">
        <h2>Flowers</h2>

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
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
                <td>{flower.flowerName}</td>
                <td>{flower.flowerSize}</td>
                <td>{flower.flowerColour}</td>
                <td>{flower.flowerPrice}</td>
                <td>{flower.rowInsertDate}</td>
                <td>
                  <button
                    className="btn-edit"
                    onClick={() => handleEdit(flower)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn-delete"
                    onClick={() => handleDelete(flower.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default FlowerPage;
