import { useState,useEffect } from "react";
import "./Users.css";
import axios from "axios";

function getStatusClass(status) {
  const map = {
    Active: "badge--active",
    Inactive: "badge--inactive",
    Banned: "badge--banned",
  };
  return map[status] || "";
}

export default function Users() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");


  useEffect(() => {
  loadUsers();
}, []);

const loadUsers = async () => {
  try {
    const res = await axios.get("http://localhost:4000/users");
    setUsers(res.data.users);
  } catch (error) {
    console.error(error);
  }
};
 

const filtered = users.filter(
  (u) =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
);
const toggleStatus = async (id) => {
  try {
    await axios.patch(`http://localhost:4000/users/${id}/status`);
    loadUsers();
  } catch (error) {
    console.error(error);
  }
};

const deleteUser = async (id) => {
  if (!window.confirm("Delete this user?")) return;

  try {
    await axios.delete(`http://localhost:4000/users/${id}`);
    loadUsers();
  } catch (error) {
    console.error(error);
  }
};

  return (
    <div className="page">
    <div className="page-title-box-user">
      <h1 className="page-title">Users</h1>
      </div>
      <div className="card">
      <div className="users-toolbar">
        <input
          className="inputs users-search"
          placeholder="Search by name or email…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <div className="users-table-wrapper">
        <table className="table">
          <thead>
  <tr>
    <th className="th users-no">#</th>
    <th className="th users-name-col">User</th>
    <th className="th users-email-col">Email</th>
    <th className="th users-date-col">Registered</th>
    <th className="th users-status-col">Status</th>
    <th className="th users-actions-col">Actions</th>
  </tr>
</thead>

<tbody>
  {filtered.map((u, i) => (
    <tr key={u.id}>
      <td className="td users-no">{i + 1}</td>

      <td className="td">
        <div className="users-name-cell">
          <div className="users-avatar">
            {u.name
              .split(" ")
              .map((n) => n[0])
              .join("")
              .slice(0, 2)}
          </div>

          <span className="users-name">{u.name}</span>
        </div>
      </td>

      <td className="td users-email">{u.email}</td>

      <td className="td users-date">
  {new Date(u.created_at).toLocaleString("en-IN")}
</td>

      <td className="td users-status">
 <span
  className={`badge ${
    u.status ? "badge--active" : "badge--banned"
  }`}
>
  {u.status ? "Active" : "Blocked"}
</span>
      </td>


      <td className="td users-actions">
<button
  className={`btn ${
    u.status ? "btn--warning" : "btn--success"
  }`}
  onClick={() => toggleStatus(u.id)}
>
  {u.status ? "🚫 Block" : "✅ Unblock"}
</button>

  <button
    className="btn btn--danger"
    onClick={() => deleteUser(u.id)}
  >
    🗑️ Delete
  </button>
</td>
    </tr>
  ))}
</tbody>
        </table>
        </div>
      </div>
    </div>
  );
}