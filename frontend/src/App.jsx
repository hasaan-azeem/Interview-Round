import { useState, useEffect } from "react";
import axios from "axios";

const App = () => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [users, setUsers] = useState([]);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:3000/users").then((res) => {
      setUsers(res.data);
    });
  }, []);

  const addUser = () => {
    if (!name || !age || !address || !phone) {
      alert("Please fill all fields");
      return;
    }
    axios
      .post("http://localhost:3000/users", {
        name,
        age,
        address,
        phone,
      })
      .then((res) => {
        setUsers([...users, res.data]);
        setName("");
        setAge("");
        setAddress("");
        setPhone("");
      })
      .catch((err) => {
        console.error("Error adding user:", err);
      });
  };

  const deleteUser = (id) => {
    axios.delete("http://localhost:3000/users/" + id).then(() => {
      setUsers(users.filter((user) => user.id !== id));
    });
  };

  const startEdit = (user) => {
    setEditId(user._id);
    setName(user.name);
    setAge(user.age);
    setAddress(user.address);
    setPhone(user.phone);
  };

  const updateUser = (id) => {
    axios
      .put("http://localhost:3000/users/" + id, {
        name,
        age,
        address,
        phone,
      })
      .then((res) => {
        setUsers(users.map((user) => (user._id === id ? res.data : user)));
        setEditId(null);
        setName("");
        setAge("");
        setAddress("");
        setPhone("");
      });
  };

  return (
    <>
      <div className="h-screen flex justify-center items-center bg-black">
        <div className="w-full max-w-md p-8 bg-gray-800 rounded shadow-md">
          <h1 className="text-3xl font-bold text-[#dadada] mb-10">
            Using CRUD Operations
          </h1>
          <div className="flex gap-2 mb-4 flex-col">
           
           <input
            className="border px-3 py-2 rounded bg-gray-700 text-white"
            type="text"
            placeholder="Enter name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
           <input
            className="border px-3 py-2 rounded bg-gray-700 text-white"
            type="number"
            placeholder="Enter Age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
           <input
            className="border px-3 py-2 rounded bg-gray-700 text-white"
            type="text"
            placeholder="Enter Address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />
           <input
            className="border px-3 py-2 rounded bg-gray-700 text-white"
            type="text"
            placeholder="Enter Phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
            {editId ? (
              <button
              onClick={() => updateUser(editId) }
              className="bg-blue-400 text-white px-4 py-2 rounded hover:bg-blue-500"
              >
                UPDATE USER
              </button>
            ) : (
              <button 
              onClick={() => addUser()}
              className="bg-orange-400 text-white px-4 py-2 rounded hover:bg-orange-300"
              >
                ADD USER
              </button>
            )}
          </div>

            <ul className="mt-6 space-y-4 max-h-96 overflow-y-auto">

              {users.map((user) => (
                <li
                key={user._id}
                className="bg-gray-700 p-4 rounded shadow flex justify-between items-center"
                >
                  <div className="text-white">
                    <p><strong>Name:</strong> {user.name}</p>
                    <p><strong>Age:</strong> {user.age}</p>
                    <p><strong>Address:</strong> {user.address}</p>
                    <p><strong>Phone:</strong> {user.phone}</p>
    
                  </div>
                  <div className="flex gap-2">
                    <button
                    onClick={() => startEdit(user)}
                    className="bg-gray-500 text-white px-3 py-1 rounded hover:bg-gray-900"
                    >
                      Edit
                    </button>

                    <button
                    onClick={() => deleteUser(user._id)}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-700"
                    >
                      Delete
                    </button>

                  </div>

                </li>
              ))}

            </ul>
         
        </div>
      </div>
    </>
  );
};

export default App;
