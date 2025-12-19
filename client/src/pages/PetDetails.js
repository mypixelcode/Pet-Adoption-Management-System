import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import axios from "../utils/axios";
import { toast } from "react-toastify";
import { FaArrowLeft, FaHeart, FaCheckCircle } from "react-icons/fa";
import "./PetDetails.css";

const PetDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [pet, setPet] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showApplicationForm, setShowApplicationForm] = useState(false);
  const [applicationData, setApplicationData] = useState({
    reason: "",
    experience: "",
    livingSpace: "House",
    hasOtherPets: false,
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchPetDetails();
  }, [id]);

  const fetchPetDetails = async () => {
    try {
      const response = await axios.get(`/pets/${id}`);
      setPet(response.data.pet);
      setLoading(false);
    } catch (error) {
      toast.error("Failed to fetch pet details");
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const value =
      e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setApplicationData({
      ...applicationData,
      [e.target.name]: value,
    });
  };

  const handleApplicationSubmit = async (e) => {
    e.preventDefault();

    if (!isAuthenticated()) {
      toast.error("Please login to apply for adoption");
      navigate("/login");
      return;
    }

    if (!applicationData.reason || !applicationData.experience) {
      toast.error("Please fill in all required fields");
      return;
    }

    setSubmitting(true);
    try {
      const response = await axios.post("/applications", {
        petId: id,
        ...applicationData,
      });

      toast.success(response.data.message);
      setShowApplicationForm(false);
      fetchPetDetails(); // Refresh pet details
      navigate("/my-applications");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to submit application"
      );
    }
    setSubmitting(false);
  };

  if (loading) {
    return (
      <div className="text-center" style={{ padding: "100px 0" }}>
        <div className="spinner"></div>
      </div>
    );
  }

  if (!pet) {
    return (
      <div className="container text-center" style={{ padding: "100px 0" }}>
        <h2>Pet not found</h2>
      </div>
    );
  }

  const imageUrl = pet.image.startsWith("http")
    ? pet.image
    : `http://localhost:5000${pet.image}`;

  const getStatusBadge = (status) => {
    const statusMap = {
      available: { class: "badge-success", text: "Available for Adoption" },
      pending: { class: "badge-warning", text: "Adoption Pending" },
      adopted: { class: "badge-info", text: "Already Adopted" },
    };
    return statusMap[status] || statusMap.available;
  };

  const statusInfo = getStatusBadge(pet.status);

  return (
    <div className="pet-details-page">
      <div className="container">
        <button onClick={() => navigate(-1)} className="back-btn">
          <FaArrowLeft /> Back
        </button>

        <div className="pet-details-container">
          <div className="pet-details-image">
            <img src={imageUrl} alt={pet.name} />
            <span className={`pet-status-badge badge ${statusInfo.class}`}>
              {statusInfo.text}
            </span>
          </div>

          <div className="pet-details-info">
            <h1 className="pet-details-name">{pet.name}</h1>

            <div className="pet-quick-info">
              <div className="quick-info-item">
                <span className="info-label">Species</span>
                <span className="info-value">{pet.species}</span>
              </div>
              <div className="quick-info-item">
                <span className="info-label">Breed</span>
                <span className="info-value">{pet.breed}</span>
              </div>
              <div className="quick-info-item">
                <span className="info-label">Age</span>
                <span className="info-value">
                  {pet.age} {pet.age === 1 ? "year" : "years"}
                </span>
              </div>
              <div className="quick-info-item">
                <span className="info-label">Gender</span>
                <span className="info-value">{pet.gender}</span>
              </div>
            </div>

            <div className="pet-details-section">
              <h3>About {pet.name}</h3>
              <p>{pet.description}</p>
            </div>

            <div className="pet-characteristics">
              <div className="characteristic-item">
                <span className="char-label">Size:</span>
                <span className="char-value">{pet.size}</span>
              </div>
              <div className="characteristic-item">
                <span className="char-label">Color:</span>
                <span className="char-value">{pet.color}</span>
              </div>
              <div className="characteristic-item">
                <span className="char-label">Health:</span>
                <span className="char-value">{pet.healthStatus}</span>
              </div>
              <div className="characteristic-item">
                <span className="char-label">Vaccinated:</span>
                <span className="char-value">
                  {pet.vaccinated ? (
                    <FaCheckCircle className="check-icon" />
                  ) : (
                    "No"
                  )}
                </span>
              </div>
            </div>

            {pet.status === "available" &&
              isAuthenticated() &&
              user?.role !== "admin" && (
                <button
                  onClick={() => setShowApplicationForm(!showApplicationForm)}
                  className="btn btn-primary btn-large"
                >
                  <FaHeart /> Apply for Adoption
                </button>
              )}

            {pet.status === "available" && !isAuthenticated() && (
              <button
                onClick={() => navigate("/login")}
                className="btn btn-primary btn-large"
              >
                Login to Apply
              </button>
            )}
          </div>
        </div>

        {showApplicationForm && (
          <div className="application-form-container">
            <h2>Adoption Application Form</h2>
            <form
              onSubmit={handleApplicationSubmit}
              className="application-form"
            >
              <div className="form-group">
                <label className="form-label">
                  Why do you want to adopt {pet.name}? *
                </label>
                <textarea
                  name="reason"
                  value={applicationData.reason}
                  onChange={handleInputChange}
                  className="form-control"
                  rows="4"
                  placeholder="Tell us why you'd be a great match..."
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">
                  Your experience with pets *
                </label>
                <textarea
                  name="experience"
                  value={applicationData.experience}
                  onChange={handleInputChange}
                  className="form-control"
                  rows="4"
                  placeholder="Describe your experience with caring for pets..."
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Living Space *</label>
                <select
                  name="livingSpace"
                  value={applicationData.livingSpace}
                  onChange={handleInputChange}
                  className="form-control"
                  required
                >
                  <option value="Apartment">Apartment</option>
                  <option value="House">House</option>
                  <option value="Farm">Farm</option>
                </select>
              </div>

              <div className="form-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    name="hasOtherPets"
                    checked={applicationData.hasOtherPets}
                    onChange={handleInputChange}
                  />
                  I have other pets at home
                </label>
              </div>

              <div className="form-actions">
                <button
                  type="button"
                  onClick={() => setShowApplicationForm(false)}
                  className="btn btn-outline"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={submitting}
                >
                  {submitting ? "Submitting..." : "Submit Application"}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default PetDetails;
