import  { useEffect, useState } from "react";
import axios from "axios";

const Crud = () => {
  const BASE_URL = "http://localhost:3000"; // change if your backend port is different

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [editId, setEditId] = useState(null);

  // ✅ get all users
  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${BASE_URL}/get`);

      // ✅ if backend returns array
      if (Array.isArray(res.data)) {
        setUsers(res.data);
      }
      // ✅ if backend returns object like { data: [] }
      else if (Array.isArray(res.data.data)) {
        setUsers(res.data.data);
      }
      // ✅ if backend returns object like { users: [] }
      else if (Array.isArray(res.data.users)) {
        setUsers(res.data.users);
      } else {
        setUsers([]);
      }
    } catch (error) {
      console.log(error);
      alert("Error fetching users");
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // ✅ input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ create user
  const handleCreate = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(`${BASE_URL}/insert`, formData);
      alert(res.data.message || "User Created");
      setFormData({ name: "", email: "", password: "" });
      fetchUsers();
    } catch (error) {
      console.log(error);
      alert("Insert failed");
    }
  };

  // ✅ set edit data
  const handleEdit = (user) => {
    setEditId(user._id);
    setFormData({
      name: user.name,
      email: user.email,
      password: "", // don't show old password
    });
  };

  // ✅ update user
  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.put(`${BASE_URL}/update/${editId}`, {
        name: formData.name,
        email: formData.email,
      });

      alert(res.data.message || "Updated Successfully");
      setEditId(null);
      setFormData({ name: "", email: "", password: "" });
      fetchUsers();
    } catch (error) {
      console.log(error);
      alert("Update failed");
    }
  };

  // ✅ delete user
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete?")) return;

    try {
      const res = await axios.delete(`${BASE_URL}/delete/${id}`);
      alert(res.data.message || "Deleted Successfully");
      fetchUsers();
    } catch (error) {
      console.log(error);
      alert("Delete failed");
    }
  };

  // ✅ cancel edit
  const cancelEdit = () => {
    setEditId(null);
    setFormData({ name: "", email: "", password: "" });
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">React + Bootstrap CRUD</h2>

      {/* Form */}
      <div className="card p-3 shadow-sm mb-4">
        <h5 className="mb-3">{editId ? "Update User" : "Create User"}</h5>

        <form onSubmit={editId ? handleUpdate : handleCreate}>
          <div className="row g-3">
            <div className="col-md-4">
              <input
                type="text"
                className="form-control"
                placeholder="Enter Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-4">
              <input
                type="email"
                className="form-control"
                placeholder="Enter Email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            {!editId && (
              <div className="col-md-4">
                <input
                  type="password"
                  className="form-control"
                  placeholder="Enter Password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </div>
            )}
          </div>

          <div className="mt-3">
            <button className="btn btn-primary me-2" type="submit">
              {editId ? "Update" : "Create"}
            </button>

            {editId && (
              <button
                className="btn btn-secondary"
                type="button"
                onClick={cancelEdit}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Table */}
      <div className="card p-3 shadow-sm">
        <h5 className="mb-3">Users List</h5>

        {loading ? (
          <p>Loading...</p>
        ) : (
          <div className="table-responsive">
            <table className="table table-bordered table-hover text-center align-middle">
              <thead className="table-dark">
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {users.length === 0 ? (
                  <tr>
                    <td colSpan="4">No Users Found</td>
                  </tr>
                ) : (
                  users.map((user, index) => (
                    <tr key={user._id}>
                      <td>{index + 1}</td>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>
                        <button
                          className="btn btn-warning btn-sm me-2"
                          onClick={() => handleEdit(user)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDelete(user._id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Crud;
