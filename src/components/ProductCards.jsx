import React from "react";
import { motion } from "framer-motion";

const ProductCards = () => {
  return (
    <section className="cards-container">
      <motion.div whileHover={{ y: -10 }} className="card white-card">
        <h3>Trending Products</h3>

        <div className="product-item">
          <span>Shoes</span>
          <span>$20</span>
        </div>

        <div className="product-item">
          <span>Clothes</span>
          <span>$40</span>
        </div>

        <div className="product-item">
          <span>Bag</span>
          <span>$15</span>
        </div>
      </motion.div>

      <motion.div whileHover={{ scale: 1.03 }} className="card image-card">
        <img
          src="https://images.unsplash.com/photo-1542291026-7eec264c27ff"
          alt=""
        />

        <div className="overlay">
          <h2>Nike Shoes</h2>
          <p>$48.00</p>
        </div>
      </motion.div>

      <motion.div whileHover={{ rotate: 2 }} className="card dark-card">
        <h1>50x</h1>
        <p>New Customers Weekly</p>
      </motion.div>
    </section>
  );
};

export default ProductCards;
