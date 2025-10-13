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
    <nav className="w-full bg-blue-600 shadow-md py-3 px-4 flex justify-between items-center text-white">
      <div className="font-bold text-xl sm:text-2xl md:text-3xl lg:text-xl truncate">
        User Directory App
      </div>

      <div className="flex items-center gap-4">
        <a
          href="/"
          className="text-white font-bold hover:bg-blue-500 transition px-3 py-1 rounded-md text-sm sm:text-base"
        >
          Home
        </a>
        <a
          href="#"
          className="text-white font-bold hover:bg-blue-500 transition px-3 py-1 rounded-md text-sm sm:text-base"
        >
          About
        </a>

        {/* Dark/Light Mode Toggle */}
        <button
          onClick={toggleTheme}
          className={`px-3 py-1 rounded-md font-semibold transition text-sm sm:text-base ${
            theme === "dark"
              ? "bg-gray-700 text-white hover:bg-gray-600"
              : "bg-white text-indigo-600 hover:bg-gray-200"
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
      {!isLoading && <Navbar />}
      <div
        className={`min-h-screen p-6 md:p-12 ${
          theme === "dark" ? "bg-gray-900 text-white" : "bg-gray-50 text-black"
        }`}
      >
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
