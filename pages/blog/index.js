import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import apiRequest from "../../common/apiRequest";
import dynamic from "next/dynamic";
const Header = dynamic(() => import("../../components/Blog/Header"));
const BlogList = dynamic(() => import("../../components/Blog/BlogsList"));
const Navbar = dynamic(() => import("../../components/Home/Navbar"));
const Footer = dynamic(() => import("../../components/Home/Footer"));

const Blog = () => {
  const [blogData, setBlogData] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      const result = await apiRequest(process.env.NEXT_PUBLIC_BLOGS, {
        method: "get",
        url: "blogs",
      });
      if (result?.status === 200) {
        setBlogData(result.data.data);
        setLoading(false);
      } else {
        return false;
      }
      setLoading(false);
    };
    fetch();
  }, []);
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
        <Header blogData={blogData} />
        <BlogList blogData={blogData} loading={loading} />
        <Footer />
      </motion.main>
    </div>
  );
};

export default Blog;
