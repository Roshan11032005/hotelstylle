import { useEffect, useState } from "react";
import MobilePortal from "./mobile/CheckinPage";
import DesktopPortal from "./desktop/CheckIn";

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
