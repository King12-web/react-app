import { jwtDecode } from "jwt-decode";
import Cookies from "universal-cookie";

const cookies = new Cookies();

// The API's token lives in a cookie that expires when the token does
export const saveToken = (token) => {
  const { exp } = jwtDecode(token);
  cookies.set("token", token, { path: "/", expires: new Date(exp * 1000) });
};

export const getToken = () => cookies.get("token");

export const clearToken = () => cookies.remove("token", { path: "/" });
