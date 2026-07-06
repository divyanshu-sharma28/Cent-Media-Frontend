import React from 'react'
import { Toaster } from "react-hot-toast";
import './index.css'
import {  Routes, Route } from "react-router-dom";
import Home from "./Home/Home";
import Services from "./Services/Services";
import Creators from './Creators/Creators';
import About from './About/About';
import Contact from './Contact/Contact';

const App = () => {
  return (
    <div className="pt-24">
      <Toaster position="top-right" />
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/home" element={<Home/>} />
        <Route path="/services" element={<Services />} />
        <Route path="/creators" element={<Creators />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </div>
  )
}

export default App
