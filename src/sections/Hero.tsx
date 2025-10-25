import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section id="hero-section" className="full-section section-container">
      <div className="flex justify-between items-center w-full h-full">
        <div className="max-w-[600px] w-full flex flex-col justify-center items-start gap-y-[16px]">
          <p className="italic text-[18px] text-black inline-block">
            I’ll be good partner to help you{" "}
            <span className="text-primary">growth your business</span>.
          </p>
          <h1 className="hero-title inline-block">
            Hey I’m Alwaleed Taha{" "}
            <span className="text-primary">UI/UX Designer</span>.
          </h1>
          <p className="section-text">
            UIUX designer with 4 years of experience crafting
            User-centred-design for web and mobile applications, Expertise in
            UIUX design, user research usability testing, wireframing,
            prototyping, and interaction design, proficient in creating
            intuitive interfaces that enhance user satisfaction and as well
            focus on growth business
          </p>
          <div className="flex items-center gap-[16px]">
            <button type="button" className="btn bg-primary">
              View work
            </button>
            <button type="button" className="btn bg-secondary !text-primary">
              Send me message
            </button>
          </div>
        </div>
        <div className="relative w-[550px] flex justify-center items-center">
          <div className="relative p-[40px]">
            <motion.img
              src="/assets/icons/Social/Figma/color.png"
              alt="Figma"
              className="floating-icons left-[175px] top-[7px]"
              animate={{
                y: [0, -10, 0],
                rotate: [0, 5, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            <motion.img
              src="/assets/icons/Social/Slack/color.png"
              alt="Slack"
              className="floating-icons bottom-[0px] left-[408px]"
              animate={{
                y: [0, 15, 0],
                x: [0, 5, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5,
              }}
            />
            <motion.img
              src="/assets/icons/Social/Google Meets/color.png"
              alt="Google Meets"
              className="floating-icons top-[247px] left-[-20px]"
              animate={{
                y: [0, -12, 0],
                rotate: [0, -3, 0],
              }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1,
              }}
            />
            <motion.img
              src="/assets/icons/Social/Zoom/color.png"
              alt="Zoom"
              className="floating-icons top-[130px] left-[493px]"
              animate={{
                y: [0, 8, 0],
                x: [0, -3, 0],
              }}
              transition={{
                duration: 2.8,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1.5,
              }}
            />
            <img src="/assets/images/personal.jpg" className="rounded-[8px]" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
