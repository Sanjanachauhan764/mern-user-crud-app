import axios from "axios";
import { useState, useEffect } from "react";

function UserCrud() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [users, setUsers] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editEmail, setEditEmail] = useState("");
  const [search, setSearch] = useState("");

  function editUser(user){
    setEditId(user._id);
    setEditName(user.name);
    setEditEmail(user.email);
  }
  async function updateUser(){
    await axios.put(`http://localhost:5000/update-user/${editId}`,
        {
            name: editName,
            email: editEmail
        }
    );
    setEditId(null);
    getUsers();
  }

  async function getUsers(){
    const res = await axios.get(
        "http://localhost:5000/users"
    );
    setUsers(res.data);
  }

  useEffect(() => {
    getUsers();
  }, []);

  async function deleteUser(id){
    await axios.delete(
        `http://localhost:5000/delete-user/${id}`
    );
    getUsers();
  }

  async function addUser(){
    if(!name || !email){
    alert("Please Enter Name and Email");
    return;
}
    await axios.post(
        "http://localhost:5000/add-user",
        {
            name:name,
            email:email
        }
    );
    alert("User Added");
    getUsers();
    setName("");
    setEmail("");
  }

  return (
    <div className="container">
      <h1>User CRUD App</h1>
      <h3>Total Users : {users.length}</h3>
      <input type="text" placeholder="Enter Name" value={name} onChange={(e) => setName(e.target.value)}/><br /><br />
      <input type="email" placeholder="Enter Email" value={email} onChange={(e) => setEmail(e.target.value)}/><br/><br/>
      <button onClick={addUser} style={{backgroundColor:"green"}}>Add User</button><br/><br/>
      <input type="text" placeholder="Search User" value={search} onChange={(e) => setSearch(e.target.value)}/><br /><br />
      <hr />
      {
        editId && (
        <div>
            <h2>Edit User</h2>
            <input type="text" value={editName} onChange={(e) => setEditName(e.target.value)}/><br /><br />
            <input type="email" value={editEmail} onChange={(e) => setEditEmail(e.target.value)}/><br /><br />
            <button onClick={updateUser} style={{backgroundColor:"blue"}}>Update User</button>
        </div>
        )
      }
      {
          users.length === 0 &&
          <h3>No Users Found</h3>
      }
      {
        users.filter((user) => user.name.toLowerCase().includes(search.toLowerCase()))
        .map((user) => (  
            <div key={user.id} className="user-card">
                <h3>{user.name}</h3>
                <p>{user.email}</p>
                <button onClick={() => editUser(user)} style={{marginRight:"10px",backgroundColor:"orange"}}>Edit</button>
                <button onClick={() => deleteUser(user._id)} style={{backgroundColor:"red"}}>Delete</button>
            </div>
            ))
       }
    </div>
  );
}

export default UserCrud;