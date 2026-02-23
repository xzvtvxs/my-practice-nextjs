import {
  LoginBody,
  LoginResponse,
  RegisterBody,
  RegisterResponse,
} from "@/types/austhTypes";
import { serverApi } from "./serverConfig";

export const register = async (userValue: RegisterBody) => {
  const result = await serverApi.post<RegisterResponse>(
    "/auth/register",
    userValue,
  );

  return result.data;
};

export const login = async (userValue: LoginBody) => {
  const result = await serverApi.post<LoginResponse>("/auth/login", userValue);

  return result.data;
};
