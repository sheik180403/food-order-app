import { Outlet } from "react-router-dom";
import AdminNavbar from "../components/AdminNavBar";
import AdminSideBar from "../components/AdminSideBar";


export default function AdminLayout() {
  return (
   <div className="flex flex-col min-h-screen bg-gradient-to-b from-pink-100 to-white">
        <AdminNavbar className="sticky top-0 z-20 w-full" />
        <div className="flex flex-1 overflow-hidden">
          <div className="w-64 flex-shrink-0 h-[calc(100vh-81px)]">
            <AdminSideBar/>
          </div>
          <div className="flex-1 overflow-y-auto">
            <Outlet />
          </div>
        </div>
      </div>
  );
}
