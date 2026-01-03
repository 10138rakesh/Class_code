import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";

const App = () => {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const [password, setPassword] = useState("");
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  const API = "https://6932a510e5a9e342d27033f1.mockapi.io/todo";

  // FETCH
  const getData = () => {
    axios
      .get(API)
      .then((res) => setData(res.data))
      .catch((err) => console.log("GET ERR", err));
  };

  useEffect(() => {
    getData();
  }, []);

  // SUBMIT
  const handleSubmit = (e) => {
    e.preventDefault();

    const obj = {
      name,
      email,
      number,
      password,
    };

    if (editId) {
      axios.put(`${API}/${editId}`, obj).then(() => {
        setEditId(null);
        resetForm();
        getData();
      });
    } else {
      axios.post(API, obj).then(() => {
        resetForm();
        getData();
      });
    }
  };

  const resetForm = () => {
    setName("");
    setEmail("");
    setNumber("");
    setPassword("");
  };

  // ✅ NEW DELETE (as per image)
  const deleteItem = useCallback((id) => {
    axios.delete(`${API}/${id}`).then(() => getData());
  }, []);

  // EDIT
  const handleEdit = (item) => {
    setName(item.name || "");
    setEmail(item.email || "");
    setNumber(item.number || "");
    setPassword(item.password || "");
    setEditId(item.id);
  };

  const filtered = data.filter(
    (item) =>
      (item.name || "").toLowerCase().includes(search.toLowerCase()) ||
      (item.email || "").toLowerCase().includes(search.toLowerCase()) ||
      (item.number || "").includes(search)
  );

  return (
    <div className="p-5">
      {/* FORM */}
      <form onSubmit={handleSubmit} className="bg-orange-500 p-4 text-white">
        <input
          placeholder="enter your name"
          className="m-2 p-2 border text-black"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="enter your email"
          className="m-2 p-2 border text-black"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          placeholder="enter your number"
          className="m-2 p-2 border text-black"
          value={number}
          onChange={(e) => setNumber(e.target.value)}
        />

        <input
          placeholder="enter your password"
          className="m-2 p-2 border text-black"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit" className="bg-red-700 px-3 py-2 rounded m-2">
          {editId ? "Update" : "Submit Query"}
        </button>

        {editId && (
          <button
            type="button"
            className="bg-gray-600 px-3 py-2 rounded m-2 text-white"
            onClick={() => {
              setEditId(null);
              resetForm();
            }}
          >
            Cancel
          </button>
        )}
      </form>

      {/* SEARCH */}
      <div className="flex items-center m-4">
        <input
          placeholder="search item"
          className="border p-2"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* DATA LIST */}
      {filtered.map((item) => (
        <div
          key={item.id}
          className="border-2 border-black p-4 mb-3 flex justify-between"
        >
          <div>
            <p>Name : {item.name}</p>
            <p>Email : {item.email}</p>
            <p>Number : {item.number}</p>
            <p>Password : {item.password}</p>
          </div>

          <div>
            <button
              onClick={() => handleEdit(item)}
              className="bg-gray-800 text-white px-3 py-1 rounded m-1"
            >
              EDIT
            </button>

            <button
              onClick={() => deleteItem(item.id)}
              className="bg-red-600 text-white px-3 py-1 rounded m-1"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default App;