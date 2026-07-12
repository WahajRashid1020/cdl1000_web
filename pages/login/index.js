import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { useRouter } from "next/router";
import { Spin } from "antd";
const Navbar = dynamic(() => import("../../components/Home/Navbar"));
const Footer = dynamic(() => import("../../components/Home/Footer"));
const LoginComp = dynamic(() => import("../../components/Login"));
const Login = () => {
  const router = useRouter();
  const [user, setUser] = useState(null);
  useEffect(() => {
    const fetchUserSesssion = async () => {
      const result = await localStorage.getItem("@user");
      setUser(result);
      if (result) {
        router.push("/quote");
      }
    };
    fetchUserSesssion();
  }, []);
  return user ? (
    <div className="loadingContainer">
      <Spin size="large" />
    </div>
  ) : (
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
      <LoginComp />
      <Footer />
    </motion.main>
  );
};

export default Login;
