import { apiClient } from "../lib/app-axios";

export const getProductDetailsByPdId = async (pdid)=>{
    return (await apiClient.get(`productDetails/product-detail-id/${pdid}`)).data;
}