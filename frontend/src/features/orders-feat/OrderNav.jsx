import { RiDownloadLine } from "react-icons/ri";
import { VscBell } from "react-icons/vsc";

export default function OrderNav() {
  return (
    <>
      <div className="bg-white flex items-center justify-between p-5 border-b-1 border-gray-200">
        <div className="space-y-2">
          <h1 className="text-2xl font-extrabold">Orders Management</h1>
          <p className="text-sm text-gray-500">
            Manage all bakery orders,tract status, and handle deliveries
            efficiently
          </p>
        </div>
        <div className="flex items-center gap-5">
          <div className="flex items-center">
            <VscBell className="size-6" />
            <span className="text-white text-xs bg-orange-500 px-1.5 py-0.5 rounded-full relative bottom-3 right-1">
              5
            </span>
          </div>
          <div className="flex items-center gap-2 bg-gray-300 text-sm px-3 py-2 rounded-3xl">
            <RiDownloadLine /> Export
          </div>
        </div>
      </div>
    </>
  );
}
