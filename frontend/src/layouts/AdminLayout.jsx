import { Outlet } from "react-router-dom";
import AdminNavbar from "../components/AdminNavBar";
import Sidebar from "../components/AdminSideBar";

export default function AdminLayout() {
  return (
    <>
      <div className="flex min-h-screen">
        <Sidebar />
        <div className="flex flex-1 flex-col">
          <AdminNavbar />
          <Outlet />
        </div>
      </div>
    </>
  );
}
