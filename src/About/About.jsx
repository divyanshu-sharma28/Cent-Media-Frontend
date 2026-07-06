import React from "react";
import "../index.css";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import Faq from "../Home/Faq";
import UseReveal from "../Hooks/UseReveal";
import { useNavigate } from "react-router-dom";

const About = () => {
  UseReveal();
  const navigate=useNavigate();
  return (
    <div id="about">
      <Header />
      <div className="relative">
      {/* Hero Section */}
<section className="bg-[#F2D761] px-6 md:px-16 pt-24 pb-56 reveal-up overflow-hidden">        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl underline-white font-bold">
            About Us
          </h1>

          <p className="mt-8 text-lg max-w-3xl mx-auto leading-relaxed">
            At <span className="font-bold">Cent Media</span>, we connect brands
            with creators to build authentic campaigns that inspire audiences
            and deliver measurable business growth.
          </p>
        </div>
      </section>

      {/* Gallery */}
      <section className="absolute left-0 right-0 top-[72%] z-20 reveal-up">
  <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-end">

            <img
              src="/about1.jpg"
              alt="About 1"
              className="rounded-[30px] h-80 w-full object-cover"
            />

            <img
              src="/about2.jpg"
              alt="About 2"
              className="rounded-[30px] h-56 w-full object-cover mt-12 mb-12"
            />

            <img
              src="/about3.jpg"
              alt="About 3"
              className="rounded-[30px] h-80 w-full object-cover"
            />

            <img
              src="/about4.jpg"
              alt="About 4"
              className="rounded-[30px] h-56 w-full object-cover mt-12 mb-12"
            />

          </div>
        </div>
      </section>
      </div>

      {/* Who We Are */}
<section className="bg-white pt-56 pb-24 px-6 md:px-16 reveal-up">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">

          <div>
            <p className="font-semibold uppercase">
              Who We Are
            </p>

            <h2 className="text-5xl md:text-6xl font-bold mt-4">
              Building Brands
              <br />
              Through Influence
            </h2>
          </div>

          <div>
            <p className="text-lg leading-relaxed text-gray-600">
              Cent Media is a modern influencer marketing agency helping brands
              reach millions through strategic creator partnerships,
              performance-driven campaigns, and meaningful digital storytelling.
              We combine creativity with data to ensure every campaign creates
              real impact.
            </p>

            <button
              className="btn-primary mt-8"
              onClick={() => navigate("/contact")}
            >
              Contact Us
            </button>
          </div>

        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-[#F2D761] py-24 px-6 md:px-16 reveal-up">

        <div className="max-w-7xl mx-auto">

          <div className="grid md:grid-cols-2 gap-8">

            {/* Mission */}
            <div className="bg-white rounded-[30px] p-10 shadow-sm hover:shadow-xl transition">

              <h3 className="text-3xl font-bold">
                Our Mission
              </h3>

              <p className="mt-6 text-gray-600 leading-8">
                To help businesses grow through authentic creator partnerships,
                innovative social media strategies, and measurable marketing
                campaigns that build trust and lasting customer relationships.
              </p>

            </div>

            {/* Vision */}
            <div className="bg-white rounded-[30px] p-10 shadow-sm hover:shadow-xl transition">

              <h3 className="text-3xl font-bold">
                Our Vision
              </h3>

              <p className="mt-6 text-gray-600 leading-8">
                To become India's most trusted influencer marketing agency by
                connecting visionary brands with talented creators and driving
                meaningful digital experiences.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* Stats */}
      <section className=" bg-white py-24 px-6 md:px-16 reveal-up">

        <div className="max-w-7xl mx-auto">

          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 text-center">

            <div>
              <h2 className="text-6xl font-bold">150+</h2>
              <p className="mt-3 text-2xl text-gray-600">Creators</p>
            </div>

            <div>
              <h2 className="text-6xl font-bold">10+</h2>
              <p className="mt-3 text-2xl text-gray-600">Brands</p>
            </div>

            <div>
              <h2 className="text-6xl font-bold">50+</h2>
              <p className="mt-3 text-2xl text-gray-600">Campaigns</p>
            </div>

            <div>
              <h2 className="text-6xl font-bold">10M+</h2>
              <p className="mt-3 text-2xl text-gray-600">Audience Reached</p>
            </div>

          </div>

        </div>
      </section>
      <Footer />
    </div>
  );
};

export default About;