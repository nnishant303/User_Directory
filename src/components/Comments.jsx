import React, { useState, useEffect, useContext } from "react";
import { useParams, useLocation, Link } from "react-router-dom";
import { fetchPostComments } from "../api/userService";
import { ThemeContext } from "../context/ThemeContext";

const shimmerClass =
  "relative overflow-hidden before:absolute before:inset-0 before:bg-gradient-to-r before:from-gray-300 before:via-gray-200 before:to-gray-300 before:animate-shimmer";

const CommentSkeleton = ({ theme }) => {
  const bg = theme === "dark" ? "bg-gray-700" : "bg-gray-300";
  return (
    <div className={`rounded-xl p-4 mb-4 h-28 ${shimmerClass} ${bg}`}></div>
  );
};

const Comments = ({ setIsLoading }) => {
  const { theme } = useContext(ThemeContext);
  const { postId } = useParams();
  const location = useLocation();
  const userId = location.state?.userId;
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setIsLoading(true);
    setLoading(true);
    setComments([]);
    setError(null);

    const getComments = async () => {
      try {
        const data = await fetchPostComments(postId);
        setComments(data);
      } catch (err) {
        setError(err.message || "Failed to fetch comments.");
      } finally {
        setLoading(false);
        setIsLoading(false);
      }
    };

    getComments();
  }, [postId, setIsLoading]);

  const cardBg =
    theme === "dark"
      ? "bg-gray-800 text-gray-100 border-gray-700"
      : "bg-white text-gray-900 border-gray-200";

  return (
    <div className="p-6">
      {/* Back Link */}
      <div className="flex justify-between items-center mb-6 mt-6">
        <Link
          to={`/user/${userId}/posts`}
          className={
            theme === "dark"
              ? "text-blue-500 font-semibold hover:text-blue-700"
              : "text-blue-500 font-semibold hover:text-blue-400"
          }
        >
          <span
            className="sm:hidden inline-block bg-black text-white text-xs px-3 py-1 rounded-md 
             hover:bg-gray-800 transition-all duration-200 
             -translate-y-2 mb-2 cursor-pointer"
          >
            &larr; Back
          </span>
          <span className="hidden sm:inline">&larr; Back to Posts</span>
        </Link>
      </div>

      {/* Page Title */}
      <h1
        className={`text-2xl font-bold mb-6 ${
          theme === "dark" ? "text-gray-100" : "text-gray-900"
        }`}
      >
        Comments for Post {postId}
      </h1>

      {/* Comments / Skeleton Grid */}
      <div className="space-y-4">
        {loading
          ? Array(5)
              .fill(0)
              .map((_, i) => <CommentSkeleton key={i} theme={theme} />)
          : comments.map((comment) => (
              <div
                key={comment.id}
                className={`shadow-md rounded-xl p-4 border transition-colors duration-300 ${cardBg}`}
              >
                <p className="font-semibold">{comment.name}</p>
                <p className="text-sm leading-relaxed">{comment.body}</p>
                <p className="text-xs mt-1 text-gray-400">{comment.email}</p>
              </div>
            ))}
      </div>

      {/* Error Message */}
      {error && (
        <h2 className="text-center text-red-500 mt-6">{error}</h2>
      )}
    </div>
  );
};

export default Comments;
