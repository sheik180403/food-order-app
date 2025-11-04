import { useEffect, useState } from "react";
import StatBox from "../../components/StatBox";
import { getOrdersStats } from "./ordersServices";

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
  console.log(stats);
  return (
    <>
      <div className="grid grid-cols-4">
        <StatBox />
        <StatBox />
        <StatBox />
        <StatBox />
      </div>
    </>
  );
}
