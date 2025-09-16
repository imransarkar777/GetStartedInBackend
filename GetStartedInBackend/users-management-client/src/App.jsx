import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);

 
  useEffect(() => {
    fetch("http://localhost:5000/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  const handleAddUser = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    const user = { name, email };
    console.log(user);

    fetch("http://localhost:5000/users", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(user),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("new users from server", data);
        const newUsers = [...users, data];
        setUsers(newUsers);
      });
  };

  return (
    <>
      <h1>Users Management System</h1>
      <h2>Total user -- {users.length}</h2>
      <form onSubmit={handleAddUser}>
        <input type="text" name="name" id="" />
        <input type="email" name="email" id="" />
        <input type="agge" name="agge" id="" />

        <button className="btn">Submit</button>
      </form>

      <h2>Users below </h2>
      <ul>
        {users.map((user) => (
          <li>
            id : {user.id} || name : {user.name} , age : {user.agge}
          </li>
        ))}
      </ul>
    </>
  );
}

export default App;
