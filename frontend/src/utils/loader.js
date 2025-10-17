import { redirect } from "react-router-dom";
import { isAuth } from "../features/auth-feat/authServices";

export const isLoggedIn = async () => {
  try {
    const auth = await isAuth();
    // console.log(auth);
    if (auth) {
      return redirect("/"); // only redirect if user is authenticated
    }
    return null; // proceed to login page
  } catch (err) {
    return null; // on error, stay on login page
  }
};

export const protectedAdminRoutes = async () => {
  try {
    const auth = await isAuth();
    return null;
  } catch (error) {
    return redirect("/auth");
  }
};
