import api from "../api/axios";

// GET all posts
export const getPosts = async () => {
  const response = await api.get("/posts");
  return response.data;
};
