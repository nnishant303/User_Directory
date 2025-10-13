import React, { useState, useMemo, useContext } from "react";
import UserCard from "./UserCard";
import { ThemeContext } from "../context/ThemeContext";

// Skeleton placeholder
const shimmerClass =
  "bg-gray-300 relative overflow-hidden before:absolute before:inset-0 before:bg-gradient-to-r before:from-gray-300 before:via-gray-200 before:to-gray-300 before:animate-shimmer";
const UserCardSkeleton = () => (
  <div className={`rounded-2xl p-6 mt-10 h-100 ${shimmerClass} flex flex-col justify-between`}></div>
);

const UserControls = ({ searchTerm, setSearchTerm, filterCompany, setFilterCompany, companyList }) => {
  const { theme } = useContext(ThemeContext);
  return (
    <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6">
      <input
        type="text"
        placeholder="Search by username..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className={`w-full sm:w-1/2 px-4 py-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 transition-colors duration-300 ${
          theme === "dark"
            ? "bg-gray-700 border-gray-600 text-white focus:ring-indigo-500 placeholder-gray-300"
            : "bg-gray-100 border-gray-300 text-gray-900 focus:ring-indigo-300 placeholder-gray-500"
        }`}
      />
      <select
        value={filterCompany}
        onChange={(e) => setFilterCompany(e.target.value)}
        className={`w-full sm:w-1/2 px-4 py-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 transition-colors duration-300 ${
          theme === "dark"
            ? "bg-gray-700 border-gray-600 text-white focus:ring-indigo-500"
            : "bg-gray-100 border-gray-300 text-gray-900 focus:ring-indigo-300"
        }`}
      >
        <option value="">Filter by Company (All)</option>
        {companyList.map((name) => (
          <option key={name} value={name}>{name}</option>
        ))}
      </select>
    </div>
  );
};

const UserList = ({ users, setIsLoading, onEditClick }) => {
  const { theme } = useContext(ThemeContext);

  const [loading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCompany, setFilterCompany] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const companyList = useMemo(() => {
    const names = users.map((u) => u.company?.name).filter(Boolean);
    return [...new Set(names)];
  }, [users]);

  const allFilteredUsers = useMemo(() => {
    let result = users;
    if (filterCompany) result = result.filter((u) => u.company?.name === filterCompany);
    if (searchTerm) result = result.filter((u) =>
      u.username.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setCurrentPage(1);
    return result;
  }, [users, filterCompany, searchTerm]);

  const totalPages = Math.ceil(allFilteredUsers.length / itemsPerPage);
  const currentUsers = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return allFilteredUsers.slice(startIndex, startIndex + itemsPerPage);
  }, [allFilteredUsers, currentPage, itemsPerPage]);

  const PaginationControls = () => {
    if (totalPages <= 1) return null;
    const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
    return (
      <div className="flex justify-center items-center gap-2 mt-6 flex-wrap">
        <button
          onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}
          className={`px-4 py-2 rounded-md text-sm font-semibold transition-colors duration-300 ${
            currentPage === 1
              ? "bg-gray-200 text-gray-500 cursor-not-allowed"
              : theme === "dark"
                ? "bg-indigo-600 text-white hover:bg-indigo-500"
                : "bg-indigo-500 text-white hover:bg-indigo-600"
          }`}
        >
          &laquo; Previous
        </button>

        {pages.map(page => (
          <button
            key={page}
            onClick={() => setCurrentPage(page)}
            className={`px-3 py-1 rounded-md font-medium transition-colors duration-300 ${
              currentPage === page
                ? theme === "dark"
                  ? "bg-indigo-500 text-white"
                  : "bg-indigo-600 text-white"
                : theme === "dark"
                  ? "bg-gray-700 text-gray-300 hover:bg-gray-600"
                  : "bg-gray-100 hover:bg-indigo-100 text-gray-700"
            }`}
          >
            {page}
          </button>
        ))}

        <button
          onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
          disabled={currentPage === totalPages}
          className={`px-4 py-2 rounded-md text-sm font-semibold transition-colors duration-300 ${
            currentPage === totalPages
              ? "bg-gray-200 text-gray-500 cursor-not-allowed"
              : theme === "dark"
                ? "bg-indigo-600 text-white hover:bg-indigo-500"
                : "bg-indigo-500 text-white hover:bg-indigo-600"
          }`}
        >
          Next &raquo;
        </button>
      </div>
    );
  };

  return (
    <div className={`p-6 transition-colors duration-300 ${theme === "dark" ? "bg-gray-900 text-white" : "bg-gray-50 text-black"}`}>
      <h1 className={`text-3xl font-bold text-center mb-8 transition-colors duration-300 ${theme === "dark" ? "text-white" : "text-gray-800"}`}>
        User Directory
      </h1>

      <UserControls
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        filterCompany={filterCompany}
        setFilterCompany={setFilterCompany}
        companyList={companyList}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading || users.length === 0 ? (
          Array(itemsPerPage).fill(0).map((_, i) => <UserCardSkeleton key={i} />)
        ) : currentUsers.length > 0 ? (
          currentUsers.map(user => (
            <UserCard key={user.id} user={user} onEditClick={onEditClick} />
          ))
        ) : (
          <p className={`col-span-full text-center transition-colors duration-300 ${theme === "dark" ? "text-gray-300" : "text-gray-500"}`}>
            No users match your criteria.
          </p>
        )}
      </div>

      <PaginationControls />
    </div>
  );
};

export default UserList;
