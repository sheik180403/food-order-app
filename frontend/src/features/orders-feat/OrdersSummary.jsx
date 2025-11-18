import { useEffect, useState } from "react";
import StatBox from "../../components/StatBox";
import { getOrdersStats } from "./ordersServices";
import { TbCake } from "react-icons/tb";
import { CiNoWaitingSign } from "react-icons/ci";
import { LuClock3 } from "react-icons/lu";
import { TiTick } from "react-icons/ti";
import { RiMoneyDollarCircleLine } from "react-icons/ri";
import { SlGraph } from "react-icons/sl";
import { BsBoxSeam } from "react-icons/bs";
import { FiSettings } from "react-icons/fi";
import { FaRegClock } from "react-icons/fa6";
import { GiCancel } from "react-icons/gi";
import { MdOutlineAttachMoney } from "react-icons/md";
import { useTranslation } from "react-i18next";

export function OrdersSummary({ reload }) {
  const [stats, setStats] = useState([]);
  const { t, i18n } = useTranslation();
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
  }, [reload]);

  return (
    <>
      <div className="max-w-full mx-auto">
        <div className="grid  md:grid-cols-5">
          <StatBox
            label={t("Total_Orders")}
            value={stats[0]?.value}
            color={"bg-pink-400"}
            icon={<SlGraph color="brown" size={24} />}
          />
          <StatBox
            label={t("Delivered_Orders")}
            value={stats[1]?.value}
            color={"bg-green-400"}
            icon={<BsBoxSeam className="" size={20} />}
          />
          <StatBox
            label={t("In_Progress_Orders")}
            value={stats[2]?.value}
            color={"bg-[#FB923C]"}
            icon={<FaRegClock className="text-yellow-500" size={20} />}
          />
          <StatBox
            label={t("Cancelled_Orders")}
            value={stats[3]?.value}
            icon={<GiCancel className="text-red-600" size={20} />}
            color={"bg-blue-400"}
          />
          <StatBox
            label={t("Total_Revenue")}
            value={stats[4] && "$" + stats[4]?.value}
            icon={<MdOutlineAttachMoney className="text-green-500" size={20} />}
            color={"bg-blue-400"}
          />
        </div>
      </div>
    </>
  );
}
