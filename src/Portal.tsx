import { useEffect, useState } from "react";
import MobilePortal from "./mobile/Mobile";
import DesktopPortal from "./desktop/DesktoPortal";

const App = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 476);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 476);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return isMobile ? <MobilePortal /> : <DesktopPortal />;
};

export default App;
