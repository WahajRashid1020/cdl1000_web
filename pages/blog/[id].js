import React from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
const SingleBlog = dynamic(() => import("../../components/Blog/SingleBlog"));
const Navbar = dynamic(() => import("../../components/Home/Navbar"));
const Footer = dynamic(() => import("../../components/Home/Footer"));
const blog = () => {
  return (
    <div style={{ backgroundColor: "#f2f2f2" }}>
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
        <SingleBlog />
        <Footer />
      </motion.main>
    </div>
  );
};

export default blog;
