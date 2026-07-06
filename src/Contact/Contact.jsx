import React from "react";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import {
  FaFacebookF,
  FaTwitter,
  FaYoutube,
  FaInstagram,
  FaSpotify,
} from "react-icons/fa";
import UseReveal from "../Hooks/UseReveal";
import { FaPhoneAlt } from "react-icons/fa";
import { useState } from "react";
import toast from "react-hot-toast";
import axios from "axios";

// const socialLinks = [
//   {
//     icon: FaTwitter,
//     url: "https://twitter.com/yourusername",
//   },
//   {
//     icon: FaInstagram,
//     url: "https://www.instagram.com/centmedia.in/",
//   },
//   {
//     icon: FaSpotify,
//     url: "https://open.spotify.com/artist/yourid",
//   },
// ];

const Contact = () => {
  const [formData, setFormData] = useState({
  name: "",
  email: "",
  phone: "",
  company: "",
  message: "",
});


const handleChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value,
  });
};

const handleSubmit = async (e) => {
  e.preventDefault();
  
  try {
    const response = await axios.post(
 `${import.meta.env.VITE_API_URL}/api/contact$`,
  formData
);

    toast.success("Message sent successfully!");

    setFormData({
      name: "",
      email: "",
      phone: "",
      company: "",
      message: "",
    });

  } catch (error) {
    console.log(error);

    toast.error("Failed to send message.");
  }
};

  UseReveal();

  return (
    <>
      <Header />

      <section className="bg-[#F2D761] min-h-screen px-6 md:px-16 py-24 reveal-up">

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Side */}

          <div>

            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              Get in touch
              <br />
              with us
            </h1>

            <p className="mt-8 text-lg text-gray-700 max-w-xl leading-relaxed">
              Have a project in mind or want to collaborate with the best
              creators? We'd love to hear from you. Let's build something
              impactful together.
            </p>


            <div className="space-y-8">

              <div>
                <p className="text-3xl text-gray-600 font-semibold">
                  Email us
                </p>

                <h3 className="text-3xl font-bold mt-2">
                  official@Centmedia.in
                </h3>
              </div>

              <div>
                <p className="text-3xl text-gray-600 font-semibold">
                  Call us
                </p>
                <br />
                <button
            onClick={() =>
                  window.open(
                          "https://wa.me/919839159951?text=Hi%20I%20want%20to%20know%20more%20about%20Cent%20Media",
                          "_blank"
                            )
                          }className="bg-black text-white px-8 py-4 rounded-2xl text-xl font-semibold flex gap-3 hover:scale-105 transition">
                <FaPhoneAlt />
                    +91 9839159951
                </button>
                  
              </div>

              <div>

                <p className="text-gray-600 font-semibold text-3xl mb-5">
                  Our Social:
                </p>

                <div className="flex gap-4">

                  <button
            onClick={() =>
                  window.open(
                          "https://www.instagram.com/centmedia.in/?hl=en",
                          "_blank"
                            )
                          }className="bg-black text-white px-8 py-4 rounded-2xl text-xl font-semibold flex gap-3 hover:scale-105 transition">
                    Follow Us on Instagram
                </button>

                </div>

              </div>

            </div>

          </div>

          {/* Right Side */}

          <div className="bg-white rounded-[30px] p-10 shadow-xl">

            <form onSubmit={handleSubmit} className="space-y-6">

              <div className="grid md:grid-cols-2 gap-5">

                <div>
                  <label className="block font-bold uppercase tracking-widest text-sm mb-2">
                    Full Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    placeholder="John Doe"
                    className="w-full bg-gray-100 rounded-xl p-4 outline-none"
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label className="block font-bold uppercase tracking-widest text-sm mb-2">
                    Email Address
                  </label>

                  <input
                    type="email"
                    name="email"
                    placeholder="example@gmail.com"
                    className="w-full bg-gray-100 rounded-xl p-4 outline-none"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>

              </div>

              <div className="grid md:grid-cols-2 gap-5">

                <div>
                  <label className="block font-bold uppercase tracking-widest text-sm mb-2">
                    Phone Number
                  </label>

                  <input
                    type="text"
                    name="phone"
                    placeholder="+91 9876543210"
                    className="w-full bg-gray-100 rounded-xl p-4 outline-none"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label className="block font-bold uppercase tracking-widest text-sm mb-2">
                    Company Name
                  </label>

                  <input
                    type="text"
                    name="company"
                    placeholder="Cent Media"
                    className="w-full bg-gray-100 rounded-xl p-4 outline-none"
                    value={formData.company}
                    onChange={handleChange}
                  />
                </div>

              </div>

              <div>

                <label className="block font-bold uppercase tracking-widest text-sm mb-2">
                  Message
                </label>

                <textarea
                  rows="6"
                  placeholder="Tell us about your project..."
                  className="w-full bg-gray-100 rounded-xl p-4 outline-none resize-none"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                ></textarea>

              </div>

              <button
                type="submit"
                className="w-full btn-primary py-4 text-lg"
              >
                Submit
              </button>

            </form>

          </div>

        </div>

      </section>
      <section className="w-full px-6 md:px-16 py-24 reveal-up">
  
  {/* Brand Section */}
  <div className="bg-white py-20 mb-5">
    <div className="max-w-7xl mx-auto">

      <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
        Brands We’ve Worked With
      </h2>

      <p className="text-gray-500 text-center mb-16">
        Trusted by leading brands across industries
      </p>

      <div className="relative overflow-hidden">
        <div className="brand-slider flex items-center gap-16 w-max">
          <img src="phd.jpg" alt="brand1" className="h-14 md:h-24 object-contain" />
          <img src="little.png" alt="brand2" className="h-14 md:h-24 object-contain" />
          <img src="man.png" alt="brand3" className="h-14 md:h-24 object-contain" />
          <img src="plix.jpg" alt="brand4" className="h-14 md:h-24 object-contain" />
          <img src="perfora.png" alt="brand5" className="h-14 md:h-24 object-contain" />

          {/* Duplicate */}
          <img src="phd.jpg" alt="brand1" className="h-14 md:h-24 object-contain" />
          <img src="little.png" alt="brand2" className="h-14 md:h-24 object-contain" />
          <img src="man.png" alt="brand3" className="h-14 md:h-24 object-contain" />
          <img src="plix.jpg" alt="brand4" className="h-14 md:h-24 object-contain" />
          <img src="perfora.png" alt="brand5" className="h-14 md:h-24 object-contain" />
        </div>
      </div>

    </div>
  </div>

  {/* FAQ Section */}
  <div className="grid md:grid-cols-2 gap-x-20 gap-y-16">
    {/* FAQ cards */}
  </div>

</section>

      <Footer />
    </>
  );
};

export default Contact;