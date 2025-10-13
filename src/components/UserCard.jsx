import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { ThemeContext } from "../context/ThemeContext";

const UserCard = ({ user, onEditClick }) => {
  const { theme } = useContext(ThemeContext);

  return (
    <div className={`relative rounded-2xl p-6 overflow-hidden border transform transition-all duration-300 hover:scale-105 hover:shadow-xl
      ${theme === "dark" ? "bg-gray-800 border-gray-700 text-white" : "bg-white border-gray-100 text-gray-800"}`}>

      <button
        onClick={() => onEditClick(user)}
        className={`absolute top-4 right-4 font-semibold text-sm sm:text-base md:text-lg
          ${theme === "dark" ? "text-green-400 hover:underline" : "text-green-600 hover:underline"}`}
      >
        Edit
      </button>

      <h2 className="text-xl font-bold mb-3 truncate">{user.name}</h2>
      <div className="space-y-2 text-sm sm:text-base md:text-base">
        <p><span className="font-semibold">Username:</span> {user.username}</p>
        <p><span className="font-semibold">Email:</span> {user.email}</p>
        <p><span className="font-semibold">Phone:</span> {user.phone}</p>
        <p>
          <span className="font-semibold">Website:</span>{" "}
          <a href={`https://${user.website}`} target="_blank" rel="noreferrer"
             className={theme === "dark" ? "text-blue-400 hover:underline" : "text-blue-600 hover:underline"}>
            {user.website}
          </a>
        </p>
      </div>

      <hr className={`my-4 border-t border-dashed ${theme === "dark" ? "border-gray-600" : "border-gray-300"}`} />

      <h4 className="text-lg font-medium mb-1">Company</h4>
      <div className="space-y-2 text-sm sm:text-base">
        <p><span className="font-semibold">Name:</span> {user.company?.name || "N/A"}</p>
        <p><span className="font-semibold">City:</span> {user.address?.city || "N/A"}</p>
      </div>

      <Link
        to={`/user/${user.id}/posts`}
        className={`mt-4 inline-block font-semibold text-sm sm:text-base ${
          theme === "dark" ? "text-green-400 hover:text-green-300" : "text-green-600 hover:text-green-700"
        }`}
      >
        View Posts →
      </Link>
    </div>
  );
};

export default UserCard;
