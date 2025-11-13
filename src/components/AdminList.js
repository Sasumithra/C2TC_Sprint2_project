import React from "react";
import "./AdminList.css";

const AdminList = ({ admins, fetchAdmins, setEditingAdmin }) => {
  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:8080/admin/${id}`, { method: "DELETE" });
      fetchAdmins();
    } catch (error) {
      console.error("Error deleting admin:", error);
    }
  };

  return (
    <div className="admin-list-container">
      <h2>Admin Records</h2>
      {admins.length === 0 ? (
        <p className="no-data">No admins available.</p>
      ) : (
        <div className="admin-grid">
          {admins.map((admin) => (
            <div key={admin.id} className="admin-card">
              <div className="admin-details">
                <h3>{admin.name}</h3>
                <p>
                  <strong>Email:</strong> {admin.email}
                </p>
                <p>
                  <strong>Department:</strong> {admin.department}
                </p>
                <p>
                  <strong>Role:</strong> {admin.role}
                </p>
                <p>
                  <strong>Status:</strong> {admin.status}
                </p>
                <p>
                  <strong>Phone:</strong> {admin.phoneNumber}
                </p>
              </div>
              <div className="card-buttons">
                <button
                  className="edit-btn"
                  onClick={() => setEditingAdmin(admin)}
                >
                  Edit
                </button>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(admin.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminList;
