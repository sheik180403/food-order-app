// import OrderNav from "../../features/orders-feat/OrderNav";
import { OrdersSummary } from "../../features/orders-feat/OrdersSummary";
import OrdersLists from "../../features/orders-feat/OrdersLists";
import { useState } from "react";

export default function OrdersHome() {
  const [reload, setReload] = useState(false);
  return (
    <>
      <OrdersSummary reload={reload} />
      <OrdersLists PageReload={setReload} />
    </>
  );
}
