import React from 'react'
import { useState, useEffect } from "react";
import { BsArrowRight } from "react-icons/bs";
import Faq from './Faq.jsx';
import "../index.css";
import Header from '../Header/Header.jsx';
import Footer from '../Footer/Footer.jsx';
import { useNavigate } from "react-router-dom";
import UseReveal from '../Hooks/UseReveal.js';


const Home = () => {
  UseReveal();
  const navigate = useNavigate();  
  const [percentage, setPercentage] = useState(0);

useEffect(() => {
  let current = 0;
  const target = 370;

  const interval = setInterval(() => {
    current += 5;

    if (current >= target) {
      current = target;
      clearInterval(interval);
    }

    setPercentage(current);
  }, 20);

  return () => clearInterval(interval);
}, []);

const solutions = [
  {
    title: "Social Media Marketing",
    desc: "Grow your brand visibility and engage audiences through strategic social media campaigns.",
    color: "bg-[#F2D761]",
    icon: "/graph.png",
  },
  {
    title: "Influencer Marketing",
    desc: "Build data-driven marketing strategies tailored to maximize reach and conversions.",
    color: "bg-[#6E88FF]",
    icon: "/target.png",
  },
  {
    title: "Talent Management",
    desc: "Discover and manage top-tier influencers to create authentic connections with your audience.",
    color: "bg-[#FF9059]",
    icon: "/mail.png",
  },
];



  return (
    <div id="home">
      <Header/>
      {/* HERO SECTION */}
<section className="min-h-screen bg-[#F2D761] px-6 md:px-16 py-10 overflow-hidden reveal-up">
  
  <div className="max-w-7xl mx-auto grid md:grid-cols-2 items-center gap-10 ">
    
    {/* LEFT */}
    <div>
      <h1 className="text-5xl md:text-7xl font-bold leading-[0.9]">
        Best Influencer Marketing Agency
      </h1>

      <p className="mt-6 text-lg">
        <span className="font-bold">At Cent Media</span>, creativity meets influence. We connect brands with powerful creators to craft authentic campaigns that inspire audiences and drive results. Through strategy, innovation, and meaningful partnerships, we help businesses amplify their presence and achieve sustainable growth in the digital world.

      </p>

      <button 
      onClick={() => navigate("/contact")} 
      className="mt-8 cursor-pointer px-8 py-4 bg-black text-white rounded-xl">
        Get Started
      </button>
      <div className="mt-6 flex flex-col gap-2">
  {/* Stars */}

  <div className="flex items-center gap-1 text-black text-2xl">
    <span>★</span>
    <span>★</span>
    <span>★</span>
    <span>★</span>
    <span>★</span>
  </div>

  {/* Rating Text */}
  <p className="text-base md:text-lg font-medium text-black">
    Rated <span className="font-bold">5/5</span> from over{" "}
    <span className="font-bold">100+ creators</span>
  </p>
</div>
    </div>

    {/* RIGHT */}
    <div className="relative  flex justify-center slide-right">
      
      <img
        src="/hero.png"
        alt="Hero"
        className="w-auto h-auto rounded-[30px] border-8 bg-white border-black"
      />

      {/* Percentage Card */}
      <div className="absolute bottom-0 left-1 bg-white rounded-3xl px-8 py-5 shadow-xl">
        <h2 className="text-5xl font-bold">
          {percentage}%
        </h2>
        <p className="text-gray-500 text-xl">
          Increase in leads
        </p>
      </div>
    </div>
  </div>
</section>



{/* our brand section */}
{/* Heading */}

  <section className="py-14 bg-white overflow-hidden reveal-up">
  <div className="max-w-7xl mx-auto px-6">
    
    <h2 className="text-5xl md:text-5xl font-bold text-center mb-3">
      Brands We’ve Worked With
    </h2>

    <p className="text-gray-500 text-center mb-10">
      Trusted by leading brands across industries
    </p>
    <br />
    <br />

    <div className="relative overflow-hidden">
      <div className="brand-slider flex items-center gap-16 w-max">
        {/* First Set */}
        <img src="phd.jpg" alt="brand1" className="h-14 md:h-30 object-contain" />
        <img src="little.png" alt="brand2" className="h-14 md:h-30 object-contain" />
        <img src="man.png" alt="brand3" className="h-14 md:h-30 object-contain" />
        <img src="plix.jpg" alt="brand4" className="h-14 md:h-30 object-contain" />
        <img src="perfora.png" alt="brand5" className="h-14 md:h-30 object-contain" />

        {/* Duplicate Set for infinite loop */}
        <img src="phd.jpg" alt="brand1" className="h-14 md:h-30 object-contain" />
        <img src="little.png" alt="brand2" className="h-14 md:h-30 object-contain" />
        <img src="man.png" alt="brand3" className="h-14 md:h-30 object-contain" />
        <img src="plix.jpg" alt="brand4" className="h-14 md:h-30 object-contain" />
        <img src="perfora.png" alt="brand5" className="h-14 md:h-30 object-contain" />
      </div>
    </div>
  </div>
</section>

{/* our solutions section */}

<section className="bg-[#f7f5f2] py-24 px-6 md:px-16 reveal-up">
      <div className="max-w-7xl mx-auto">
        
        {/* Heading */}
        <div className="flex items-center justify-center gap-6 mb-16">
          <span className="text-4xl">✦</span>
          <h2 className="text-4xl md:text-6xl font-bold">
            Our Solutions
          </h2>
          <span className="text-4xl">✦</span>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {solutions.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-[30px] overflow-hidden shadow-sm hover:shadow-xl transition duration-300"
            >
              {/* Top Color Section */}
              <div
                className={`${item.color} h-56 flex items-center justify-center text-7xl`}
              >
                <img src={item.icon} alt={item.title} />
              </div>

              {/* Bottom Content */}
              <div className="p-8">
                <h3 className="text-3xl font-bold mb-4">
                  {item.title}
                </h3>

                <p className="text-gray-600 text-lg leading-relaxed mb-8">
                  {item.desc}
                </p>

                <button className="bg-gray-100 px-6 py-4 rounded-xl flex items-center gap-3 hover:bg-black hover:text-white transition"
                onClick={() => navigate("/services")}>
                  Check it Out
                  <BsArrowRight size={22} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>


    {/* CTA Section */}
 
    <Faq/>
   <Footer/>
    </div>
  )
}

export default Home

