import api from "../api/axios";

// GET all comments
export const getComments = async () => {
  const response = await api.get("/comments");
  return response.data;
};

// GET commentByPostId
export const getCommentsByPostId = async (postId) => {
  const response = await api.get(`/comments?postId=${postId}`);
  return response.data;
};
