import React from 'react'
import Header from '../Header/Header'
import Footer from '../Footer/Footer'
import Testimonial from './Testimonial'
import Solution from './Solution'
import UseReveal from '../Hooks/UseReveal'

const Services = () => {
  UseReveal();
  return (
    <div>
      <Header/>
    <section className="bg-[#F2D761] reveal-up py-32 px-6 md:px-16" id="services">
      <div className="max-w-6xl mx-auto text-center relative">



        {/* Right Doodles */}
        <div className="absolute reveal-up top-16 right-[22%] hidden md:block">
          <div className="relative w-24 h-24">
            <div className="absolute top-0 left-0 w-4 h-4 border-[5px] border-black rounded-full"></div>
            <div className="absolute top-4 right-0 w-8 h-8 border-[5px] border-black rounded-full"></div>
            <div className="absolute top-1 left-8 w-5 h-5 border-[5px] border-black rounded-full"></div>
          </div>
        </div>

        {/* Title */}
        <h1 className="pt-20 text-5xl md:text-8xl font-bold underline-white leading-none">
          Our Services
        </h1>

        {/* Description */}
        <p className="mt-8 text-lg md:text-2xl max-w-4xl mx-auto leading-relaxed">
          Empower your brand with innovative marketing strategies tailored to your business.
We create impactful campaigns that drive engagement, growth, and success.
        </p>
      </div>
    </section>
    <Solution/>
    <Testimonial/>

      <Footer/>
    </div>
  )
}

export default Services
