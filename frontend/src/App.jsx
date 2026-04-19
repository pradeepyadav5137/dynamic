import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState(null);
  const [messageType, setMessageType] = useState('');

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await axios.get(`${API_URL}/users`);
      setUsers(response.data);
    } catch (error) {
      console.error("Error fetching users:", error);
      showMessage("Error fetching users. Please try again later.", "error");
    }
  };

  const showMessage = (msg, type) => {
    setMessage(msg);
    setMessageType(type);
    setTimeout(() => {
      setMessage(null);
      setMessageType('');
    }, 3000);
  };

  const addUser = async (e) => {
    e.preventDefault();
    if (!name || !email) return;

    try {
      await axios.post(`${API_URL}/users`, { name, email });
      setName('');
      setEmail('');
      showMessage("User added successfully!", "success");
      fetchUsers();
    } catch (error) {
      console.error("Error adding user:", error);
      showMessage("Error adding user. Please try again later.", "error");
    }
  };

  const deleteUser = async (id) => {
    try {
      await axios.delete(`${API_URL}/users/${id}`);
      showMessage("User deleted successfully!", "success");
      fetchUsers();
    } catch (error) {
      console.error("Error deleting user:", error);
      showMessage("Error deleting user. Please try again later.", "error");
    }
  };

  return (
    <div className="App">
      <div className="card">
        <h1 className="title">User Management</h1>

        {message && (
          <div className={`message ${messageType}`}>
            {message}
          </div>
        )}

        <form onSubmit={addUser} className="form-container">
          <div className="input-group">
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="input-field"
            />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="input-field"
            />
            <button type="submit" className="btn-primary">Add User</button>
          </div>
        </form>

        <h2 className="subtitle">Users List</h2>
        <ul className="user-list">
          {users.map(user => (
            <li key={user._id} className="user-item">
              <div className="user-info">
                <strong>{user.name}</strong> - {user.email}
              </div>
              <button onClick={() => deleteUser(user._id)} className="btn-danger">
                Delete
              </button>
            </li>
          ))}
          {users.length === 0 && <p className="no-data">No Data</p>}
        </ul>
      </div>
    </div>
  );
}

export default App;
