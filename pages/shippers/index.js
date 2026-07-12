import React from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
const Navbar = dynamic(() => import("../../components/Home/Navbar"));
const Footer = dynamic(() => import("../../components/Home/Footer"));
const Header = dynamic(() => import("../../components/Shipper/Header"));
const Lifting = dynamic(() => import("../../components/Shipper/Lifting"));
const Services = dynamic(() => import("../../components/Shipper/Services"));
const Trackingload = dynamic(() =>
  import("../../components/Shipper/Trackingload")
);
const shippers = () => {
  return (
    <motion.main
      variants={{
        hidden: { opacity: 0, x: 0, y: -200 },
        enter: { opacity: 1, x: 0, y: 0 },
        exit: { opacity: 0, x: 0, y: -100 },
      }}
      initial="hidden"
      animate="enter"
      exit="exit"
      transition={{
        y: { duration: 1 },
        default: { ease: "linear" },
      }}
    >
      <Navbar black={true} />
      <Header />
      <Services />
      <Trackingload />
      <Lifting />
      <Footer />
    </motion.main>
  );
};

export default shippers;
