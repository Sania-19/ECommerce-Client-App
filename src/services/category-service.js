import axios from "axios";
import { API_URL } from "../constants/app-urls";
import { apiClient } from "../lib/app-axios";

export async function getAllCategories() {
  //    const response = await fetch(`${API_URL}category`);
  //    const result = await response.json();
  //    return result;

  //   const response = await axios.get(`${API_URL}category`);
  //   return response.data;

  return (await apiClient.get("Categories")).data;
}

// Create Category
export const createCategory = async (categoryData) => {
  const data = JSON.stringify(categoryData);

  return (await apiClient.post("Categories", categoryData)).data;
};

// Get Category By Id
export const getCategoryById = async (catId) => {
  return await apiClient.get(`Categories/${catId}`);
};

// Get Active Categories
export const getActiveCategories = async () => {
  return (await apiClient.get(`Categories/active`)).data;
};

// Update Category
export const updateCategory = async (categoryData, catId) => {
  return await apiClient.put(`Categories/${catId}`, categoryData);
};

//Delete Category
export const deleteCategory = async (id) =>{
  return await apiClient.delete(`Categories/${id}`)
}

//Restore Category
export const restoreCategory = async(id) =>{
  return await apiClient.patch(`Categories/restore/${id}`)
}
