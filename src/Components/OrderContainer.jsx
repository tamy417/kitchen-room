import React, { use, useState } from "react";
import States from "./States";
import OrderCard from "./Cards/OrderCard";
import CookingCard from "./CookingCard";
import { toast } from "react-toastify";
import ServeCard from "./ServeCard";

const OrderContainer = ({ orderPromise }) => {
  const data = use(orderPromise);
  const [orders, setOrders] = useState(data);

  const [cookingItems, setCookingItems] = useState([]);
  const [readyItems, setReadyItems] = useState([]);
  const handleOrder = (order) => {
    const isExist = cookingItems.find((item) => item.id === order.id);
    if (isExist) {
      toast.error("This order is already in cooking list");
      return;
    }
    const newCookingItems = [...cookingItems, order];
    setCookingItems(newCookingItems);
  };

  const handleCooking = (order) => {
    order.cookedAt = new Date().toLocaleTimeString();
    const newReadyItems = [...readyItems, order];
    setReadyItems(newReadyItems);
    const remaining = cookingItems.filter((item) => item.id !== order.id);
    setCookingItems(remaining);
    toast("Order is ready to serve");
    const remainingOrders = orders.filter((item) => item.id !== order.id);
    setOrders(remainingOrders);
  };

  return (
    <div>
      <States
        readyTotal={readyItems.length}
        cookingTotal={cookingItems.length}
        orderTotal={orders.length}
      ></States>
      <section className="w-11/12 mx-auto py-8 grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7">
          <h1 className="text-3xl font-bold">Current Orders</h1>
          {orders.map((order) => (
            <OrderCard
              handleOrder={handleOrder}
              key={order.id}
              order={order}
            ></OrderCard>
          ))}
        </div>
        <div className="lg:col-span-5 space-y-10">
          <h1 className="text-3xl font-bold">Cooking Now</h1>
          <div className="shadow p-10 space-y-5 rounded-2xl">
            {cookingItems.map((order) => (
              <CookingCard
                handleCooking={handleCooking}
                order={order}
              ></CookingCard>
            ))}
          </div>

          <h1 className="text-3xl font-bold">Order Ready</h1>
          <div className="shadow p-10 space-y-5 rounded-2xl">
            {readyItems.map((order) => (
              <ServeCard key={order.id} order={order}></ServeCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default OrderContainer;
