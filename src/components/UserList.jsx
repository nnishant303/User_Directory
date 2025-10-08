// src/components/UserList.jsx
import React, { useState, useMemo } from "react";
import UserCard from "./UserCard";

// Shimmer effect class
const shimmerClass =
  "bg-gray-300 relative overflow-hidden before:absolute before:inset-0 before:bg-gradient-to-r before:from-gray-300 before:via-gray-200 before:to-gray-300 before:animate-shimmer";

// Skeleton for user card with h2 and h3 placeholders
const UserCardSkeleton = () => (
  <div className={`rounded-2xl p-6 mt-10 h-100 ${shimmerClass} flex flex-col justify-between`}>
    <h2 className="h-6 w-3/4 bg-white rounded mb-3"></h2>
    <h3 className="h-5 w-1/2 bg-white rounded mb-2"></h3>
    <h3 className="h-5 w-1/3 bg-white rounded"></h3>
  </div>
);

// Search & Filter Controls
const UserControls = ({ searchTerm, setSearchTerm, filterCompany, setFilterCompany, companyList }) => (
  <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6">
    <input
      type="text"
      placeholder="Search by username..."
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      className="w-full sm:w-1/2 px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
    />
    <select
      value={filterCompany}
      onChange={(e) => setFilterCompany(e.target.value)}
      className="w-full sm:w-1/2 px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
    >
      <option value="">Filter by Company (All)</option>
      {companyList.map((name) => (
        <option key={name} value={name}>{name}</option>
      ))}
    </select>
  </div>
);

const UserList = ({ users, setIsLoading, onEditClick }) => {
  const [loading, setLoading] = useState(false);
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
          className={`px-4 py-2 rounded-md text-sm font-semibold transition ${currentPage === 1 ? "bg-gray-200 text-gray-500 cursor-not-allowed" : "bg-indigo-500 text-white hover:bg-indigo-600"}`}
        >
          &laquo; Previous
        </button>

        {pages.map(page => (
          <button
            key={page}
            onClick={() => setCurrentPage(page)}
            className={`px-3 py-1 rounded-md font-medium transition ${currentPage === page ? "bg-indigo-600 text-white" : "bg-gray-100 hover:bg-indigo-100 text-gray-700"}`}
          >
            {page}
          </button>
        ))}

        <button
          onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
          disabled={currentPage === totalPages}
          className={`px-4 py-2 rounded-md text-sm font-semibold transition ${currentPage === totalPages ? "bg-gray-200 text-gray-500 cursor-not-allowed" : "bg-indigo-500 text-white hover:bg-indigo-600"}`}
        >
          Next &raquo;
        </button>
      </div>
    );
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">User Directory</h1>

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
          <p className="col-span-full text-center text-gray-500">No users match your criteria.</p>
        )}
      </div>

      <PaginationControls />
    </div>
  );
};

export default UserList;
