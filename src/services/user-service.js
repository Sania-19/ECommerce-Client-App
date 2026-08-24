import { apiClient } from "../lib/app-axios";

export const getUsersByRoles = async (userRoles) => {
  const params = new URLSearchParams();
  userRoles.forEach((userRole) => {
    params.append("userRoles", userRole);
  });

  return await apiClient.get(`users/by-roles?${params.toString()}`);
};

export const updateUserStatus = async (userStatus, id) => {
  return await apiClient.patch(`users/status/${id}`, userStatus);
};

export const updateUser = async (model, id) => {
  return await apiClient.put(`users/${id}`, model);
};

export const getUserById = async (id) => {
  return await apiClient.get(`users/${id}`);
};
