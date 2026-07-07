import React from "react";
import { useState } from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { IoSend } from "react-icons/io5";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import axios from "axios";

const Footer = () => {
  const [formData, setFormData] = useState({
    email: ""
  });
  const handleChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value,
  });
};

const handleSubmit = async (e) => {
  e.preventDefault();
  console.log("Submitting", formData);
  
  try {
    const response = await axios.post(
  `${import.meta.env.VITE_API_URL}/api/contact`,
  formData
);

    toast.success("Message sent successfully!");

    setFormData({
      email: ""
    });

  } catch (error) {
    console.log(error);

    toast.error("Failed to send message.");
  }
};
  return (
<footer className="bg-white reveal-up px-6 sm:px-10 lg:px-16 py-10 lg:py-14 pb-2">
  <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20">    
    {/* LEFT SIDE */}
    <div>
      {/* Logo */}
      <div className="flex items-center gap-3 mb-6">
        <img src="cn.svg" className="w-20 h-auto" />
<h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold">
  Cent Media
</h2>      </div>

      {/* Description */}
<p className="text-lg sm:text-xl lg:text-2xl leading-relaxed text-gray-700">        At Cent Media, ideas turn into influence. We are a driven team of creative marketers dedicated to helping brands grow, connect, and stand out in the digital world. Join us as we redefine media marketing and build powerful connections that create meaningful impact.

      </p>
    </div>

    {/* RIGHT SIDE */}
    <div className="flex flex-col">
      
      {/* Email Section */}
      <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6">Get in Touch with Us</h3>


<div className="bg-white rounded-2xl p-3 shadow-sm mb-12">
  <form
    onSubmit={handleSubmit}
    className="flex flex-col sm:flex-row items-center gap-3"
  >
    <input
      type="email"
      placeholder="Enter your email"
      name="email"
      value={formData.email}
      onChange={handleChange}
      className="flex-1 w-full px-4 py-4 outline-none text-base sm:text-lg"
    />

    <button
      type="submit"
      className="btn-primary px-10 py-4 text-lg whitespace-nowrap"
    >
      Submit
    </button>
  </form>
</div>

      {/* Company + Connect BELOW EMAIL */}
<div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-12">        
        <div>
          <h4 className="font-bold text-2xl mb-5">Cent Media</h4>
          <ul className="space-y-4 text-gray-500 text-xl">
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/creators">Creators</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-2xl mb-5">Connect</h4>
          <ul className="space-y-4 text-gray-500 text-xl">
            <li className="cursor-pointer" onClick={() =>
                  window.open(
                          "https://wa.me/919839159951?text=Hi%20I%20want%20to%20know%20more%20about%20Cent%20Media",
                          "_blank"
                            )
                          }>WhatsApp</li>
            <li className="cursor-pointer" onClick={() =>
                  window.open(
                          "https://www.instagram.com/centmedia.in/?hl=en",
                          "_blank"
                            )
                          }>Instagram</li>
          </ul>
        </div>

      </div>
    </div>
  </div>

  {/* Bottom line */}
<div className="border-t mt-10 lg:mt-16 pt-4 pb-0 text-center text-sm sm:text-base text-gray-500 leading-none">    Copyright © 2026 Cent Media. All rights reserved.
  </div>
</footer>
  );
};

export default Footer;