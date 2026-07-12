import { Header } from "../../components/Calculator/Header";
import styled from "styled-components";
import dynamic from "next/dynamic";
const Navbar = dynamic(() => import("../../components/Home/Navbar"));
import { motion } from "framer-motion";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
const Footer = dynamic(() => import("../../components/Home/Footer"));
const stripePromise = loadStripe(`${process.env.NEXT_PUBLIC_STRIPE}`);
const quote = () => {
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

      <Elements stripe={stripePromise}>
        <Header />
        <Footer />
      </Elements>
    </motion.main>
  );
};

export default quote;
