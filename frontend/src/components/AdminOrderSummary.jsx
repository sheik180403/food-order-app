const stats = [
  {
    label: "Total Products",
    value: 247,
    color: "bg-pink-400",
    icon: <TbCake  className="size-5"/>,
    percent: "21",
  },
  {
    label: "Low Stock Items",
    value: 23,
    color: "bg-orange-400",
    icon: <CiNoWaitingSign className="size-5"/>,
    percent: "21",
  },
  {
    label: "Categories",
    value: 186,
    color: "bg-green-400",
    icon: <GoFileDirectory className="size-5" />,
    percent: "21",
  },
  {
    label: "Total Revenue",
    value: "$18,547",
    color: "bg-blue-400",
    icon: <FiDollarSign className="size-5" />,
    percent: "21",
  },
];

import { GoFileDirectory } from "react-icons/go";
import { TbCake } from "react-icons/tb";
import { FiDollarSign } from "react-icons/fi";
import { CiNoWaitingSign } from "react-icons/ci";


export default function OrdersSummary() {
  return (
    <div className="grid grid-cols-4 gap-4 m-4">
      {stats.map((stat, i) => (
        <div
          key={i}
          className={`p-3 rounded-xl shadow-sm bg-white font-medium px-5 space-y-2`}
        >
          <div className="flex justify-between items-center ">
            <div className={`${stat.color} p-5 rounded-full text-white`}>
              {stat.icon}
            </div>
            <p>{stat.percent} %</p>
          </div>
          <div className="px-2">
            <h2 className="text-xl font-bold">{stat.value}</h2>
            <p className="text-sm text-gray-400">{stat.label}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
