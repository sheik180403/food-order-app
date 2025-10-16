import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import LoginPage from "./pages/auth-page/LoginPage";

function App() {
  const router = createBrowserRouter([
    {
      path: "/auth",
      element: <LoginPage />,
    },
  ]);

  return <RouterProvider router={router} />;
}

export default App;
