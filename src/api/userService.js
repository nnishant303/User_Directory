import axios from "axios";

// API URL - Fetch all users
const LIST_USERS_API_URL = "https://jsonplaceholder.typicode.com/users/";

// Fetch all users
export const fetchUsers = async () => {
  try {
    const response = await axios.get(LIST_USERS_API_URL);
    return response.data;
  } catch (error) {
    console.error("Error fetching user list:", error);
    throw new Error("Failed to load user list data.");
  }
};

// Fetch posts of a user
export const fetchUserPosts = async (userId) => {
  try {
    const postsUrl = `${LIST_USERS_API_URL}${userId}/posts`;
    const response = await axios.get(postsUrl);
    return response.data;
  } catch (error) {
    console.error(`Error fetching posts for user ${userId}:`, error);
    throw new Error(`Failed to load posts for User ID ${userId}.`);
  }
};

// Fetch comments for a specific post
export const fetchPostComments = async (postId) => {
  try {
    const url = `https://jsonplaceholder.typicode.com/comments?postId=${postId}`;
    const response = await axios.get(url);
    return response.data;
  } catch (error) {
    console.error(`Error fetching comments for post ${postId}:`, error);
    throw new Error(`Failed to load comments for Post ID ${postId}.`);
  }
};
