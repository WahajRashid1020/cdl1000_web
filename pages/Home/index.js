import React,{useEffect, useState} from "react";
import { Header } from "../../components/Home/Header";

import dynamic from "next/dynamic";
const Batch = dynamic(() => import("../../components/Home/Batch"));
const BookTruck = dynamic(() => import("../../components/Home/BookTruck"));
const Praised = dynamic(() => import("../../components/Home/Praised"));

const Ruby = dynamic(() => import("../../components/Home/Ruby"));
const ShipperCarriers = dynamic(() => import("../../components/Home/ShipperCarriers"));
const TruckloadIdea = dynamic(() => import("../../components/Home/TruckloadIdea"));
const Logistics = dynamic(() => import("../../components/Home/Logistcs"));
const Navbar = dynamic(() => import("../../components/Home/Navbar"));
const News = dynamic(() => import("../../components/Home/News"));
const Footer = dynamic(() => import("../../components/Home/Footer"));
const Featured = dynamic(() => import("../../components/Home/Featured"));

import { motion } from "framer-motion";

const Home = () => {
  // const [nuance, setNuance] = useState({})
  // useEffect(() => {
  //   const fetchNuanceSesssion = async () => {
  //     const result = await localStorage.getItem("@nuance");
  //     setNuance(JSON.parse(result));
  //   };
  //   fetchNuanceSesssion();
  // }, []);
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
        className=""
      >
      <Navbar />
      <Header />
      <Logistics />
      <ShipperCarriers />
      <Praised />
      <BookTruck />
      <Batch />
      <Ruby />
      <TruckloadIdea />
      <Featured />
      <News />
      <Footer />
      </motion.main>
  );
};

export default Home;
