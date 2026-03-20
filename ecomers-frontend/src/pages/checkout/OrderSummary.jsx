import React from "react";
import dayjs from "dayjs";
import DeliveryOptions from "./DeliveryOptions";
import CartItemDetails from "./CartItemDetails";

const OrderSummary = ({ deliveryOptions, cart, loadeCart }) => {
  return (
    <div className="order-summary">
      {deliveryOptions.length > 0 &&
        cart.map((cartItem) => {
          const selectedDeliveryOption = deliveryOptions.find(
            (deliveryOption) => {
              return deliveryOption.id === cartItem.deliveryOptionId;
            },
          );
          return (
            <div key={cartItem.productId} className="cart-item-container">
              <div className="delivery-date">
                {dayjs(selectedDeliveryOption.estimatedDeliveryTimeMs).format(
                  "dddd, MMMM D",
                )}
              </div>

              <div className="cart-item-details-grid">
                <CartItemDetails cartItem={cartItem} loadeCart={loadeCart} />
                <DeliveryOptions
                  deliveryOptions={deliveryOptions}
                  cartItem={cartItem}
                  loadeCart={loadeCart}
                />
              </div>
            </div>
          );
        })}
    </div>
  );
};

export default OrderSummary;
