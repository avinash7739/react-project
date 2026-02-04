import React, { useEffect, useState } from "react";

const UsersTable = () => {
  const [users, setUsers] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");

  // Fetch API
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  // UPDATED STATE LOG
  useEffect(() => {
    console.log("Updated Users:", users);
  }, [users]);

  // Edit button
  const handleEdit = (user) => {
    setEditId(user.id);
    setEditName(user.name);
  };

  // Save button
  const handleSave = (id) => {
    const updatedUsers = users.map((user) =>
      user.id === id ? { ...user, name: editName } : user
    );

    setUsers(updatedUsers);
    setEditId(null);

    console.log("Edited User ID:", id);
    console.log("New Name:", editName);
  };

  return (
    <div>
      <h3>Edit User Table</h3>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Edit</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>

              <td>
                {editId === user.id ? (
                  <input
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                  />
                ) : (
                  user.name
                )}
              </td>

              <td>{user.email}</td>

              <td>
                {editId === user.id ? (
                  <button onClick={() => handleSave(user.id)}>Save</button>
                ) : (
                  <button onClick={() => handleEdit(user)}>Edit</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UsersTable;
