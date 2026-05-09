import React from "react";
import Navbar from "./components/Navbar";
import Header from "./components/header";
import About from "./components/about";
import Navevent from "./components/Navevent";
import Homepage from "./pages/homepage";
import { BrowserRouter, Route, Routes } from "react-router";
import OffcanvasExample from "./components/Navbar";
import CakeCategory from "./components/cakes";
import Cocktails from "./components/cocktails";

const App = () => {
  return (
    <BrowserRouter>
      <OffcanvasExample />
      <Routes>
        <Route path="/" element={<Homepage />}></Route>
        <Route path="/about" element={<About />}></Route>
        <Route path="/navevent" element={<Navevent />}></Route>
        <Route path="/cakecategory" element={<CakeCategory />}></Route>
         <Route path="/cocktails" element={<Cocktails/>}></Route>
      </Routes>
    </BrowserRouter>
  )
};

export default App;
