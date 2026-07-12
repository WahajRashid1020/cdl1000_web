import React from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
const Navbar = dynamic(() => import("../../components/Home/Navbar"));
const Footer = dynamic(() => import("../../components/Home/Footer"));
const Header = dynamic(() => import("../../components/Career/Header"));
const Services = dynamic(() => import("../../components/Career/Services"));
const Benefits = dynamic(() => import("../../components/Career/Benefits"));
const career = () => {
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
      <Benefits />
      <Footer />
    </motion.main>
  );
};

export default career;
