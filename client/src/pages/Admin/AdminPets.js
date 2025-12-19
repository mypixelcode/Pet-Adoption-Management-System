import React, { useState, useEffect } from "react";
import axios from "../../utils/axios";
import { toast } from "react-toastify";
import { FaPlus, FaEdit, FaTrash } from "react-icons/fa";
import "./AdminPets.css";

const AdminPets = () => {
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [currentPet, setCurrentPet] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    species: "Dog",
    breed: "",
    age: "",
    gender: "Male",
    size: "Medium",
    color: "",
    description: "",
    healthStatus: "Healthy",
    vaccinated: false,
    image: "",
    status: "available",
  });

  useEffect(() => {
    fetchPets();
  }, []);

  const fetchPets = async () => {
    try {
      const response = await axios.get("/pets?limit=1000");
      setPets(response.data.pets);
      setLoading(false);
    } catch (error) {
      toast.error("Failed to fetch pets");
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const value =
      e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setFormData({
      ...formData,
      [e.target.name]: value,
    });
  };

  const handleAddPet = () => {
    setEditMode(false);
    setCurrentPet(null);
    setFormData({
      name: "",
      species: "Dog",
      breed: "",
      age: "",
      gender: "Male",
      size: "Medium",
      color: "",
      description: "",
      healthStatus: "Healthy",
      vaccinated: false,
      image: "",
      status: "available",
    });
    setShowModal(true);
  };

  const handleEditPet = (pet) => {
    setEditMode(true);
    setCurrentPet(pet);
    setFormData({
      name: pet.name,
      species: pet.species,
      breed: pet.breed,
      age: pet.age,
      gender: pet.gender,
      size: pet.size,
      color: pet.color,
      description: pet.description,
      healthStatus: pet.healthStatus,
      vaccinated: pet.vaccinated,
      image: pet.image,
      status: pet.status,
    });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editMode) {
        await axios.put(`/pets/${currentPet._id}`, formData);
        toast.success("Pet updated successfully");
      } else {
        await axios.post("/pets", formData);
        toast.success("Pet added successfully");
      }
      setShowModal(false);
      fetchPets();
    } catch (error) {
      toast.error(error.response?.data?.message || "Operation failed");
    }
  };

  const handleDeletePet = async (petId) => {
    if (window.confirm("Are you sure you want to delete this pet?")) {
      try {
        await axios.delete(`/pets/${petId}`);
        toast.success("Pet deleted successfully");
        fetchPets();
      } catch (error) {
        toast.error("Failed to delete pet");
      }
    }
  };

  if (loading) {
    return (
      <div className="text-center" style={{ padding: "100px 0" }}>
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="admin-pets-page">
      <div className="container">
        <div className="page-header">
          <div>
            <h1>Manage Pets</h1>
            <p>Add, edit, or remove pets from the system</p>
          </div>
          <button onClick={handleAddPet} className="btn btn-primary">
            <FaPlus /> Add New Pet
          </button>
        </div>

        <div className="pets-table-container">
          <table className="pets-table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>Species</th>
                <th>Breed</th>
                <th>Age</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {pets.map((pet) => (
                <tr key={pet._id}>
                  <td>
                    <img
                      src={
                        pet.image.startsWith("http")
                          ? pet.image
                          : `http://localhost:5000${pet.image}`
                      }
                      alt={pet.name}
                      className="table-pet-image"
                    />
                  </td>
                  <td>{pet.name}</td>
                  <td>{pet.species}</td>
                  <td>{pet.breed}</td>
                  <td>{pet.age} years</td>
                  <td>
                    <span
                      className={`badge badge-${
                        pet.status === "available"
                          ? "success"
                          : pet.status === "pending"
                          ? "warning"
                          : "info"
                      }`}
                    >
                      {pet.status}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button
                        onClick={() => handleEditPet(pet)}
                        className="btn-icon btn-edit"
                      >
                        <FaEdit />
                      </button>
                      <button
                        onClick={() => handleDeletePet(pet._id)}
                        className="btn-icon btn-delete"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {showModal && (
          <div className="modal-overlay" onClick={() => setShowModal(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <h2>{editMode ? "Edit Pet" : "Add New Pet"}</h2>
              <form onSubmit={handleSubmit} className="pet-form">
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="form-control"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Species *</label>
                    <select
                      name="species"
                      value={formData.species}
                      onChange={handleInputChange}
                      className="form-control"
                      required
                    >
                      <option value="Dog">Dog</option>
                      <option value="Cat">Cat</option>
                      <option value="Bird">Bird</option>
                      <option value="Rabbit">Rabbit</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Breed *</label>
                    <input
                      type="text"
                      name="breed"
                      value={formData.breed}
                      onChange={handleInputChange}
                      className="form-control"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Age *</label>
                    <input
                      type="number"
                      name="age"
                      value={formData.age}
                      onChange={handleInputChange}
                      className="form-control"
                      min="0"
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Gender *</label>
                    <select
                      name="gender"
                      value={formData.gender}
                      onChange={handleInputChange}
                      className="form-control"
                      required
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Size *</label>
                    <select
                      name="size"
                      value={formData.size}
                      onChange={handleInputChange}
                      className="form-control"
                      required
                    >
                      <option value="Small">Small</option>
                      <option value="Medium">Medium</option>
                      <option value="Large">Large</option>
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Color *</label>
                    <input
                      type="text"
                      name="color"
                      value={formData.color}
                      onChange={handleInputChange}
                      className="form-control"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Health Status *</label>
                    <input
                      type="text"
                      name="healthStatus"
                      value={formData.healthStatus}
                      onChange={handleInputChange}
                      className="form-control"
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Image URL</label>
                  <input
                    type="text"
                    name="image"
                    value={formData.image}
                    onChange={handleInputChange}
                    className="form-control"
                    placeholder="https://example.com/image.jpg"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Description *</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    className="form-control"
                    rows="4"
                    required
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Status *</label>
                    <select
                      name="status"
                      value={formData.status}
                      onChange={handleInputChange}
                      className="form-control"
                      required
                    >
                      <option value="available">Available</option>
                      <option value="pending">Pending</option>
                      <option value="adopted">Adopted</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        name="vaccinated"
                        checked={formData.vaccinated}
                        onChange={handleInputChange}
                      />
                      Vaccinated
                    </label>
                  </div>
                </div>

                <div className="form-actions">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="btn btn-outline"
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    {editMode ? "Update Pet" : "Add Pet"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPets;
