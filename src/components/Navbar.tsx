import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const Navbar = () => {
  const [activeLink, setActiveLink] = useState("Portfolio");
  const [isScrolled, setIsScrolled] = useState(false);

  const navItems = [
    { name: "Portfolio", id: "hero-section" },
    { name: "Showcases", id: "showcases-section" },
    { name: "Services", id: "services-section" },
    { name: "Clients", id: "testimonials-section" },
    { name: "Contact me", id: "call-to-action-section" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string, name: string) => {
    setActiveLink(name);
    const element = document.getElementById(id);
    if (element) {
      // Compute an offset to account for the fixed header height so the
      // target isn't hidden beneath it. Adjust `headerOffset` if your
      // header height changes.
      const headerOffset = 96; // px
      const elementTop =
        element.getBoundingClientRect().top + window.pageYOffset;
      const scrollTo = elementTop - headerOffset;
      window.scrollTo({ top: scrollTo, behavior: "smooth" });
    }
  };

  return (
    <motion.div
      className={`top-[24px] transition-all duration-300 ${
        isScrolled
          ? "fixed left-1/2 transform -translate-x-1/2 z-50"
          : "relative"
      }`}
      animate={{
        backgroundColor: isScrolled
          ? "rgba(246, 246, 246, 0.8)"
          : "rgba(246, 246, 246, 1)",
        backdropFilter: isScrolled ? "blur(10px)" : "blur(0px)",
        y: isScrolled ? 0 : 0,
      }}
      transition={{ duration: 0.3 }}
      style={{
        borderRadius: "50px",
        padding: "4px 8px",
      }}
    >
      <ul className="flex items-center gap-[24px] nav-container">
        {navItems.map((item) => (
          <motion.li
            key={item.name}
            className={`nav-link cursor-pointer relative ${
              activeLink === item.name ? "bg-white" : ""
            }`}
            onClick={() => scrollToSection(item.id, item.name)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            animate={{
              backgroundColor:
                activeLink === item.name ? "#ffffff" : "transparent",
            }}
            transition={{ duration: 0.2 }}
          >
            {item.name}
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
};

export default Navbar;
