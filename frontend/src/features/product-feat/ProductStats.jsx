

import { GoFileDirectory } from "react-icons/go";
import { TbCake } from "react-icons/tb";
import { FiDollarSign } from "react-icons/fi";
import { CiNoWaitingSign } from "react-icons/ci";
import StatBox from "../../components/StatBox";
import { useEffect, useState } from "react";
import { getProductStats } from "./productServices";
import InputFilter from "../../components/InputFilter";
import SearchBar from "../../components/SearchBar";

export default function ProductStats() {
  const [stats, setStats] = useState([]);

   useEffect(() => {
      const getStats = async () => {
        try {
          const res = await getProductStats();
          const formatStats = Object.entries(res.data).map(([key, value]) => ({
            label: key,
            value,
          }));
          setStats(formatStats);
        } catch (error) {}
      };
      getStats();
    }, []);

  console.log(stats);

  return (
    <div className="grid grid-cols-4 gap-4 m-4 overflow-x-hidden">
      <StatBox
        label={stats[0]?.label}
        value={stats[0]?.value}
        color={"bg-gradient-to-r from-pink-500 to-pink-300"}
        icon={<TbCake className="size-5" />}
      />
      <StatBox
        label={stats[1]?.label}
        value={stats[1]?.value}
        color={"bg-gradient-to-r from-orange-500 to-orange-300"}
        icon={<CiNoWaitingSign className="size-5" />}
      />
      <StatBox
        label={stats[2]?.label}
        value={stats[2]?.value}
        color={"bg-gradient-to-r from-purple-500 to-purple-400"}
        icon={<GoFileDirectory className="size-5" />}
      />
      <StatBox
        label={stats[3]?.label}
        value={stats[3]?.value}
        color={"bg-gradient-to-r from-blue-500 to-blue-400"}
        icon={<FiDollarSign className="size-5" />}
      />
    </div>
  );
}
