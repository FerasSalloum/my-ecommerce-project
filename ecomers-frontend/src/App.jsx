import React, { useEffect, useState } from "react";
import HomePage from "./pages/home/HomePage.jsx";
import CheckoutPages from "./pages/checkout/CheckoutPages.jsx";
import Orders from "./pages/orders/Orders.jsx";
import Tracking from "./pages/Tracking.jsx";
import { Routes, Route } from "react-router";
import NotFoundPage from "./pages/NotFound.jsx";
import axios from "axios";

const App = () => {
  window.axios = axios;
  const [cart, setCart] = useState([]);
  const loadeCart = async () => {
    const response = await axios.get("/api/cart-items?expand=product");
    setCart(response.data);
  };
  useEffect(() => {
    loadeCart();
  }, []);
  return (
    <Routes>
      <Route
        index
        element={
          <HomePage cart={cart} setCart={setCart} loadeCart={loadeCart} />
        }
      />
      <Route
        path="/checkout"
        element={
          <CheckoutPages cart={cart} setCart={setCart} loadeCart={loadeCart} />
        }
      />
      <Route
        path="/Orders"
        element={<Orders cart={cart} loadeCart={loadeCart} />}
      />
      <Route
        path="tracking/:orderId/:productId"
        element={<Tracking cart={cart} />}
      />
      <Route path="*" element={<NotFoundPage cart={cart} />} />
    </Routes>
  );
};

export default App;
