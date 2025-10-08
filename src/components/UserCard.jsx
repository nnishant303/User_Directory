import React from "react";
import { Link } from "react-router-dom";

const UserCard = ({ user, onEditClick }) => {
  return (
    <div className="relative bg-white shadow-md rounded-2xl p-6 overflow-hidden border border-gray-100 transform transition-all duration-300 hover:scale-105 hover:shadow-xl">

      {/* Edit Button */}
      <button
        onClick={() => onEditClick(user)}
        className="absolute top-4 right-4 text-green-600 font-semibold hover:underline text-sm sm:text-base md:text-lg"
      >
        Edit
      </button>

      {/* User Info */}
      <h2 className="text-xl sm:text-xl md:text-xl lg:text-xl font-bold text-gray-800 mb-3 truncate">
        {user.name}
      </h2>
      <div className="space-y-2 text-sm sm:text-base md:text-base">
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
            className="text-blue-600 hover:underline"
          >
            {user.website}
          </a>
        </p>
      </div>

      <hr className="my-4 border-t border-dashed border-gray-300" />

      {/* Company Info */}
      <h4 className="text-lg sm:text-xl font-medium text-gray-800 mb-1">
        Company
      </h4>
      <div className="space-y-2 text-sm sm:text-base">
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
        className="mt-4 inline-block text-blue-600 font-semibold hover:underline text-sm sm:text-base"
      >
        View Posts →
      </Link>
    </div>
  );
};

export default UserCard;
