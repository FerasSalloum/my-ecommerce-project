import React from "react";
import { formatMoney } from "../../utils/money";
import dayjs from "dayjs";
import axios from "axios";

const DeliveryOptions = ({ deliveryOptions, cartItem, loadeCart }) => {
  return (
    <div className="delivery-options">
      <div className="delivery-options-title">Choose a delivery option:</div>
      {deliveryOptions.map((deleveryOption) => {
        let priceString = "FREE shipping";

        if (deleveryOption.priceCents > 0) {
          priceString = `${formatMoney(deleveryOption.priceCents)} - shipping`;
        }
        const updateDeliveryOption = async () => {
          await axios.put(`/api/cart-items/${cartItem.productId}`, {
            deliveryOptionId: deleveryOption.id,
          });

          await loadeCart();
        };
        return (
          <div
            key={deleveryOption.id}
            className="delivery-option"
            onClick={updateDeliveryOption}
          >
            <input
              type="radio"
              checked={deleveryOption.id == cartItem.deliveryOptionId}
              onChange={() => {}}
              className="delivery-option-input"
              name={`delivery-option-${cartItem.productId}`}
            />
            <div>
              <div className="delivery-option-date">
                {dayjs(deleveryOption.estimatedDeliveryTimeMs).format(
                  "dddd , MMMM,DS",
                )}
              </div>
              <div className="delivery-option-price">{priceString}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default DeliveryOptions;
