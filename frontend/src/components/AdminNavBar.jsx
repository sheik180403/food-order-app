import React from "react";
import { TbWorld } from "react-icons/tb";
import { GoPerson } from "react-icons/go";

function AdminNavbar() {
  return (
    <div className="z-3 bg-white sticky top-0 w-full flex items-center justify-between py-5 px-30 border-b-1 border-gray-200">
      <h1 className="font-bold text-amber-700 font-serif text-2xl Pacifico">
        Cake Builder
      </h1>
      <div className="flex gap-5">
        <h1 className="flex items-center gap-2 text-yellow-700 font-semibold">
          <TbWorld /> EN
        </h1>
        {/* <button className="bg-gradient-to-r from-[#F59E0B] to-[#D97706] hover:scale-105 text-white px-5 py-2 rounded-xl flex items-center gap-2 font-semibold transition-all duration-400">
          <GoPerson className="size-5" /> Account
        </button> */}
      </div>
    </div>
  );
}

export default AdminNavbar;
