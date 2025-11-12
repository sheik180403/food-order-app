import React, { useEffect, useRef, useState } from "react";
import Pagination from "./Pagination";
import { getAllOrders, searchOrders } from "./ordersServices";
import { Skeleton } from "../../components/ui/skeleton";
import OrderSearch from "./OrderSerach";
import Dialog from "../../components/Dialog";
import OrderDetails from "./Order-Details";
const OrdersLists = ({ PageReload }) => {
  const [list, setList] = useState({
    currentPage: 1,
    totalPages: 0,
    totalItems: 0,
  });

  const dialog = useRef();

  const [status, setStatus] = useState("all");
  const [listData, setListData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [searchData, setSearchData] = useState([]);
  const [selected, setSelected] = useState({});
  const [reload, setReload] = useState(false);

  const tabs = [
    "All",
    "Pending",
    "Confirmed",
    "Preparing",
    "Delivered",
    "cancelled",
  ];

  // console.log(status);
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [list.currentPage]);

  // 🧠 Fetch Orders
  const fetchData = async (page = 1, selectedStatus = status) => {
    try {
      setLoading(true);
      const res = await getAllOrders(page, selectedStatus);
      if (res.data.success) {
        setListData(res.data.data);
        setList({
          currentPage: res.data.currentPage,
          totalPages: res.data.totalPages,
          totalItems: res.data.totalOrders,
        });
      }
    } catch (error) {
      console.error("Error fetching orders:", error);
    } finally {
      setLoading(false);
    }
  };

  const reRenderTrigger = () => {
    PageReload((prev) => !prev);
    setReload((prev) => !prev);
  };

  const searchOrder = async (search) => {
    try {
      const res = await searchOrders(search);
      setSearchData(res.data);
    } catch (error) {}
  };

  useEffect(() => {
    searchOrder(query);
  }, [query]);

  useEffect(() => {
    fetchData(list.currentPage, status);
  }, [status, list.currentPage, reload]);

  // 🧭 Change Page
  const handlePageChange = (newPage) => {
    setList((prev) => ({ ...prev, currentPage: newPage }));
  };

  function capitalizeFirstLetter(str) {
    if (!str) return "";
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  // 🎨 Status Color Helper
  const getStatusColor = (status) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-700";
      case "confirmed":
        return "bg-blue-100 text-blue-700";
      case "preparing":
        return "bg-purple-100 text-purple-700";
      case "delivered":
        return "bg-green-100 text-green-700";
      case "cancelled":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const dialogOpen = () => {
    dialog.current.open();
  };

  const dialogClose = () => {
    dialog.current.close();
  };

  const searchSelect = (order) => {
    setSelected(order);
    dialogOpen();
  };

  // console.log(selected);

  return (
    <main className="p-6">
      <Dialog ref={dialog}>
        <OrderDetails
          reload={reRenderTrigger}
          orderid={selected}
          onClose={dialogClose}
        />
      </Dialog>
      <div className="bg-white rounded-xl mt-8 shadow-sm overflow-hidden">
        <div className="flex justify-between p-7">
          <h1 className="text-4xl">{`${capitalizeFirstLetter(
            status
          )} Orders`}</h1>
          <OrderSearch
            orders={searchData}
            onSelect={searchSelect}
            query={query}
            changeQuery={setQuery}
          />
        </div>
        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-3 px-6 py-4 border-b  items-center">
          {tabs.map((tab, i) => {
            const normalized = tab.toLowerCase();

            const isActive =
              (normalized === "all" && status === "all") ||
              status === normalized;

            return (
              <button
                key={i}
                onClick={() => {
                  const newStatus = normalized === "all" ? "all" : normalized;
                  setStatus(newStatus);
                  setList((prev) => ({ ...prev, currentPage: 1 }));
                }}
                className={`px-4 cursor-pointer py-1.5 rounded-md text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? "bg-[#7B3F00] text-white"
                    : "text-gray-600 border hover:bg-gray-100"
                }`}
              >
                {tab}
              </button>
            );
          })}

          <div className="flex-1"></div>
        </div>

        {/* Table or Loader */}
        <div className="overflow-hidden transition-all duration-500 ease-in-out">
          {loading ? (
            <table className="w-full">
              <tbody>
                <tr>
                  <td colSpan="6" className="p-0">
                    <div className="w-full animate-fade-in border-t">
                      {Array.from({ length: 10 }).map((_, i) => (
                        <div
                          key={i}
                          className="grid grid-cols-6 gap-4 items-center py-3 px-6 border-t"
                        >
                          <Skeleton className="h-4 w-20" />
                          <div className="flex flex-col">
                            <Skeleton className="h-4 w-28 mb-2" />
                            <Skeleton className="h-3 w-16" />
                          </div>
                          <Skeleton className="h-5 w-16 rounded-full" />
                          <Skeleton className="h-4 w-14" />
                          <Skeleton className="h-4 w-20" />
                          <Skeleton className="h-4 w-24" />
                        </div>
                      ))}
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          ) : listData.length === 0 ? (
            <div className="p-8 text-center min-w-[600px] text-gray-500 transition-opacity duration-300">
              No orders found.
            </div>
          ) : (
            <table className="hidden md:table w-full text-left min-w-[600px]">
              <thead className="bg-gray-50 text-gray-600 text-sm">
                <tr>
                  <th className="py-3 px-6">ID</th>
                  <th className="py-3 px-6">Customer</th>
                  <th className="py-3 px-6">Status</th>
                  <th className="py-3 px-6">Total</th>
                  <th className="py-3 px-6">Date</th>
                  <th className="py-3 px-6">Action</th>
                </tr>
              </thead>
              <tbody className="text-gray-700 text-sm">
                {listData.map((order, i) => (
                  <tr
                    onClick={() => searchSelect(order._id)}
                    key={order._id || i}
                    className="border-t hover:bg-gray-50 opacity-0 animate-fade-in"
                    style={{ animationDelay: `${i * 0.05}s` }} // staggered effect
                  >
                    <td className="py-3 px-6 font-mono">{order.orderId}</td>
                    <td className="py-3 px-6">
                      {order.customer?.name}
                      <br />
                      <span className="text-gray-500 text-xs">
                        {order.customer?.phone}
                      </span>
                    </td>
                    <td className="py-3 px-6">
                      <span
                        className={`${getStatusColor(
                          order.status
                        )} px-3 py-1 text-xs rounded-full`}
                      >
                        {order?.status}
                      </span>
                    </td>
                    <td className="py-3 px-6">${order.item?.totalPrice}</td>
                    <td className="py-3 px-6">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </td>
                    <td className="py-3 px-6 text-[#7B3F00] font-medium cursor-pointer">
                      View Details
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Pagination */}
        {!loading && list.totalItems > 0 && (
          <Pagination
            currentPage={list.currentPage}
            itemsPerPage={10}
            totalItems={list.totalItems}
            onPageChange={handlePageChange}
          />
        )}
      </div>
    </main>
  );
};

export default OrdersLists;
