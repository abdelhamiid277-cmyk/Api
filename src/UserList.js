import React, { useState, useEffect } from "react";
import axios from "axios";

const UserList = () => {
  const [listOfUser, setListOfUser] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 4;
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        setListOfUser(res.data);
        setLoading(false);
      })
      .catch((err) => {
        setError("Erreur: " + err.message);
        setLoading(false);
      });
  }, []);

  const filteredUsers = listOfUser.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);
  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.body.classList.toggle("dark-mode");
  };

  if (loading) return <p style={{ textAlign: "center" }}>Loading...</p>;
  if (error) return <p style={{ textAlign: "center", color: "red" }}>{error}</p>;

  return (
    <div>
      <h1>Liste des utilisateurs</h1>

      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <button
          className={`toggle-btn ${darkMode ? "dark" : ""}`}
          onClick={toggleDarkMode}
        >
          {darkMode ? (
            <>
              {/* Sun Icon */}
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                <path d="M8 4.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7zM8 0a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-1 0v-1A.5.5 0 0 1 8 0zm0 14a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-1 0v-1A.5.5 0 0 1 8 14zm8-6.5a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1 0-1h1a.5.5 0 0 1 .5.5zm-14 0a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1 0-1h1a.5.5 0 0 1 .5.5zm10.657-5.657a.5.5 0 0 1 .707 0l.707.707a.5.5 0 1 1-.707.707l-.707-.707a.5.5 0 0 1 0-.707zm-9.9 9.9a.5.5 0 0 1 .707 0l.707.707a.5.5 0 1 1-.707.707l-.707-.707a.5.5 0 0 1 0-.707zm0-9.9a.5.5 0 0 1 0 .707L1.05 3.05a.5.5 0 1 1-.707-.707l.707-.707a.5.5 0 0 1 .707 0zm9.9 9.9a.5.5 0 0 1 0 .707l-.707.707a.5.5 0 1 1-.707-.707l.707-.707a.5.5 0 0 1 .707 0z"/>
              </svg>
              Light Mode
            </>
          ) : (
            <>
              {/* Moon Icon */}
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                <path d="M6 0a6 6 0 1 0 9.743 5.743A7 7 0 0 1 6 0z"/>
              </svg>
              Dark Mode
            </>
          )}
        </button>

        <input
          type="text"
          placeholder="Search by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="user-grid">
        {currentUsers.map((user) => (
          <div key={user.id} className="user-card">
            <img
              src={`https://randomuser.me/api/portraits/${user.id % 2 === 0 ? "men" : "women"}/${user.id}.jpg`}
              alt={user.name}
              className="user-avatar"
            />
            <h3>{user.name}</h3>
            <p><b>Username:</b> {user.username}</p>

            {/* Email */}
            <p style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "5px" }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                <path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V4zm2-1a1 1 0 0 0-1 1v.217l7 4.2 7-4.2V4a1 1 0 0 0-1-1H2zm13 2.383l-6.293 3.772a.5.5 0 0 1-.414 0L1 5.383V12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V5.383z"/>
              </svg>
              {user.email}
            </p>

            {/* Phone */}
            <p style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "5px" }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                <path d="M3.654 1.328a.678.678 0 0 1 .746-.131l2.522 1.012a.678.678 0 0 1 .392.55l.253 2.152a.678.678 0 0 1-.182.514l-1.012 1.235a11.72 11.72 0 0 0 5.516 5.516l1.235-1.012a.678.678 0 0 1 .514-.182l2.152.253a.678.678 0 0 1 .55.392l1.012 2.522a.678.678 0 0 1-.131.746l-2.1 2.1a1.745 1.745 0 0 1-1.747.465c-2.06-.615-4.05-1.787-5.97-3.707C3.04 9.045 1.868 7.054 1.253 4.994a1.745 1.745 0 0 1 .465-1.747l2.1-2.1z"/>
              </svg>
              {user.phone}
            </p>

            {/* Website */}
            <p style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "5px" }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                <path d="M7.5 1a.5.5 0 0 0-1 0v3H3a.5.5 0 0 0 0 1h3v3a.5.5 0 0 0 1 0V5h3a.5.5 0 0 0 0-1H7.5V1z"/>
              </svg>
              {user.website}
            </p>

            {/* City */}
            <p style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "5px" }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                <path d="M8 0a5 5 0 0 1 5 5v5.5a.5.5 0 0 1-.5.5H10v3H6v-3H3.5a.5.5 0 0 1-.5-.5V5a5 5 0 0 1 5-5z"/>
              </svg>
              {user.address?.city}
            </p>

            {/* Company */}
            <p style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "5px" }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                <path d="M1 2.5A1.5 1.5 0 0 1 2.5 1h11A1.5 1.5 0 0 1 15 2.5v11a.5.5 0 0 1-.5.5H10v-4H6v4H2.5a.5.5 0 0 1-.5-.5v-11zM6 6h4v1H6V6z"/>
              </svg>
              {user.company?.name}
            </p>
          </div>
        ))}
      </div>

      <div className="pagination">
        {Array.from({ length: totalPages }, (_, i) => i + 1).map(
          (number) => (
            <button
              key={number}
              onClick={() => setCurrentPage(number)}
              className={currentPage === number ? "active" : ""}
            >
              {number}
            </button>
          )
        )}
      </div>
    </div>
  );
};

export default UserList;