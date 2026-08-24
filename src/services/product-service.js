import { apiClient } from "../lib/app-axios"

export const getProductsByCatId = async (catId)=>{
    return (await apiClient.get(`products/${catId}`)).data;
}

export const createProduct = async (model) =>{
    return await apiClient.post(`products`, model)
}

export const getAllProducts = async () =>{
    return await apiClient.get(`products`);
}

export const deleteProduct =async (id) => {
    return await apiClient.delete(`products/${id}`);
}