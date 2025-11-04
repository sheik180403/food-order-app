import { createBrowserRouter, RouterProvider } from "react-router-dom";
import LoginPage from "./pages/auth-page/LoginPage";
import { isLoggedIn } from "./utils/loader";
import AdminLayout from "./layouts/AdminLayout";
import OrdersHome from "./pages/orders-page/OrdersHome";
import ProductHome from "./pages/product-page/ProductHome";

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
          element: <ProductHome/>,
        },
        {
          path: "orders",
          element: <OrdersHome />,
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
}

export default App;
