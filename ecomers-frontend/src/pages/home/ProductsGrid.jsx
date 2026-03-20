import React from "react";
import Product from "./Product";

const ProductsGrid = ({ products, loadeCart }) => {
  return (
    <div className="products-grid">
      {products.map((product) => {
        return (
          <Product key={product.id} product={product} loadeCart={loadeCart} />
        );
      })}
    </div>
  );
};

export default ProductsGrid;
