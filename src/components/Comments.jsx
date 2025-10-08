import React, { useState, useEffect } from "react";
import { useParams, useLocation, Link } from "react-router-dom";
import { fetchPostComments } from "../api/userService";

// Shimmer effect class
const shimmerClass =
  "bg-gray-300 relative overflow-hidden before:absolute before:inset-0 before:bg-gradient-to-r before:from-gray-300 before:via-gray-200 before:to-gray-300 before:animate-shimmer";

// Skeleton for comments
const CommentSkeleton = () => (
  <div className={`rounded-xl p-4 mb-4 h-28 ${shimmerClass}`}>
    <div className="h-5 bg-white mb-2 rounded w-3/4"></div>
    <div className="h-4 bg-white mb-1 rounded w-5/6"></div>
    <div className="h-3 bg-white rounded w-1/2"></div>
  </div>
);

const Comments = ({ setIsLoading }) => {
  const { postId } = useParams();
  const location = useLocation();
  const userId = location.state?.userId; // get userId from state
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
        const data = await fetchPostComments(postId); // fetch comments for this post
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

  if (loading || (!comments.length && !error)) {
    return (
      <div className="p-6 mt-6">
        {Array(5)
          .fill(0)
          .map((_, i) => (
            <CommentSkeleton key={i} />
          ))}
      </div>
    );
  }

  if (error)
    return <h2 className="text-center text-red-500 mt-6">{error}</h2>;

  return (
    <div className="">
      <div className="flex justify-between items-center mb-6">
        <Link
          to={`/user/${userId}/posts`}
          className="text-indigo-600 font-semibold hover:text-indigo-800"
        >
          &larr; Back to Posts
        </Link>
      </div>

      <h1 className="text-2xl font-bold mb-6">
        Comments for Post {postId}
      </h1>

      <div className="space-y-4">
        {comments.map((comment) => (
          <div
            key={comment.id}
            className="bg-white shadow-md rounded-xl p-4 border border-gray-200"
          >
            <p className="font-semibold text-gray-800">{comment.name}</p>
            <p className="text-gray-600 text-sm leading-relaxed">
              {comment.body}
            </p>
            <p className="text-gray-500 text-xs mt-1">{comment.email}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Comments;
