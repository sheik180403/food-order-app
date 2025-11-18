import { Outlet } from "react-router-dom";
import AdminNavbar from "../components/AdminNavBar";
import { useSelector } from "react-redux";

export default function AdminLayout() {
  const direction = useSelector((state) => state.direction.direction);
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b font-admin from-[#FFFDF8]/95 to-white">
      <AdminNavbar className="sticky top-0 z-20 w-full" />
      <div className="flex flex-1 overflow-hidden">
        <div className={`flex-1 overflow-y-auto  ${direction}`}>
          <Outlet />
        </div>
      </div>
    </div>
  );
}
