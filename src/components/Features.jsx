import React from "react";
import { motion } from "framer-motion";

const Features = () => {
  return (
    <section className="features">
      <motion.div whileHover={{ scale: 1.05 }} className="feature-card">
        <img
          src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3"
          alt=""
        />
      </motion.div>

      <motion.div whileHover={{ y: -10 }} className="feature-card stats">
        <h2>Total Sales</h2>
        <h1>$245.00</h1>

        <div className="graph">
          <div className="bar big"></div>
          <div className="bar medium"></div>
          <div className="bar small"></div>
        </div>
      </motion.div>

      <motion.div whileHover={{ scale: 1.05 }} className="feature-card">
        <img
          src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1"
          alt=""
        />
      </motion.div>
    </section>
  );
};

export default Features;

