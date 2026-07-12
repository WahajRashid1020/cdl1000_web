import dynamic from "next/dynamic";
import React from "react";

const HomePage = dynamic(() => import("./Home"));

export default function Index() {
  return <HomePage />;
}
