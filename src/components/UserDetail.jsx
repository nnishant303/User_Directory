import React, { useState, useEffect, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchUserPosts } from "../api/userService";

// Shimmer skeleton effect
const shimmerClass =
  "bg-gray-300 relative overflow-hidden before:absolute before:inset-0 before:bg-gradient-to-r before:from-gray-300 before:via-gray-200 before:to-gray-300 before:animate-shimmer";

const PostCard = ({ post }) => (
  <div className="bg-gradient-to-br from-white via-gray-50 to-gray-100 rounded-2xl shadow-lg border border-gray-200 p-6 transform transition-transform duration-200 hover:-translate-y-1 hover:scale-105 hover:shadow-2xl will-change-transform flex flex-col justify-between">
    <div>
      <h3 className="text-xl font-semibold text-gray-800 mb-2 line-clamp-2">{post.title}</h3>
      <p className="text-gray-600 text-sm leading-relaxed line-clamp-4">{post.body}</p>
    </div>
    <Link
      to={`/post/${post.id}/comments`}
      state={{ userId: post.userId }} // pass userId to comments page
      className="mt-4 inline-block text-green-600 font-semibold hover:text-green-700 transition-colors"
    >
      View Comments →
    </Link>
  </div>
);

const PostSkeleton = () => (
  <div className={`rounded-2xl p-6 h-56 mt-6 ${shimmerClass}`}>
    <div className="h-6 w-3/4 bg-white mb-3 rounded"></div>
    <div className="h-4 w-full bg-white mb-2 rounded"></div>
    <div className="h-4 w-full bg-white mb-2 rounded"></div>
    <div className="h-4 w-5/6 bg-white rounded"></div>
  </div>
);

const UserDetail = ({ setIsLoading }) => {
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

    return (
      <div className="flex justify-center items-center gap-2 mt-8 flex-wrap">
        <button
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}
          className={`px-4 py-2 rounded-md text-sm font-semibold transition ${
            currentPage === 1
              ? "bg-gray-200 text-gray-500 cursor-not-allowed"
              : "bg-indigo-500 text-white hover:bg-indigo-600"
          }`}
        >
          &laquo; Previous
        </button>

        {pages.map((page) => (
          <button
            key={page}
            onClick={() => setCurrentPage(page)}
            className={`px-3 py-1 rounded-md font-medium transition ${
              currentPage === page
                ? "bg-indigo-600 text-white"
                : "bg-gray-100 hover:bg-indigo-100 text-gray-700"
            }`}
          >
            {page}
          </button>
        ))}

        <button
          onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
          disabled={currentPage === totalPages}
          className={`px-4 py-2 rounded-md text-sm font-semibold transition ${
            currentPage === totalPages
              ? "bg-gray-200 text-gray-500 cursor-not-allowed"
              : "bg-indigo-500 text-white hover:bg-indigo-600"
          }`}
        >
          Next &raquo;
        </button>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
        {Array(itemsPerPage).fill(0).map((_, i) => <PostSkeleton key={i} />)}
      </div>
    );
  }

  if (error) return <h2 className="text-center text-red-500 mt-6">{error}</h2>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <Link to="/" className="text-indigo-600 font-semibold hover:text-indigo-800">
          &larr; Back to User List
        </Link>
      </div>

      <h1 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-indigo-600 to-blue-500 text-transparent bg-clip-text">
        Posts by User {id}
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {currentPosts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>

      <PaginationControls />
    </div>
  );
};

export default UserDetail;
