import React, { useState, useEffect } from "react";

function Users() {

  const [users, setUsers] = useState([]);

  useEffect(() => {

    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data) => {
        setUsers(data);
      });

  }, []);

  return (
    <div>

      <h1>User List</h1>

      {users.map((user) => (
        <div key={user.id}>

          <p>{user.username}</p>

          <p>{user.email}</p>

        </div>
      ))}

    </div>
  );
}

export default Users;

