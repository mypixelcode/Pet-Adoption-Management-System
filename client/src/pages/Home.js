import React, { useState, useEffect } from "react";
import { FaSearch, FaFilter } from "react-icons/fa";
import PetCard from "../components/PetCard";
import axios from "../utils/axios";
import { toast } from "react-toastify";
import "./Home.css";

const Home = () => {
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState({
    species: "",
    minAge: "",
    maxAge: "",
    status: "available",
  });
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalPets, setTotalPets] = useState(0);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    fetchPets();
  }, [page, search, filters]);

  const fetchPets = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams({
        page,
        limit: 10,
        ...(search && { search }),
        ...(filters.species && { species: filters.species }),
        ...(filters.minAge && { minAge: filters.minAge }),
        ...(filters.maxAge && { maxAge: filters.maxAge }),
        ...(filters.status && { status: filters.status }),
      });

      const response = await axios.get(`/pets?${params}`);
      setPets(response.data.pets);
      setTotalPages(response.data.totalPages);
      setTotalPets(response.data.total);
      setLoading(false);
    } catch (error) {
      toast.error("Failed to fetch pets");
      setLoading(false);
    }
  };

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    setPage(1);
  };

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value,
    });
    setPage(1);
  };

  const clearFilters = () => {
    setFilters({
      species: "",
      minAge: "",
      maxAge: "",
      status: "available",
    });
    setSearch("");
    setPage(1);
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">Find Your Perfect Companion</h1>
            <p className="hero-subtitle">
              Give a loving home to a pet in need. Browse our available pets and
              start your adoption journey today.
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="search-section">
        <div className="container">
          <div className="search-bar">
            <div className="search-input-wrapper">
              <FaSearch className="search-icon" />
              <input
                type="text"
                placeholder="Search by name or breed..."
                value={search}
                onChange={handleSearchChange}
                className="search-input"
              />
            </div>
            <button
              className="filter-toggle-btn btn btn-outline"
              onClick={() => setShowFilters(!showFilters)}
            >
              <FaFilter /> Filters
            </button>
          </div>

          {showFilters && (
            <div className="filters-panel">
              <div className="filters-grid">
                <div className="filter-group">
                  <label>Species</label>
                  <select
                    name="species"
                    value={filters.species}
                    onChange={handleFilterChange}
                    className="form-control"
                  >
                    <option value="">All Species</option>
                    <option value="Dog">Dog</option>
                    <option value="Cat">Cat</option>
                    <option value="Bird">Bird</option>
                    <option value="Rabbit">Rabbit</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="filter-group">
                  <label>Min Age</label>
                  <input
                    type="number"
                    name="minAge"
                    value={filters.minAge}
                    onChange={handleFilterChange}
                    placeholder="0"
                    min="0"
                    className="form-control"
                  />
                </div>

                <div className="filter-group">
                  <label>Max Age</label>
                  <input
                    type="number"
                    name="maxAge"
                    value={filters.maxAge}
                    onChange={handleFilterChange}
                    placeholder="20"
                    min="0"
                    className="form-control"
                  />
                </div>

                <div className="filter-group">
                  <label>Status</label>
                  <select
                    name="status"
                    value={filters.status}
                    onChange={handleFilterChange}
                    className="form-control"
                  >
                    <option value="">All Status</option>
                    <option value="available">Available</option>
                    <option value="pending">Pending</option>
                    <option value="adopted">Adopted</option>
                  </select>
                </div>
              </div>

              <button onClick={clearFilters} className="btn btn-secondary">
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Pets Grid Section */}
      <section className="pets-section">
        <div className="container">
          {loading ? (
            <div className="text-center">
              <div className="spinner"></div>
            </div>
          ) : pets.length === 0 ? (
            <div className="no-pets">
              <h3>No pets found</h3>
              <p>Try adjusting your search or filters</p>
            </div>
          ) : (
            <>
              <div className="pets-grid">
                {pets.map((pet) => (
                  <PetCard key={pet._id} pet={pet} />
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="pagination">
                  <button
                    onClick={() => setPage(page - 1)}
                    disabled={page === 1}
                    className="btn btn-outline pagination-btn"
                  >
                    Previous
                  </button>

                  <div className="page-numbers">
                    {[...Array(totalPages)].map((_, index) => {
                      const pageNum = index + 1;
                      // Show first page, last page, current page, and pages around current
                      if (
                        pageNum === 1 ||
                        pageNum === totalPages ||
                        (pageNum >= page - 1 && pageNum <= page + 1)
                      ) {
                        return (
                          <button
                            key={pageNum}
                            onClick={() => setPage(pageNum)}
                            className={`page-number-btn ${
                              page === pageNum ? "active" : ""
                            }`}
                          >
                            {pageNum}
                          </button>
                        );
                      } else if (pageNum === page - 2 || pageNum === page + 2) {
                        return (
                          <span key={pageNum} className="page-ellipsis">
                            ...
                          </span>
                        );
                      }
                      return null;
                    })}
                  </div>

                  <button
                    onClick={() => setPage(page + 1)}
                    disabled={page === totalPages}
                    className="btn btn-outline pagination-btn"
                  >
                    Next
                  </button>
                </div>
              )}

              {/* Results Info */}
              <div className="results-info">
                Showing {(page - 1) * 10 + 1}-{Math.min(page * 10, totalPets)}{" "}
                of {totalPets} pets
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
