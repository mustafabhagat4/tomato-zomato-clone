import React, { useState } from "react";
import HomePage from "./pages/homePage/homePage";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home/Home";
import Cart from "./pages/Cart/Cart";


const App = () => {
  return (
    <>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/home" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
    </>
  );
};

// const App = () => {
//   // return <HomePage />;
//   // <Routes>
//   //         <Route path="/" element={<HomePage />} />
//   //         <Route path="/home" element={<Home />} />
//   //         <Route path="/cart" element={<Cart />} />
//   //       </Routes>
// };
export default App;
