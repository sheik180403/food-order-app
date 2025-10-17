import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import LoginPage from "./pages/auth-page/LoginPage";
import { isLoggedIn, protectedAdminRoutes } from "./utils/loader";

function App() {
  const router = createBrowserRouter([
    {
      path: "/auth",
      loader: isLoggedIn,
      element: <LoginPage />,
    },
    {
      path: "/",
      loader: protectedAdminRoutes,
      element: <p>welcome to dashboard....</p>,
    },
  ]);

  return <RouterProvider router={router} />;
}

export default App;
