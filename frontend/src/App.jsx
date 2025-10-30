import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import LoginPage from "./pages/auth-page/LoginPage";
import { isLoggedIn, protectedAdminRoutes } from "./utils/loader";
import AdminLayout from "./layouts/AdminLayout";

function App() {
  const router = createBrowserRouter([
    {
      path: "/auth",
      loader: isLoggedIn,
      element: <LoginPage />,
    },
    {
      path: "/admin",
      // loader: protectedAdminRoutes,
      element: <AdminLayout />,
      children: [
        {
          path: "product",
          element: <p>welcome to product page</p>,
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
}

export default App;
