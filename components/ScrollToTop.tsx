
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Reset window scroll to top instantly
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant" as any, // "instant" ensures no smooth scrolling delay
    });
  }, [pathname]);

  return null;
};

export default ScrollToTop;
