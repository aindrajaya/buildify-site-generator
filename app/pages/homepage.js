import React from "react";
import Navbar from "../../components/Navbar";
import Container from "../../components/Container";
// import { useRouter } from "next/router";

const Homepage = () => {
  // const router = useRouter()

  return (
    <div className="bg-white flex flex-col">
      <div className="relative w-full z-10 block">
        <Navbar/> 
        <Container /> 
      </div>
    </div>
  );
}

export default Homepage;
