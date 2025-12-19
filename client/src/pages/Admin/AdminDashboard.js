import React, { useState, useEffect } from "react";
import axios from "../../utils/axios";
import { FaPaw, FaClipboardList, FaCheckCircle, FaClock } from "react-icons/fa";
import "./AdminDashboard.css";

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalPets: 0,
    availablePets: 0,
    adoptedPets: 0,
    pendingApplications: 0,
    approvedApplications: 0,
    rejectedApplications: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      const [petsResponse, applicationsResponse] = await Promise.all([
        axios.get("/pets?limit=1000"),
        axios.get("/applications/all"),
      ]);

      const pets = petsResponse.data.pets;
      const applications = applicationsResponse.data.applications;

      setStats({
        totalPets: pets.length,
        availablePets: pets.filter((p) => p.status === "available").length,
        adoptedPets: pets.filter((p) => p.status === "adopted").length,
        pendingApplications: applications.filter((a) => a.status === "pending")
          .length,
        approvedApplications: applications.filter(
          (a) => a.status === "approved"
        ).length,
        rejectedApplications: applications.filter(
          (a) => a.status === "rejected"
        ).length,
      });

      setLoading(false);
    } catch (error) {
      console.error("Failed to fetch stats:", error);
      setLoading(false);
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
    <div className="admin-dashboard-page">
      <div className="container">
        <div className="page-header">
          <h1>Admin Dashboard</h1>
          <p>Manage pets and adoption applications</p>
        </div>

        <div className="stats-grid">
          <div className="stat-card card">
            <div className="stat-icon" style={{ backgroundColor: "#FF6B6B" }}>
              <FaPaw />
            </div>
            <div className="stat-content">
              <h3>{stats.totalPets}</h3>
              <p>Total Pets</p>
            </div>
          </div>

          <div className="stat-card card">
            <div className="stat-icon" style={{ backgroundColor: "#2ECC71" }}>
              <FaCheckCircle />
            </div>
            <div className="stat-content">
              <h3>{stats.availablePets}</h3>
              <p>Available Pets</p>
            </div>
          </div>

          <div className="stat-card card">
            <div className="stat-icon" style={{ backgroundColor: "#4ECDC4" }}>
              <FaCheckCircle />
            </div>
            <div className="stat-content">
              <h3>{stats.adoptedPets}</h3>
              <p>Adopted Pets</p>
            </div>
          </div>

          <div className="stat-card card">
            <div className="stat-icon" style={{ backgroundColor: "#F39C12" }}>
              <FaClock />
            </div>
            <div className="stat-content">
              <h3>{stats.pendingApplications}</h3>
              <p>Pending Applications</p>
            </div>
          </div>

          <div className="stat-card card">
            <div className="stat-icon" style={{ backgroundColor: "#2ECC71" }}>
              <FaClipboardList />
            </div>
            <div className="stat-content">
              <h3>{stats.approvedApplications}</h3>
              <p>Approved Applications</p>
            </div>
          </div>

          <div className="stat-card card">
            <div className="stat-icon" style={{ backgroundColor: "#E74C3C" }}>
              <FaClipboardList />
            </div>
            <div className="stat-content">
              <h3>{stats.rejectedApplications}</h3>
              <p>Rejected Applications</p>
            </div>
          </div>
        </div>

        <div className="quick-actions">
          <h2>Quick Actions</h2>
          <div className="actions-grid">
            <a href="/admin/pets" className="action-card card">
              <FaPaw className="action-icon" />
              <h3>Manage Pets</h3>
              <p>Add, edit, or remove pets from the system</p>
            </a>

            <a href="/admin/applications" className="action-card card">
              <FaClipboardList className="action-icon" />
              <h3>View Applications</h3>
              <p>Review and process adoption applications</p>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
