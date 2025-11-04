import { MdDashboard, MdShoppingCart, MdSettings } from "react-icons/md";
import { FaBoxOpen, FaUsers } from "react-icons/fa";
import { RiCake3Line } from "react-icons/ri";
import { NavLink } from "react-router-dom";
import { useState } from "react";
import { RxCross1 } from "react-icons/rx";
import { CiMenuBurger } from "react-icons/ci";

export default function AdminSideBar() {
  const menu = [
    { icon: <MdDashboard />, label: "Dashboard", path: "/admin" },
    { icon: <MdShoppingCart />, label: "Orders", path: "orders" },
    { icon: <FaBoxOpen />, label: "Products", path: "product" },
    { icon: <MdSettings />, label: "Settings", path: "settings" },
  ];
    const [isOpen, setIsOpen] = useState(true);
  return (
    <div className="">
      {/* <button className='m-4 md:hidden' onClick={()=>setIsOpen(true)}>
        <CiMenuBurger className='size-6'/>
      </button> */}
    <div className={`${isOpen ? "left-0 w-64": "-left-64"} md:relative bg-white  shadow-md h-screen p-4 flex flex-col border-r-1 border-gray-200`}>
      <div className="flex items-center pl-3 gap-3 mb-7">
        <div className="p-2 rounded-full bg-gradient-to-r from-[#F59E0B] to-[#D97706] text-white hidden md:block">
          <RiCake3Line className="size-6" />
        </div>
        <button onClick={()=>setIsOpen(false)} ><RxCross1 className="size-7 block md:hidden "/></button>
        <div>
          <h2 className="text-lg font-bold text-orange-600 Pacifico">Admin Panel</h2>
          <p className="text-gray-400 text-sm">Sweet Dream</p>
        </div>
      </div>
      <ul className="space-y-4">
        {menu.map((item, i) => (
          <NavLink
            key={i}
            // className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer ${
            //   item.active
            //     ? "bg-gradient-to-r from-[#F59E0B] to-[#D97706] text-white"
            //     : "hover:bg-gray-100"
            // }`}
            to={item.path}
            end={item.path === "/admin"}
            className={({ isActive }) =>
              `flex items-center gap-3 p-2 rounded-lg cursor-pointer ${
                isActive
                  ? "bg-gradient-to-r from-[#F59E0B] to-[#D97706] text-white"
                  : "hover:bg-gray-100"
              }`
            }
          >
            {item.icon}
            <span>{item.label}</span>
          </NavLink>
        ))}
      </ul>
    </div>
    </div>
  );
}
