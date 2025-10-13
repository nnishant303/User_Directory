import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { ThemeContext } from "../context/ThemeContext";

const UserCard = ({ user, onEditClick }) => {
  const { theme } = useContext(ThemeContext);

  const cardBg = theme === "dark" ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100";
  const textPrimary = theme === "dark" ? "text-white" : "text-gray-800";
  const textSecondary = theme === "dark" ? "text-gray-300" : "text-gray-600";
  const linkColor = theme === "dark" ? "text-blue-400 hover:text-blue-300" : "text-blue-600 hover:text-blue-500";
  const editBtnColor = theme === "dark" ? "text-green-400 hover:text-green-300" : "text-green-600 hover:text-green-500";
  const hrColor = theme === "dark" ? "border-gray-600" : "border-gray-300";

  return (
    <div
      className={`relative ${cardBg} shadow-md rounded-2xl p-6 overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-xl border`}
    >
      {/* Edit Button */}
      <button
        onClick={() => onEditClick(user)}
        className={`absolute top-4 right-4 font-semibold hover:underline text-sm sm:text-base md:text-lg ${editBtnColor}`}
      >
        Edit
      </button>

      {/* User Info */}
      <h2 className={`text-xl sm:text-xl md:text-xl lg:text-xl font-bold mb-3 truncate ${textPrimary}`}>
        {user.name}
      </h2>
      <div className={`space-y-2 text-sm sm:text-base md:text-base ${textSecondary}`}>
        <p>
          <span className="font-semibold">Username:</span> {user.username}
        </p>
        <p>
          <span className="font-semibold">Email:</span> {user.email}
        </p>
        <p>
          <span className="font-semibold">Phone:</span> {user.phone}
        </p>
        <p>
          <span className="font-semibold">Website:</span>{" "}
          <a
            href={`https://${user.website}`}
            target="_blank"
            rel="noreferrer"
            className={`${linkColor} hover:underline`}
          >
            {user.website}
          </a>
        </p>
      </div>

      <hr className={`my-4 border-t border-dashed ${hrColor}`} />

      {/* Company Info */}
      <h4 className={`text-lg sm:text-xl font-medium mb-1 ${textPrimary}`}>
        Company
      </h4>
      <div className={`space-y-2 text-sm sm:text-base ${textSecondary}`}>
        <p>
          <span className="font-semibold">Name:</span> {user.company?.name || "N/A"}
        </p>
        <p>
          <span className="font-semibold">City:</span> {user.address?.city || "N/A"}
        </p>
      </div>

      {/* View Posts Button */}
      <Link
        to={`/user/${user.id}/posts`}
        className={`mt-4 inline-block font-semibold text-sm sm:text-base ${linkColor} hover:underline`}
      >
        View Posts →
      </Link>
    </div>
  );
};

export default UserCard;
