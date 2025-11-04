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
import StatBox from "../../components/StatBox";
import { use, useEffect, useState } from "react";
import { getProductStats } from "./productServices";


export default function ProductStats() {

  const [stats,setStats]=useState({})

useEffect(()=>{

  const fetchData= async()=>{
    const data=await getProductStats()
    setStats(data)
  }
  fetchData()
},[])

console.log(stats)

  return (
    <div className="grid grid-cols-4 gap-4 m-4 overflow-x-hidden">
      <StatBox label={stats?.label} value={stats?.totalProducts} color={"bg-pink-400"} icon={<TbCake  className="size-5"/>}/>
      <StatBox/>
      <StatBox/>
      <StatBox/>
    </div>
  );
}
