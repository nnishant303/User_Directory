import React, { useState, useEffect, useContext } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import UserList from "./components/UserList";
import UserDetail from "./components/UserDetail";
import Comments from "./components/Comments";
import EditUser from "./components/EditUser";
import { fetchUsers } from "./api/userService";
import { ThemeContext } from "./context/ThemeContext";

const Navbar = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <nav
      className={`w-full py-3 px-4 flex justify-between items-center shadow-md transition-all duration-300 ${
        theme === "dark" ? "bg-slate-800 text-white" : "bg-blue-600 text-white"
      }`}
    >
      {/* App Title */}
      <div className="font-bold text-lg sm:text-xl md:text-2xl truncate">
        User Directory App
      </div>

      {/* Links + Theme Toggle */}
      <div className="flex items-center space-x-2 sm:space-x-4">
        <a
          href="/"
          className="font-semibold text-xs sm:text-sm md:text-base hover:underline transition"
        >
          Home
        </a>

        <a
          href="#"
          className="font-semibold text-xs sm:text-sm md:text-base hover:underline transition"
        >
          About
        </a>

        <button
          onClick={toggleTheme}
          className={`px-2 sm:px-3 py-1 sm:py-1.5 rounded-md font-semibold transition-all duration-300 text-xs sm:text-sm md:text-base ${
            theme === "dark"
              ? "bg-gray-200 text-black hover:bg-gray-300"
              : "bg-black text-white hover:bg-gray-800"
          }`}
        >
          {theme === "light" ? "Dark Mode" : "Light Mode"}
        </button>
      </div>
    </nav>
  );
};

const App = () => {
  const { theme } = useContext(ThemeContext);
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
      <div className={`min-h-screen transition-colors duration-300 ${theme === "dark" ? "bg-gray-900 text-white" : "bg-gray-50 text-black"}`}>
        {!isLoading && <Navbar />}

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
