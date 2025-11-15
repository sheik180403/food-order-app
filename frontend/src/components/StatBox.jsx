import React from "react";
// import SkeletonStats from './SkeletonStats'
import { Skeleton } from "./ui/skeleton";

function StatBox({ label, value, icon, color }) {
  function toTitleFormat(text) {
    return text
      ?.replace(/([A-Z])/g, " $1") // add space before uppercase
      ?.replace(/^./, (str) => str.toUpperCase()); // capitalize first letter
  }
  return (
    <div>
      {/* <SkeletonStats /> */}

      <div className=" bg-white rounded-xl px-5 py-5  shadow-md space-y-2 m-4">
        {value === undefined ? (
          <div className="flex flex-col  gap-y-5">
            <Skeleton className="w-15 h-15 rounded-full bg-gray-300" />
            <Skeleton className="h-5 w-15 bg-gray-200" />
            <Skeleton className="h-5 w-30 bg-gray-200" />
          </div>
        ) : (
          <div className=" space-y-3 my-2 ms-3">
            <div className="flex gap-3">
              {icon}
              <p className="text-gray-500 text-sm">{toTitleFormat(label)}</p>
            </div>

            <h2 className="text-xl font-medium mt-1">{value}</h2>
          </div>
        )}
      </div>
    </div>
  );
}

export default StatBox;
