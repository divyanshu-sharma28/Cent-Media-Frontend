import React from "react";
import { BsArrowRight, BsCheckCircleFill } from "react-icons/bs";

const SolCards = ({
  title,
  description,
  image,
  bgColor,
  points,
}) => {
  return (
    <div className="grid md:grid-cols-[40%_60%] mb-12 rounded-[30px] overflow-hidden bg-white shadow-sm">

  {/* IMAGE SECTION - 40% */}
  <div className={`${bgColor} min-h-80 w-full relative flex items-center justify-center`}>
    <img
      src={image}
      alt={title}
      className="w-55 h-55 object-cover"
    />
  </div>

  {/* TEXT SECTION - 60% */}
  <div className="bg-[#f7f5f2] p-8 md:p-12 flex flex-col justify-center">
    
    <h3 className="text-3xl md:text-4xl font-bold mb-5">
      {title}
    </h3>

    <p className="text-gray-700 text-lg leading-relaxed mb-8">
      {description}
    </p>

    <div className="space-y-4">
      {points.map((point, index) => (
        <div key={index} className="flex items-center gap-3">
          <BsCheckCircleFill className="text-black text-lg" />
          <span className="text-lg">{point}</span>
        </div>
      ))}
    </div>

  </div>
</div>
  );
};

export default SolCards;