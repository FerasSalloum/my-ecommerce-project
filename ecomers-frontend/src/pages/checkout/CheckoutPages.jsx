import axios from "axios";
import React, { useEffect, useState } from "react";
import "./CheckoutPages.css";
import CheckoutHeader from "./CheckoutHeader.jsx";
import OrderSummary from "./OrderSummary.jsx";
import PaymentSummary from "./PaymentSummary.jsx";

const CheckoutPages = ({ cart, loadeCart }) => {
  const [deliveryOptions, setDeliveryOptions] = useState([]);
  const [paymentSummary, setPaymentSummary] = useState(null);
  useEffect(() => {
    const gitOrdersData = async () => {
      const responseDelivery = await axios.get(
        "/api/delivery-options?expand=estimatedDeliveryTime",
      );
      setDeliveryOptions(responseDelivery.data);
    };
    gitOrdersData();
  }, []);
  useEffect(() => {
    const gitOrdersData = async () => {
      const responsePaymentSummary = await axios.get("/api/payment-summary");
      setPaymentSummary(responsePaymentSummary.data);
    };
    gitOrdersData();
  }, [cart]);
  return (
    <>
      <title>Checkout</title>
      <link rel="icon" href="../../../public/cart-favicon.png" />
      <CheckoutHeader cart={cart} />
      <div className="checkout-page">
        <div className="page-title">Review your order</div>
        <div className="checkout-grid">
          <OrderSummary
            deliveryOptions={deliveryOptions}
            cart={cart}
            loadeCart={loadeCart}
          />
          <PaymentSummary
            paymentSummary={paymentSummary}
            loadeCart={loadeCart}
          />
        </div>
      </div>
    </>
  );
};

export default CheckoutPages;
