import React, { useEffect, useState } from "react";

const FetchData = () => {
  const [users, setUsers] = useState([]);

  // API call
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => {
        setUsers(data);
      });
  }, []);

  // UPDATED data console log
  useEffect(() => {
    console.log("Updated Users:", users);
  }, [users]);

  return (
    <div>
      <h3>Users List</h3>
      {users.map(user => (
        <p key={user.id}>{user.name}</p>
      ))}
    </div>
  );
};

export default FetchData;

