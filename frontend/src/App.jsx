import { createBrowserRouter, RouterProvider } from "react-router-dom";
import LoginPage from "./pages/auth-page/LoginPage";
import { isLoggedIn, protectedAdminRoutes } from "./utils/loader";
import AdminLayout from "./layouts/AdminLayout";
import AdminPanel from "./pages/admin-page/AdminPanel";
import CustomerLayout from "./layouts/CustomerLayout";
import CakeOrderPage from "./pages/customer-page/CakeOrderPage";
import OrderConfirmation from "./pages/customer-page/OrderConfirmation";
import TrackOrder from "./pages/customer-page/TrackOrder";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <CustomerLayout />,
      children: [
        { index: true, element: <CakeOrderPage /> },
        {
          path: "confirm",
          element: <OrderConfirmation />,
        },
        {
          path: "trackOrder",
          element: <TrackOrder />,
        },
        {
          path: "auth",
          loader: isLoggedIn,
          element: <LoginPage />,
        },
        {
          path: "admin",
          loader: protectedAdminRoutes,
          element: <AdminLayout />,
          children: [
            {
              index: true,
              element: <AdminPanel />,
            },
          ],
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
}

export default App;
