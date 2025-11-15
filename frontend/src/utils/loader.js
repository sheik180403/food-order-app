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
    const res = await isAuth();

    // ✅ Check your backend response
    if (res.message === "Admin Not Authenticated") {
      return redirect("/auth");
    }

    // ✅ Allow access if everything’s fine
    return null;
  } catch (error) {
    console.warn("⚠️ Auth check failed:", error.message);

    // ❗If it's a network or server error — don't redirect
    if (
      error.message.includes("Failed to fetch") ||
      error.message.includes("NetworkError")
    ) {
      console.warn("⚠️ Server unreachable. Staying on page.");
      return null;
    }

    // Otherwise, redirect to login
    return redirect("/auth");
  }
};
