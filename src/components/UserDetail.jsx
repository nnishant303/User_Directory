import React, { useState, useEffect, useMemo, useContext } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchUserPosts } from "../api/userService";
import { ThemeContext } from "../context/ThemeContext";

// Shimmer skeleton effect
const shimmerClass =
  "relative overflow-hidden before:absolute before:inset-0 before:bg-gradient-to-r before:from-gray-300 before:via-gray-200 before:to-gray-300 before:animate-shimmer";

const PostCard = ({ post, theme }) => {
  const cardBg =
    theme === "dark"
      ? "bg-gray-800 text-gray-100 border-gray-700"
      : "bg-white text-gray-900 border-gray-200";

  const linkColor =
    theme === "dark"
      ? "text-green-400 hover:text-green-300"
      : "text-green-600 hover:text-green-700";

  return (
    <div
      className={`rounded-2xl border p-6 transform transition-all duration-200 hover:scale-105 hover:shadow-lg flex flex-col justify-between h-full ${cardBg}`}
    >
      <div className="flex-1">
        <h3 className="text-xl font-semibold mb-2 line-clamp-2">
          {post.title}
        </h3>
        <p className="text-sm leading-relaxed line-clamp-4">{post.body}</p>
      </div>

      <Link
        to={`/post/${post.id}/comments`}
        state={{ userId: post.userId }}
        className={`mt-4 inline-block font-semibold transition-colors ${linkColor}`}
      >
        View Comments →
      </Link>
    </div>
  );
};

const PostSkeleton = ({ theme }) => {
  const skeletonBg = theme === "dark" ? "bg-gray-700" : "bg-gray-300";
  return (
    <div className={`rounded-2xl p-6 h-72 ${shimmerClass} ${skeletonBg}`}>
      <div className="h-6 w-3/4 mb-3 rounded bg-white"></div>
      <div className="h-4 w-full mb-2 rounded bg-white"></div>
      <div className="h-4 w-full mb-2 rounded bg-white"></div>
      <div className="h-4 w-5/6 rounded bg-white"></div>
    </div>
  );
};

const UserDetail = ({ setIsLoading }) => {
  const { theme } = useContext(ThemeContext);
  const { id } = useParams();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  useEffect(() => {
    setIsLoading(true);
    setLoading(true);
    setCurrentPage(1);
    setPosts([]);
    setError(null);

    const getPosts = async () => {
      try {
        const data = await fetchUserPosts(id);
        setPosts(data);
      } catch (err) {
        setError(err.message || "Failed to fetch posts.");
      } finally {
        setLoading(false);
        setIsLoading(false);
      }
    };

    getPosts();
  }, [id, setIsLoading]);

  const totalPages = Math.ceil(posts.length / itemsPerPage);
  const currentPosts = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return posts.slice(startIndex, startIndex + itemsPerPage);
  }, [posts, currentPage]);

  const PaginationControls = () => {
    if (totalPages <= 1) return null;

    const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
    const btnBase = "px-3 py-1 rounded-md font-medium transition";
    const prevNextBase =
      "px-4 py-2 rounded-md text-sm font-semibold transition";

    const bgInactive =
      theme === "dark"
        ? "bg-gray-600 text-gray-400 cursor-not-allowed"
        : "bg-gray-200 text-gray-500 cursor-not-allowed";
    const bgActive =
      theme === "dark"
        ? "bg-indigo-700 text-white hover:bg-indigo-600"
        : "bg-indigo-500 text-white hover:bg-indigo-600";
    const pageInactive =
      theme === "dark"
        ? "bg-gray-700 text-gray-300 hover:bg-indigo-800"
        : "bg-gray-100 text-gray-700 hover:bg-indigo-100";

    return (
      <div className="flex justify-center items-center gap-2 mt-8 flex-wrap">
        <button
          onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
          disabled={currentPage === 1}
          className={`${prevNextBase} ${
            currentPage === 1 ? bgInactive : bgActive
          }`}
        >
          &laquo; Previous
        </button>
        {pages.map((page) => (
          <button
            key={page}
            onClick={() => setCurrentPage(page)}
            className={`${btnBase} ${
              currentPage === page ? bgActive : pageInactive
            }`}
          >
            {page}
          </button>
        ))}
        <button
          onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
          disabled={currentPage === totalPages}
          className={`${prevNextBase} ${
            currentPage === totalPages ? bgInactive : bgActive
          }`}
        >
          Next &raquo;
        </button>
      </div>
    );
  };

  return (
    <div>
      {/* Back Link */}
      <div className="flex items-center justify-between mt-7">
        <Link
          to="/"
          className={
            theme === "dark"
              ? "text-indigo-400 font-semibold hover:text-indigo-300"
              : "text-indigo-600 font-semibold hover:text-indigo-800"
          }
        >
          <span
            className="sm:hidden inline-block bg-black text-white text-xs px-3 py-1 rounded-md 
             hover:bg-gray-800 transition-all duration-200 
             -translate-y-2 mb-2 cursor-pointer"
          >
            &larr; Back
          </span>
          <span className="hidden sm:inline">&larr; Back to User List</span>
        </Link>
      </div>

      {/* Page Title */}
      <h1
        className={`text-3xl font-bold text-center mb-8 ${
          theme === "dark" ? "text-gray-100" : "text-gray-900"
        }`}
      >
        Posts by User {id}
      </h1>

      {/* Posts Grid */}
      <div className="overflow-hidden">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading
            ? Array(itemsPerPage)
                .fill(0)
                .map((_, i) => <PostSkeleton key={i} theme={theme} />)
            : currentPosts.map((post) => (
                <PostCard key={post.id} post={post} theme={theme} />
              ))}
        </div>
      </div>

      {/* Pagination */}
      {!loading && <PaginationControls />}

      {/* Error Message */}
      {error && (
        <h2 className="text-center text-red-500 mt-6">{error}</h2>
      )}
    </div>
  );
};

export default UserDetail;
