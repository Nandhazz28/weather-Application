import { useContext } from "react";
import Navbar from "./Navbar.jsx";
import Footer from "./Footer.jsx";
import BackgroundManager from "../../animations/BackgroundManager.jsx";
import { WeatherContext } from "../../context/WeatherContext.jsx";
import { selectBackground } from "../../utils/backgroundSelector.js";

const Layout = ({ children }) => {
  const weatherCtx = useContext(WeatherContext);
  const condition = selectBackground(weatherCtx?.current);

  return (
    <div className="flex min-h-screen flex-col text-parchment-050">
      <BackgroundManager condition={condition} />
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
};

export default Layout;