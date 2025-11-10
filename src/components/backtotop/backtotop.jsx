import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import "./backtotop.css"; 

const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300); 
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    isVisible && (
      <button className="back-to-top" onClick={scrollToTop}>
        <ArrowUp  size={20} color="white" />
      </button>
    )
  );
};

export default BackToTop;