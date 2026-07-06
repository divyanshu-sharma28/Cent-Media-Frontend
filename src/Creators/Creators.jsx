import React from "react";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import UseReveal from "../Hooks/UseReveal";
import { useNavigate } from "react-router-dom";

const creators = [
  {
    id: 1,
    name: "Devendra Aggarwal",
    category: "ManMatters",
    image: "/Devendra Aggarwal.png",
  },
  {
    id: 2,
    name: "Harshesh Makwana",
    category: "ManMatters",
    image: "/Harshesh Makwana.png",
  },
  {
    id: 3,
    name: "Ananya Singh",
    category: "PHD Beauty",
    image: "/Ananya Singh.png",
  },
  {
    id: 4,
    name: "Kush Malhotra",
    category:"Little Joys",
    image: "/Kush Malhotra.png",
  },
  {
    id: 5,
    name: "Soham Dey",
    category: "ManMatters",
    image: "/Soham Dey.png",
  },
  {
    id: 6,
    name: "Yogita Toora",
    category: "PHD Beauty",
    image: "/Yogita Toora.png",
  },
  {
    id: 7,
    name: "Sakchii Singh",
    category: "PHD Beauty",
    image: "/Sakchii Singh.png",
  },
  {
    id: 8,
    name: "Rahul Badesra",
    category: "ManMatters",
    image: "/Rahul Badesra.png",
  },
  {
    id: 9,
    name: "Samar Ali",
    category: "PHD Beauty",
    image: "/Samar Ali.png",
  },
  {
    id: 10,
    name: "Vishesh Sharma",
    category: "ManMatters",
    image: "/Vishesh Sharma.png",
  },
  {
    id: 11,
    name: "Payal Panda",
    category: "PHD Beauty",
    image: "/Payal Panda.png",
  },
  {
    id: 12,
    name: "Satvika",
    category: "PHD Beauty",
    image: "/Satvika.png",
  },
];

const Creators = () => {
  UseReveal();
  const navigate = useNavigate();


  return (
    <div>
      <Header />

      {/* Hero */}
      <section className="bg-[#F2D761] px-6 md:px-16 py-24 mb-15 reveal-up">
        <div className="max-w-7xl mx-auto text-center">

          <h1 className="text-5xl md:text-7xl font-bold underline-white">
            Our Exclusive Creators
          </h1>

          <p className="mt-8 text-lg max-w-3xl mx-auto leading-relaxed">
            Discover talented creators trusted by leading brands to deliver
            authentic stories, engaging campaigns, and measurable results.
          </p>

        </div>
      </section>

      {/* Creator Gallery */}
      <section className="- bg-white pb-24 reveal-up">
        <div className="max-w-7xl mt-15 mx-auto px-6">

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">

            {creators.map((creator) => (
              <div
                key={creator.id}
                className="bg-white rounded-[30px] overflow-hidden shadow-sm hover:shadow-xl transition duration-300"
              >
                <img
                  src={creator.image}
                  alt={creator.name}
                  className="h-72 w-full object-cover"
                />

                <div className="p-6 text-center">

                  <h3 className="text-2xl font-bold">
                    {creator.name}
                  </h3>
                  <p>X</p>

                  <p className="text-gray-500 mt-2">
                    {creator.category}
                  </p>

                </div>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* Why Work With Our Creators */}
      <section className="bg-[#F2D761] py-24 px-6 md:px-16 reveal-up">

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">

          <div>

            <p className="uppercase font-semibold">
              Why Choose Us
            </p>

            <h2 className="text-5xl md:text-6xl font-bold mt-4">
              Influencers
              <br />
              That Drive Results
            </h2>

          </div>

          <div>

            <p className="text-lg leading-8 text-gray-700">
              Our creators are carefully selected based on authenticity,
              engagement, audience quality, and content excellence. Whether
              you're launching a new product or scaling your brand, we connect
              you with creators who truly influence purchasing decisions.
            </p>

            <button
              className="btn-primary mt-8"
              onClick={() => navigate("/contact")}
            >
              Collaborate Now
            </button>

          </div>

        </div>

      </section>

      {/* Stats */}

      {/* Experience Section */}
      <section className="bg-white py-24 px-6 md:px-16 reveal-up">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Image */}
          <div>
            <img
              src="/creator-experience.jpg"
              alt="Influencer Marketing"
              className="w-full h-125 object-cover rounded-[30px]"
            />
          </div>

          {/* Right Content */}
          <div>

            <p className="text-[#d4a017] font-semibold uppercase tracking-wider">
              Our Experience
            </p>

            <h2 className="text-5xl md:text-6xl font-bold mt-4 leading-tight">
              Make your brand go viral with influencer marketing
            </h2>

            <p className="mt-8 text-lg leading-8 text-gray-600">
              With years of experience in influencer marketing, Cent Media
              connects brands with authentic creators who generate real
              engagement. From strategy and creator selection to campaign
              execution and reporting, we ensure measurable business growth.
            </p>

            {/* Progress Bar 1 */}
            <div className="mt-10">
  <div className="flex justify-between font-semibold mb-2">
    <span>Successful Campaigns</span>
    <span>92%</span>
  </div>

  <div className="h-3 rounded-full bg-gray-200 overflow-hidden">
    <div className="h-full bg-[#F2D761] rounded-full progress-92"></div>
  </div>
</div>

{/* Progress Bar 2 */}
<div className="mt-8">
  <div className="flex justify-between font-semibold mb-2">
    <span>Brand Growth</span>
    <span>75%</span>
  </div>

  <div className="h-3 rounded-full bg-gray-200 overflow-hidden">
    <div className="h-full bg-[#F2D761] rounded-full progress-75"></div>
  </div>
</div>

{/* Progress Bar 3 */}
<div className="mt-8">
  <div className="flex justify-between font-semibold mb-2">
    <span>Client Satisfaction</span>
    <span>95%</span>
  </div>

  <div className="h-3 rounded-full bg-gray-200 overflow-hidden">
    <div className="h-full bg-[#F2D761] rounded-full progress-95"></div>
  </div>
</div>

          </div>

        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Creators;