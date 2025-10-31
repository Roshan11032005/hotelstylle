import "./Mobile.css";

// ✅ Importing all assets properly
import bgPattern from "../assets/63_1084.svg";
import backIcon from "../assets/back.svg";
import logo from "../assets/icon.svg";
import hotelBg from "../assets/hotelBg.svg";
import hotelFg from "../assets/hotelFg.svg";
import hotelFg1 from "../assets/hotelFg1.svg";
import idBg from "../assets/idBg.svg";
import homeIndicator from "../assets/idFg.svg"; // ✅ Fixed

const App = () => {
  return (
    <section id="portal" className="portal-screen">
      <img src={bgPattern} alt="Background pattern" className="background-pattern" />

      <div className="content-wrapper">
        <header className="portal-header">
          <a href="#" aria-label="Go back">
            <img src={backIcon} alt="Back icon" />
          </a>
          <a href="#" aria-label="Aadhaar Home">
            <img src={logo} alt="Aadhaar Logo" className="logo" />
          </a>
        </header>

        <main className="portal-main">
          <div className="headline">
            <h1>Namaste,</h1>
            <p>Choose a portal</p>
          </div>

          <div className="card-list">
            {/* ✅ Hotel Check-in */}
            <article className="card">
              <div className="card-text">
                <h2>Hotel Check-in</h2>
                <p>Skip the queues and check in easily with our partner hotels.</p>
              </div>
              <div className="card-illustration">
                <img src={hotelBg} alt="Hotel illustration" className="illustration-bg" />
                <img src={hotelFg} alt="Hotel foreground" className="illustration-fg-1" />
              </div>
            </article>
                <article className="card">
              <div className="card-text">
                <h2 style={{ color: 'blue' }}>No Face Authentication Needed</h2>
                <h2>Hotel Check-in</h2>
                <p>Skip the queues and check in easily with our partner hotels.</p>
              </div>
              <div className="card-illustration">
                <img src={hotelBg} alt="Hotel illustration" className="illustration-bg" />
                <img src={hotelFg1} alt="Hotel foreground" className="illustration-fg-1" />
              </div>
            </article>

            {/* ✅ Age Verification */}
            <article className="card">
              <div className="card-text">
                <h2>Age Verification</h2>
                <p>Confirm your age to access movies, bars, and more.</p>
              </div>
              <div className="card-illustration1">
                <img src={idBg} alt="ID background" className="illustration-bg illustration-id" />
             
              </div>
            </article>
          </div>
        </main>

      
      </div>
    </section>
  );
};

export default App;
