import { MdDashboard, MdShoppingCart, MdSettings } from "react-icons/md";
import { FaBoxOpen, FaUsers } from "react-icons/fa";
import { RiCake3Line } from "react-icons/ri";

export default function Sidebar() {
  const menu = [
    { icon: <MdDashboard />, label: "Dashboard" },
    { icon: <MdShoppingCart />, label: "Orders", active: true },
    { icon: <FaBoxOpen />, label: "Products" },
    { icon: <FaUsers />, label: "Customers" },
    { icon: <MdSettings />, label: "Settings" },
  ];

  return (
    <div className="w-64 bg-white pt-24 shadow-md h-screen p-4 flex flex-col border-r-1 border-gray-200">
      <div className="flex items-center pl-3 gap-3 mb-7">
        <div className="p-2 rounded-full bg-gradient-to-r from-[#F59E0B] to-[#D97706] text-white">
          <RiCake3Line className="size-7" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-orange-600">Admin Panel</h2>
          <p className="text-gray-400 text-sm">Sweet Dream</p>
        </div>
      </div>
      <ul className="space-y-4">
        {menu.map((item, i) => (
          <li
            key={i}
            className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer ${
              item.active
                ? "bg-gradient-to-r from-[#F59E0B] to-[#D97706] text-white"
                : "hover:bg-gray-100"
            }`}
          >
            {item.icon}
            <span>{item.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
