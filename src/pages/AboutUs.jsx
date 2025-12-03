import { motion } from "framer-motion";
import { use } from "react";
import { AuthContext } from "../provider/AuthProvider";
import Lodaer from "../components/Lodaer";

const AboutUs = () => {
    const { loading } = use(AuthContext);
    if (loading) {
        return <Lodaer/>
    }else{
      return (
        <div className="min-h-screen  py-16 px-6">
          <div className="max-w-5xl mx-auto">
            {/* Header */}
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-4xl font-bold text-center mb-8 gradient-text"
            >
              About Us
            </motion.h1>

            {/* Card */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="card bg-gradient-to-r from-[#f55a8b]  to-amber-100 shadow-xl p-6 md:p-10"
            >
              <p className="text-lg leading-relaxed  mb-5">
                Welcome to{" "}
                <span className="font-black gradient-text">Lotus Game</span> —
                an exciting interactive platform designed for gamers who love
                fun, creativity, and challenges. Our mission is to deliver
                smooth gameplay, flawless UI, and dynamic interactions using
                cutting-edge web technologies.
              </p>

              <p className="text-lg leading-relaxed mb-5">
                We built this project using{" "}
                <span className="gradient-text font-bold">
                  React, Context API, Firebase, and Tailwind CSS
                </span>
                to ensure your experience is fast, secure, and enjoyable. Every
                detail is crafted with passion, whether it's game logic,
                animations, or the overall user experience.
              </p>

              <p className="text-lg leading-relaxed ">
                Thank you for visiting Lotus Game. We hope you enjoy playing as
                much as we enjoyed building it! 🎮🔥
              </p>
            </motion.div>
          </div>
        </div>
      );
    }
};

export default AboutUs;
