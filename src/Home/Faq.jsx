import React from 'react'
import { FaPhoneAlt } from "react-icons/fa";
    
const Faq = () => {
  return (
    <div>
      <section className="bg-[#F2D761] px-6 md:px-16 py-16">
      <div className="max-w-7xl mx-auto">
        
        {/* FAQ Grid */}
        <div className="grid md:grid-cols-2 gap-x-20 gap-y-12">
          <div>
            <h3 className="text-2xl font-bold border-l-4 border-white pl-4">
              What budget is required for campaigns?
            </h3>
            <p className="mt-6 text-lg leading-relaxed">
              We carefully match brands with creators based on niche, audience demographics, engagement, and campaign goals to ensure authentic and high-performing collaborations.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-bold border-l-4 border-white pl-4">
              What types of brands do you work with?
            </h3>
            <p className="mt-6 text-lg leading-relaxed">
              We partner with startups, growing businesses, and established brands across industries such as fashion, tech, lifestyle, fitness, and e-commerce.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-bold border-l-4 border-white pl-4">
              How long does an influencer campaign take?
            </h3>
            <p className="mt-6 text-lg leading-relaxed">
              Campaign timelines vary depending on scope, but most campaigns—from planning to execution—typically take between 1 to 4 weeks.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-bold border-l-4 border-white pl-4">
              How do you measure campaign success?
            </h3>
            <p className="mt-6 text-lg leading-relaxed">
              We track performance using key metrics such as impressions, engagement, conversions, ROI to measurable business growth.
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-[#d5be53] my-20"></div>

        {/* CTA */}
        <div className="text-center max-w-5xl mx-auto">
          <h2 className="text-5xl md:text-7xl font-bold leading-[1.1]">
            Ready to speak with a
            <br />
            marketing expert?
          </h2>

          <p className="mt-8 text-lg md:text-2xl max-w-4xl mx-auto leading-relaxed">
            Partner with Cent Media to connect with trusted creators, amplify your brand's voice, 
            and achieve measurable results through innovative influencer marketing campaigns.

          </p>

          <button
            onClick={() =>
                  window.open(
                          "https://wa.me/919839159951?text=Hi%20I%20want%20to%20know%20more%20about%20Cent%20Media",
                          "_blank"
                            )
                          }
                      className="mt-12 bg-black text-white px-8 py-4 rounded-2xl text-xl font-semibold flex items-center gap-3 mx-auto hover:scale-105 transition">
              <FaPhoneAlt />
              +91 9839159951
            </button>
        </div>
      </div>
    </section>
    </div>
  )
}

export default Faq
