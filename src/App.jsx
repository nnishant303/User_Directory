// src/App.jsx
import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import UserList from "./components/UserList";
import UserDetail from "./components/UserDetail";
import Comments from "./components/Comments";
import EditUser from "./components/EditUser";
import { fetchUsers } from "./api/userService";

const Navbar = () => (
  <nav className="w-full bg-indigo-600 text-white shadow-md py-3 px-4 flex justify-between items-center">
    {/* Brand / Logo */}
    <div className="font-bold text-xl sm:text-2xl md:text-3xl lg:text-xl truncate">
      User Directory App
    </div>

    {/* Right-side nav items */}
    <div className="flex items-center gap-4">
      <a
        href="/"
        className="hover:bg-indigo-500 transition px-3 py-1 rounded-md text-sm sm:text-base"
      >
        Home
      </a>
      <a
        href="#"
        className="hover:bg-indigo-500 transition px-3 py-1 rounded-md text-sm sm:text-base"
      >
        About
      </a>
    </div>
  </nav>
);


const App = () => {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  useEffect(() => {
    setIsLoading(true);
    fetchUsers()
      .then((data) => setUsers(data))
      .catch((err) => console.error(err))
      .finally(() => setIsLoading(false));
  }, []);

  const updateUser = (updatedUser) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === updatedUser.id ? updatedUser : u))
    );
    setEditingUser(null);
  };

  return (
    <Router>
      {!isLoading && <Navbar />}
      <div className="min-h-screen bg-gray-50 p-6 md:p-12">
        {editingUser && (
          <EditUser
            userToEdit={editingUser}
            updateUser={updateUser}
            onCancel={() => setEditingUser(null)}
          />
        )}
        <Routes>
          <Route
            path="/"
            element={
              <UserList
                users={users}
                setIsLoading={setIsLoading}
                onEditClick={setEditingUser}
              />
            }
          />
          <Route
            path="/user/:id/posts"
            element={<UserDetail setIsLoading={setIsLoading} />}
          />

          <Route
            path="/post/:postId/comments"
            element={<Comments setIsLoading={setIsLoading} />}
          />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
