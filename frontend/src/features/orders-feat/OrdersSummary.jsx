import { useEffect, useState } from "react";
import StatBox from "../../components/StatBox";
import { getOrdersStats } from "./ordersServices";
import { TbCake } from "react-icons/tb";
import { CiNoWaitingSign } from "react-icons/ci";
import { LuClock3 } from "react-icons/lu";
import { TiTick } from "react-icons/ti";
import { RiMoneyDollarCircleLine } from "react-icons/ri";

export function OrdersSummary() {
  const [stats, setStats] = useState([]);
  useEffect(() => {
    const getStats = async () => {
      try {
        const res = await getOrdersStats();
        const formatStats = Object.entries(res.data).map(([key, value]) => ({
          label: key,
          value,
        }));
        setStats(formatStats);
      } catch (error) {}
    };
    getStats();
  }, []);
  
  return (
    <>
      <div className="grid grid-cols-4">
        <StatBox
          label={stats[0]?.label}
          value={stats[0]?.value}
          color={"bg-pink-400"}
          icon={<TbCake className="size-5" />}
        />
        <StatBox
          label={stats[1]?.label}
          value={stats[1]?.value}
          color={"bg-green-400"}
          icon={<TiTick className="size-5" />}
        />
        <StatBox
          label={stats[2]?.label}
          value={stats[2]?.value}
          color={"bg-[#FB923C]"}
          icon={<LuClock3 className="size-5" />}
        />
        <StatBox
          label={stats[3]?.label}
          value={stats[3]?.value}
          icon={<RiMoneyDollarCircleLine className="size-5" />}
          color={"bg-blue-400"}
        />
      </div>
    </>
  );
}
