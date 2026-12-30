import api from "../api/axios";

// GET all users
export const getUsers = async () => {
  const response = await api.get("/users");
  return response.data;
};

// GET userByID
export const getUserById = async (id) => {
  const response = await api.get(`/users/${id}`);
  return response.data;
};

// UPDATE
export async function updateUser(id, userData) {
  const response = await api.put(`/users/${id}`, userData);
  return response.data;
}

// POST
export const createUser = async (data) => {
  const users = await getUsers();
  const newId = Math.max(...users.map((user) => Number(user.id)), 0) + 1;
  console.log(newId);
  const response = await api.post("/users", {
    ...data,
    id: newId,
  });
  return response.data;
};

// DELETE
export const deleteUser = async (id) => {
  const response = await api.delete(`/users/${id}`);
  return response.data;
};
