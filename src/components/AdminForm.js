import React, { useState, useEffect } from "react";
import "./AdminForm.css";

const AdminForm = ({ fetchAdmins, editingAdmin, setEditingAdmin }) => {
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [department, setDepartment] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");

  useEffect(() => {
    if (editingAdmin) {
      setId(editingAdmin.id);
      setName(editingAdmin.name);
      setEmail(editingAdmin.email);
      setPassword(editingAdmin.password);
      setDepartment(editingAdmin.department);
      setRole(editingAdmin.role);
      setStatus(editingAdmin.status);
      setPhoneNumber(editingAdmin.phoneNumber);
    } else {
      resetForm();
    }
  }, [editingAdmin]);

  const resetForm = () => {
    setId("");
    setName("");
    setEmail("");
    setPassword("");
    setDepartment("");
    setRole("");
    setStatus("");
    setPhoneNumber("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const admin = {
      id,
      name,
      email,
      password,
      department,
      role,
      status,
      phoneNumber,
    };

    try {
      if (editingAdmin) {
        await fetch(`http://localhost:8080/admin/${id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(admin),
        });
      } else {
        await fetch("http://localhost:8080/admin", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(admin),
        });
      }
      fetchAdmins();
      setEditingAdmin(null);
      resetForm();
    } catch (error) {
      console.error("Error saving admin:", error);
    }
  };

  return (
    <div className="form-container">
      <h2>{editingAdmin ? "Edit Admin" : "Add Admin"}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="number"
          value={id}
          onChange={(e) => setId(e.target.value)}
          placeholder="Admin ID"
          required
          disabled={!!editingAdmin}
        />
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Admin Name"
          required
        />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          required
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          required
        />
        <input
          type="text"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          placeholder="Department"
          required
        />
        <input
          type="text"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          placeholder="Role"
          required
        />
        <input
          type="text"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          placeholder="Status (Active / Inactive)"
          required
        />
        <input
          type="text"
          value={phoneNumber}
          onChange={(e) => setPhoneNumber(e.target.value)}
          placeholder="Phone Number"
          required
        />
        <button type="submit">
          {editingAdmin ? "Update Admin" : "Add Admin"}
        </button>
      </form>
    </div>
  );
};

export default AdminForm;
