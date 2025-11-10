// import OrderNav from "../../features/orders-feat/OrderNav";
import { OrdersSummary } from "../../features/orders-feat/OrdersSummary";
import OrdersLists from "../../features/orders-feat/OrdersLists";

export default function OrdersHome() {
  return (
    <>
      <OrdersSummary />
      <OrdersLists />
    </>
  );
}
