import { data } from "react-router";
import { appRoutes } from "../constants/app-routes";
import { apiClient } from "../lib/app-axios";

export const login = async (model) => {
  const data = JSON.stringify(model);
  return await apiClient.post(
    appRoutes.auth.login,
    data,
    // ,{
    // headers:{
    //     "Content-Type":"application/json"
    // }
    //  }
  );
};

export const testService = async () => {
  return await apiClient.get("users");
};

export const signUp = async (model) => {
  const data = JSON.stringify(model);
  return await apiClient.post(appRoutes.auth.signup, data);
};

export const createAdmin = async(model) =>{
  return await apiClient.post(appRoutes.auth.createAdmin,model)
}
