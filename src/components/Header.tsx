import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Logo from "./Logo";
import Navbar from "./Navbar";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="section-container">
      <div className="w-full flex justify-between items-center">
        <motion.div
          animate={{
            opacity: isScrolled ? 0 : 1,
            scale: isScrolled ? 0.8 : 1,
          }}
          transition={{ duration: 0.3 }}
          className="mt-[25px]"
        >
          <Logo />
        </motion.div>
        <Navbar />
      </div>
    </div>
  );
};

export default Header;
