import React from "react";
import { Link } from "react-router-dom";
import "./PetCard.css";

const PetCard = ({ pet }) => {
  const getStatusBadge = (status) => {
    const statusMap = {
      available: "badge-success",
      pending: "badge-warning",
      adopted: "badge-info",
    };
    return statusMap[status] || "badge-info";
  };

  const imageUrl = pet.image.startsWith("http")
    ? pet.image
    : `http://localhost:5000${pet.image}`;

  return (
    <div className="pet-card card">
      <div className="pet-card-image">
        <img src={imageUrl} alt={pet.name} />
        <span className={`pet-status badge ${getStatusBadge(pet.status)}`}>
          {pet.status}
        </span>
      </div>

      <div className="pet-card-content">
        <h3 className="pet-name">{pet.name}</h3>

        <div className="pet-info">
          <span className="pet-species">{pet.species}</span>
          <span className="pet-divider">•</span>
          <span className="pet-breed">{pet.breed}</span>
        </div>

        <div className="pet-details">
          <div className="pet-detail-item">
            <span className="detail-label">Age:</span>
            <span className="detail-value">
              {pet.age} {pet.age === 1 ? "year" : "years"}
            </span>
          </div>
          <div className="pet-detail-item">
            <span className="detail-label">Gender:</span>
            <span className="detail-value">{pet.gender}</span>
          </div>
          <div className="pet-detail-item">
            <span className="detail-label">Size:</span>
            <span className="detail-value">{pet.size}</span>
          </div>
        </div>

        <p className="pet-description">
          {pet.description.length > 100
            ? `${pet.description.substring(0, 100)}...`
            : pet.description}
        </p>

        <Link to={`/pets/${pet._id}`} className="btn btn-primary btn-block">
          View Details
        </Link>
      </div>
    </div>
  );
};

export default PetCard;
