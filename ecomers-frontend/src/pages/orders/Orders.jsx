import React, { useEffect, useState } from "react";
import "./Orders.css";
import Header from "../../components/Header.jsx";

import axios from "axios";
import OrdersGrid from "./OrdersGrid.jsx";
function Orders({ cart, loadeCart }) {
  const [orders, setOrders] = useState([]);
  useEffect(() => {
    const gitOrdersData = async () => {
      const response = await axios.get(" /api/orders?expand=products");
      setOrders(response.data);
    };
    gitOrdersData();
  }, []);
  return (
    <>
      <title>Orders</title>
      <link rel="icon" href="../../public/orders-favicon.png" />
      <Header cart={cart} />
      <div className="orders-page">
        <div className="page-title">Your Orders</div>
        <OrdersGrid orders={orders} loadeCart={loadeCart} />
      </div>
    </>
  );
}

export default Orders;
