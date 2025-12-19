import React, { useState, useEffect } from "react";
import axios from "../utils/axios";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import "./MyApplications.css";

const MyApplications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMyApplications();
  }, []);

  const fetchMyApplications = async () => {
    try {
      const response = await axios.get("/applications/my-applications");
      setApplications(response.data.applications);
      setLoading(false);
    } catch (error) {
      toast.error("Failed to fetch applications");
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const statusMap = {
      pending: "badge-warning",
      approved: "badge-success",
      rejected: "badge-danger",
    };
    return statusMap[status] || "badge-info";
  };

  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "long", day: "numeric" };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  if (loading) {
    return (
      <div className="text-center" style={{ padding: "100px 0" }}>
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="my-applications-page">
      <div className="container">
        <div className="page-header">
          <h1>My Adoption Applications</h1>
          <p>Track the status of your adoption applications</p>
        </div>

        {applications.length === 0 ? (
          <div className="no-applications">
            <h3>No Applications Yet</h3>
            <p>You haven't applied for any pets yet.</p>
            <Link to="/" className="btn btn-primary">
              Browse Pets
            </Link>
          </div>
        ) : (
          <div className="applications-grid">
            {applications.map((application) => (
              <div key={application._id} className="application-card card">
                <div className="application-pet-image">
                  <img
                    src={
                      application.pet.image.startsWith("http")
                        ? application.pet.image
                        : `http://localhost:5000${application.pet.image}`
                    }
                    alt={application.pet.name}
                  />
                </div>
                <div className="application-content">
                  <div className="application-header">
                    <h3>{application.pet.name}</h3>
                    <span
                      className={`badge ${getStatusBadge(application.status)}`}
                    >
                      {application.status}
                    </span>
                  </div>

                  <div className="application-pet-info">
                    <span>{application.pet.species}</span>
                    <span>•</span>
                    <span>{application.pet.breed}</span>
                  </div>

                  <div className="application-details">
                    <div className="detail-row">
                      <span className="detail-label">Applied on:</span>
                      <span className="detail-value">
                        {formatDate(application.createdAt)}
                      </span>
                    </div>

                    <div className="detail-row">
                      <span className="detail-label">Reason:</span>
                      <p className="detail-text">{application.reason}</p>
                    </div>

                    <div className="detail-row">
                      <span className="detail-label">Experience:</span>
                      <p className="detail-text">{application.experience}</p>
                    </div>

                    <div className="detail-row">
                      <span className="detail-label">Living Space:</span>
                      <span className="detail-value">
                        {application.livingSpace}
                      </span>
                    </div>

                    <div className="detail-row">
                      <span className="detail-label">Has Other Pets:</span>
                      <span className="detail-value">
                        {application.hasOtherPets ? "Yes" : "No"}
                      </span>
                    </div>

                    {application.adminNotes && (
                      <div className="admin-notes">
                        <span className="detail-label">Admin Notes:</span>
                        <p className="detail-text">{application.adminNotes}</p>
                      </div>
                    )}
                  </div>

                  <Link
                    to={`/pets/${application.pet._id}`}
                    className="btn btn-outline btn-block"
                  >
                    View Pet
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyApplications;
