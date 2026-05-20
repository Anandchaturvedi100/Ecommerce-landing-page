import React from "react";
import { motion } from "framer-motion";

const Navbar = () => {
  return (
    <motion.nav
      className="navbar"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="logo">OnlineHero</div>

      <ul className="nav-links">
        <li>Products</li>
        <li>Services</li>
        <li>Pricing</li>
        <li>About</li>
      </ul>

      <div className="nav-btns">
        <button className="light-btn">Sign up</button>
        <button className="dark-btn">Get Started</button>
      </div>
    </motion.nav>
  );
};

export default Navbar;
