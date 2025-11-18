import { useState, useTransition } from "react";
import { BsBoxSeam } from "react-icons/bs";
import { FiSettings } from "react-icons/fi";
import OrdersHome from "../orders-page/OrdersHome";
import { useTranslation } from "react-i18next";
import AdminSetting from "../admin-settting/AdminSetting";


export default function AdminPanel() {
  const [current, setCurrent] = useState("Orders");

  const { t, i18n } = useTranslation();

  const onChange = (field) => {
    setCurrent(field);
  };

  return (
    <>
      <div className="max-w-[1400px] mx-auto">
        <header className="mx-auto mt-10 flex flex-col">
          <h1 className="text-[1.5rem] font-bold">{t("admin_heading")}</h1>
          <p className="text-gray-600 mb-6">{t("Order_management")}</p>

          <nav className="flex gap-5 border-b-[1.5px] border-gray-300 mb-8">
            <div
              className={`flex px-5 ${
                current == "Orders"
                  ? "border-b-[#8b4513] "
                  : "border-b-transparent"
              } border-b-2  items-center gap-2`}
            >
              <BsBoxSeam className="text-[#8b4513] " />
              <button
                onClick={() => onChange("Orders")}
                className={` cursor-pointer text-base py-3 border-b-2  border-transparent hover:text-[#8b4513] ${
                  current == "Orders" ? "text-[#8b4513]" : "text-gray-600"
                }  transition`}
              >
                {t("Orders")}
              </button>
            </div>

            <div
              className={`flex px-5 ${
                current == "Settings"
                  ? "border-b-[#8b4513]"
                  : "border-b-transparent"
              } border-b-2  items-center gap-2`}
            >
              <FiSettings className="text-[#8b4513] " />
              <button
                onClick={() => onChange("Settings")}
                className={`cursor-pointer text-base py-3 border-b-2  border-transparent hover:text-[#8b4513] ${
                  current == "Settings" ? "text-[#8b4513]" : "text-gray-600"
                }  transition`}
              >
                {t("Settings")}
              </button>
            </div>
          </nav>
        </header>
        {current === "Orders" && <OrdersHome />}
         {current === "Settings" && <AdminSetting />}
      </div>
    </>
  );
}
