import { apiClient } from "../lib/app-axios";

export const addToCart = async (model) => {
  return (await apiClient.post("cart", model)).data;
};

export const getCartWithItems = async () => {
  return (await apiClient.get("cart")).data;
};
