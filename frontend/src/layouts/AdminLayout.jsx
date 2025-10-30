import { Outlet } from "react-router-dom";
import AdminNavbar from "../components/AdminNavBar";
import Sidebar from "../components/AdminSideBar";

export default function AdminLayout() {
  return (
    <>
      <AdminNavbar />
      <Sidebar />
      <Outlet />
    </>
  );
}
