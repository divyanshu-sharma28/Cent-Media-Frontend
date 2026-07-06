import React from "react";
import SolutionCard from "./SolCards";
import { BsCheckCircleFill } from "react-icons/bs";

const Solution = () => {
  return (
    <section className="bg-[#f7f5f2] py-20 px-6 md:px-16">
      <div className="max-w-7xl mx-auto">
        
        {/* Heading */}
        <div className="text-center mb-16 relative">
          <div className="absolute left-1/4 top-0 text-5xl">✧</div>
          <div className="absolute right-1/4 top-0 text-5xl">✣</div>

          <h2 className="text-5xl md:text-7xl font-bold">
            Our solutions
          </h2>
        </div>

        {/* Card */}
        <SolutionCard
  title="Social Media Marketing"
  description="Grow your brand with engaging content and data-driven social media strategies."
  image="/graph.png"
  bgColor="bg-[#F2D761]"
  points={[
    "Social Media Strategy & Planning",
    "Audience Growth & Engagement",
    "Performance Analytics & Reporting",
  ]}
/>

<SolutionCard
  title="Influencer Marketing"
  description="Partner with the right influencers to amplify your brand's reach and credibility."
  image="/target.png"
  bgColor="bg-[#6E88FF]"
  points={[
    "Influencer Discovery & Outreach",
    "Campaign Management",
    "ROI Tracking & Performance Analysis",
  ]}
/>

<SolutionCard

  title="Talent Management"
  description="Building successful creator careers through expert talent management and strategic guidance."
  image="/mail.png"
  bgColor="bg-[#FF9059]"
  points={[
    "Brand Partnership Opportunities",
    "Contract & Deal Negotiation",
    "Personal Brand Growth Strategy",
  ]}
/>

<div className="grid md:grid-cols-[40%_60%] mb-12 rounded-[30px] overflow-hidden bg-white shadow-sm">

  {/* Image Section */}
  <div className="bg-[#5fbdf8] min-h-80 flex items-center justify-center">
    <img
      src="/camera.png"
      alt="Content Shoot"
      className="w-120 h-90 object-contain"
    />
  </div>

  {/* Text Section */}
  <div className="bg-[#f7f5f2] p-8 md:p-12 flex flex-col justify-center">

    <h3 className="text-3xl md:text-4xl font-bold mb-5">
      Content Shoot
    </h3>

    <p className="text-gray-700 text-lg leading-relaxed mb-8">
      Create high-quality photo and video content that showcases your brand with
      a professional touch.
    </p>

    <div className="space-y-4">

      <div className="flex items-center gap-3">
        <BsCheckCircleFill className="text-black text-lg" />
        <span className="text-lg">
          Professional Photo & Video Shoots
        </span>
      </div>

      <div className="flex items-center gap-3">
        <BsCheckCircleFill className="text-black text-lg" />
        <span className="text-lg">
          Studio & Outdoor Production
        </span>
      </div>

      <div className="flex items-center gap-3">
        <BsCheckCircleFill className="text-black text-lg" />
        <span className="text-lg">
          Creative Direction & Styling
        </span>
      </div>

    </div>

  </div>

</div>

<div className="grid md:grid-cols-[40%_60%] mb-12 rounded-[30px] overflow-hidden bg-white shadow-sm">

  {/* Image Section */}
  <div className="bg-[#5eef95] min-h-80 flex items-center justify-center">
    <img
      src="/content.png"
      alt="Content Creation"
      className="w-120 h-90 object-contain"
    />
  </div>

  {/* Text Section */}
  <div className="bg-[#f7f5f2] p-8 md:p-12 flex flex-col justify-center">

    <h3 className="text-3xl md:text-4xl font-bold mb-5">
      Content Creation
    </h3>

    <p className="text-gray-700 text-lg leading-relaxed mb-8">
      Produce compelling content tailored for social media, advertisements,
      and digital campaigns.
    </p>

    <div className="space-y-4">

      <div className="flex items-center gap-3">
        <BsCheckCircleFill className="text-black text-lg" />
        <span className="text-lg">
          Creative Script Writing
        </span>
      </div>

      <div className="flex items-center gap-3">
        <BsCheckCircleFill className="text-black text-lg" />
        <span className="text-lg">
          Short-form & Long-form Content
        </span>
      </div>

      <div className="flex items-center gap-3">
        <BsCheckCircleFill className="text-black text-lg" />
        <span className="text-lg">
          Editing, Motion Graphics & Design
        </span>
      </div>

    </div>

  </div>

</div>
      </div>
    </section>
  );
};

export default Solution;