import React from "react";
import { BsArrowRight } from "react-icons/bs";

const Testimonial = () => {
  return (
    <section className="bg-[#F2D761] reveal-up py-20 px-6 md:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto relative">
        
        {/* Main Layout */}
        <div className="grid lg:grid-cols-3 gap-8   px-2 relative">
          
          {/* LEFT */}
          <div className=" z-20 lg:-mr-20 right-5">
            <h4 className="text-xl md:text-5xl font-bold leading-[0.9] mb-12">
              Client <br /> testimonial
            </h4>

            <p className="text-lg md:text-xl leading-relaxed mb-10 mr-15">
              "It's really wonderful. Wow what great service, I love it!
              I am really satisfied with your company service. Man, this
              thing is getting better and better as I learn more about it."
            </p>

            <div className="flex items-center gap-4">
              <img
                src="dp.jpg"
                alt="client"
                className="w-18 h-18 rounded-full border-2 border-white object-cover"
              />

              <div>
                <h4 className="text-2xl font-bold">Harsh</h4>
                <p className="text-xl text-black/70">Influencer</p>
              </div>
            </div>
          </div>

          {/* CENTER IMAGE */}
          <div className="relative z-10 flex justify-center">
            <img
              src="/Harsh.png"
              alt="testimonial"
              className="rounded-[30px] border-8 border-black w-full max-w-[132.5]"
            />

          </div>

          {/* RIGHT */}
          <div className="relative left-10 lg:-ml-20 bg-[#F2D761] pl-10">
            <p className="text-lg md:text-2xl leading-relaxed mb-12">
             Cent Media's tailored marketing approach significantly improved our online presence, audience engagement,
              and campaign performance, helping us achieve measurable business growth.
            </p>

            <div className="border-t border-yellow-600/40 pt-10">
              <h3 className="text-5xl md:text-5xl font-bold">370%</h3>

              <p className="text-3xl text-black/60 mt-2 mb-8">
                Increase in leads
              </p>

      
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;