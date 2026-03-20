import axios from "axios";
import React, { useEffect, useState } from "react";
import Header from "../../components/Header.jsx";
import "./HomePage.css";
import ProductsGrid from "./ProductsGrid.jsx";
import { useSearchParams } from "react-router";
const HomePage = ({ cart, loadeCart }) => {
  const [products, setProducts] = useState([]);
  const [searchParams] = useSearchParams();
  const search = searchParams.get("search");
  useEffect(() => {
    const gitHomeData = async () => {
      const urlPath = search
        ? `/api/products?search=${search}`
        : "/api/products";
      const response = await axios.get(urlPath);
      setProducts(response.data);
    };
    gitHomeData();
  }, [search]);
  return (
    <>
      <title>Ecomemrece Project</title>
      <link rel="icon" href="../../../public/home-favicon.png" />
      <Header cart={cart} />
      <div className="home-page">
        <ProductsGrid products={products} loadeCart={loadeCart} />
      </div>
    </>
  );
};

export default HomePage;
