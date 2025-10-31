import { useEffect, useState } from "react";
import MobilePortal from "./mobile/Hotelcheckin";
import DesktopPortal from "./desktop/Hotelcheckin";

const App = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 1200);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 1200);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return isMobile ? <MobilePortal /> : <DesktopPortal />;
};

export default App;
