import dayjs from "dayjs";
import React, { Fragment } from "react";
import buyAgain from "../../assets/icons/buy-again.png";
import axios from "axios";
const OrderDetailsGrid = ({ order, loadeCart }) => {
  return (
    <>
      <div className="order-details-grid">
        {order.products.map((orderProduct) => {
          return (
            <Fragment key={orderProduct.productId}>
              <div className="product-image-container">
                <img src={orderProduct.product.image} />
              </div>

              <div className="product-details">
                <div className="product-name">{orderProduct.product.name}</div>
                <div className="product-delivery-date">
                  {dayjs(orderProduct.estimatedDeliveryTimeMs).format("MMMM D")}
                </div>
                <div className="product-quantity">
                  Quantity: {orderProduct.quantity}
                </div>
                <button
                  className="buy-again-button button-primary"
                  onClick={async () => {
                    console.log({
                      productId: orderProduct.product.id,
                      quantity: orderProduct.quantity,
                    });

                    await axios.post("/api/cart-items", {
                      productId: orderProduct.product.id,
                      quantity: orderProduct.quantity,
                    });
                    await loadeCart();
                  }}
                >
                  <img className="buy-again-icon" src={buyAgain} />
                  <span className="buy-again-message">Add to Cart</span>
                </button>
              </div>

              <div className="product-actions">
                <a href={`/tracking/${order.id}/${orderProduct.product.id}`}>
                  <button className="track-package-button button-secondary">
                    Track package
                  </button>
                </a>
              </div>
            </Fragment>
          );
        })}
      </div>
    </>
  );
};

export default OrderDetailsGrid;
