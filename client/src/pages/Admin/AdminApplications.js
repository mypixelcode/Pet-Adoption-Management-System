import React, { useState, useEffect } from "react";
import axios from "../../utils/axios";
import { toast } from "react-toastify";
import { FaCheck, FaTimes, FaEye } from "react-icons/fa";
import "./AdminApplications.css";

const AdminApplications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("");
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [adminNotes, setAdminNotes] = useState("");
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    fetchApplications();
  }, [filter]);

  const fetchApplications = async () => {
    try {
      const params = filter ? `?status=${filter}` : "";
      const response = await axios.get(`/applications/all${params}`);
      setApplications(response.data.applications);
      setLoading(false);
    } catch (error) {
      toast.error("Failed to fetch applications");
      setLoading(false);
    }
  };

  const handleViewDetails = (application) => {
    setSelectedApplication(application);
    setAdminNotes(application.adminNotes || "");
    setShowModal(true);
  };

  const handleUpdateStatus = async (status) => {
    if (!selectedApplication) return;

    const confirmMessage =
      status === "approved"
        ? "Are you sure you want to approve this application?"
        : "Are you sure you want to reject this application?";

    if (!window.confirm(confirmMessage)) return;

    setProcessing(true);
    try {
      await axios.patch(`/applications/${selectedApplication._id}/status`, {
        status,
        adminNotes,
      });

      toast.success(`Application ${status} successfully`);
      setShowModal(false);
      fetchApplications();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to update application"
      );
    }
    setProcessing(false);
  };

  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "long", day: "numeric" };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const getStatusBadge = (status) => {
    const statusMap = {
      pending: "badge-warning",
      approved: "badge-success",
      rejected: "badge-danger",
    };
    return statusMap[status] || "badge-info";
  };

  if (loading) {
    return (
      <div className="text-center" style={{ padding: "100px 0" }}>
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="admin-applications-page">
      <div className="container">
        <div className="page-header">
          <div>
            <h1>Adoption Applications</h1>
            <p>Review and manage adoption applications</p>
          </div>

          <div className="filter-buttons">
            <button
              onClick={() => setFilter("")}
              className={`btn ${filter === "" ? "btn-primary" : "btn-outline"}`}
            >
              All
            </button>
            <button
              onClick={() => setFilter("pending")}
              className={`btn ${
                filter === "pending" ? "btn-primary" : "btn-outline"
              }`}
            >
              Pending
            </button>
            <button
              onClick={() => setFilter("approved")}
              className={`btn ${
                filter === "approved" ? "btn-primary" : "btn-outline"
              }`}
            >
              Approved
            </button>
            <button
              onClick={() => setFilter("rejected")}
              className={`btn ${
                filter === "rejected" ? "btn-primary" : "btn-outline"
              }`}
            >
              Rejected
            </button>
          </div>
        </div>

        {applications.length === 0 ? (
          <div className="no-applications">
            <h3>No applications found</h3>
            <p>There are no applications with the selected filter.</p>
          </div>
        ) : (
          <div className="applications-table-container">
            <table className="applications-table">
              <thead>
                <tr>
                  <th>Pet</th>
                  <th>Applicant</th>
                  <th>Contact</th>
                  <th>Applied On</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {applications.map((application) => (
                  <tr key={application._id}>
                    <td>
                      <div className="pet-info-cell">
                        <img
                          src={
                            application.pet.image.startsWith("http")
                              ? application.pet.image
                              : `http://localhost:5000${application.pet.image}`
                          }
                          alt={application.pet.name}
                          className="table-pet-image"
                        />
                        <div>
                          <div className="pet-name">{application.pet.name}</div>
                          <div className="pet-details-small">
                            {application.pet.species} • {application.pet.breed}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td>{application.user.name}</td>
                    <td>
                      <div>{application.user.email}</div>
                      <div className="phone-small">
                        {application.user.phone}
                      </div>
                    </td>
                    <td>{formatDate(application.createdAt)}</td>
                    <td>
                      <span
                        className={`badge ${getStatusBadge(
                          application.status
                        )}`}
                      >
                        {application.status}
                      </span>
                    </td>
                    <td>
                      <button
                        onClick={() => handleViewDetails(application)}
                        className="btn-icon btn-view"
                        title="View Details"
                      >
                        <FaEye />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {showModal && selectedApplication && (
          <div className="modal-overlay" onClick={() => setShowModal(false)}>
            <div
              className="modal-content large"
              onClick={(e) => e.stopPropagation()}
            >
              <h2>Application Details</h2>

              <div className="application-details-grid">
                <div className="details-section">
                  <h3>Pet Information</h3>
                  <div className="detail-item">
                    <span className="label">Name:</span>
                    <span>{selectedApplication.pet.name}</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Species:</span>
                    <span>{selectedApplication.pet.species}</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Breed:</span>
                    <span>{selectedApplication.pet.breed}</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Status:</span>
                    <span
                      className={`badge ${
                        selectedApplication.pet.status === "available"
                          ? "badge-success"
                          : selectedApplication.pet.status === "pending"
                          ? "badge-warning"
                          : "badge-info"
                      }`}
                    >
                      {selectedApplication.pet.status}
                    </span>
                  </div>
                </div>

                <div className="details-section">
                  <h3>Applicant Information</h3>
                  <div className="detail-item">
                    <span className="label">Name:</span>
                    <span>{selectedApplication.user.name}</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Email:</span>
                    <span>{selectedApplication.user.email}</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Phone:</span>
                    <span>{selectedApplication.user.phone}</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Address:</span>
                    <span>{selectedApplication.user.address}</span>
                  </div>
                </div>
              </div>

              <div className="details-section full-width">
                <h3>Application Information</h3>
                <div className="detail-item">
                  <span className="label">Reason for Adoption:</span>
                  <p className="detail-text">{selectedApplication.reason}</p>
                </div>
                <div className="detail-item">
                  <span className="label">Experience with Pets:</span>
                  <p className="detail-text">
                    {selectedApplication.experience}
                  </p>
                </div>
                <div className="detail-item">
                  <span className="label">Living Space:</span>
                  <span>{selectedApplication.livingSpace}</span>
                </div>
                <div className="detail-item">
                  <span className="label">Has Other Pets:</span>
                  <span>{selectedApplication.hasOtherPets ? "Yes" : "No"}</span>
                </div>
                <div className="detail-item">
                  <span className="label">Application Status:</span>
                  <span
                    className={`badge ${getStatusBadge(
                      selectedApplication.status
                    )}`}
                  >
                    {selectedApplication.status}
                  </span>
                </div>
              </div>

              <div className="details-section full-width">
                <h3>Admin Notes</h3>
                <textarea
                  value={adminNotes}
                  onChange={(e) => setAdminNotes(e.target.value)}
                  className="form-control"
                  rows="4"
                  placeholder="Add notes about this application..."
                  disabled={selectedApplication.status !== "pending"}
                />
              </div>

              {selectedApplication.status === "pending" && (
                <div className="modal-actions">
                  <button
                    onClick={() => handleUpdateStatus("rejected")}
                    className="btn btn-danger"
                    disabled={processing}
                  >
                    <FaTimes /> Reject
                  </button>
                  <button
                    onClick={() => handleUpdateStatus("approved")}
                    className="btn btn-success"
                    disabled={processing}
                  >
                    <FaCheck /> Approve
                  </button>
                </div>
              )}

              <button
                onClick={() => setShowModal(false)}
                className="btn btn-outline btn-block mt-2"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminApplications;
