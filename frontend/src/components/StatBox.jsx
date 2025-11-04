import React from "react";
// import SkeletonStats from './SkeletonStats'
import { Skeleton } from "./ui/skeleton";

function StatBox({ label, value, icon, color }) {
  return (
    <div>
      {/* <SkeletonStats /> */}

      <div className=" bg-white rounded-xl px-5 py-2  shadow-md space-y-2 m-4">
        {value === undefined ? (
          <div className="flex flex-col  gap-y-2">
            <Skeleton className="w-15 h-15 rounded-full bg-gray-300" />
            <Skeleton className="h-5 w-15 bg-gray-200" />
            <Skeleton className="h-5 w-30 bg-gray-200" />
          </div>
        ) : (
          <div className="flex flex-col  gap-y-2">
            <div className="flex justify-between items-center ">
              <div className={`${color} p-3.5 rounded-full text-white`}>
                {icon}
              </div>
            </div>
            <div className="px-2">
              <h2 className="text-xl font-bold">{value}</h2>
              <p className="text-sm text-gray-700">{label}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default StatBox;
