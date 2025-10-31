// NOTE: In a real-world application, you would replace or define ASSET_PATH.
// For this conversion, it's kept as a placeholder string to be exact.
const ASSET_PATH = '../assets';
import logo from "../assets/icon.svg";
import bgPattern from "../assets/63_1084.svg";
import appstore from "../assets/appstore.svg"
import playstore from "../assets/playstore.svg"
import Arrow from "../assets/arrow.svg"
import Bigblue from "../assets/bigbluepants.svg"
import Biggirl from "../assets/biggirl.svg"
import Id from "../assets/idBg.svg"
const AadhaarHeroSection = () => {
  return (
    <>
      <header className="header-section">
        <div className="container header-container">
          <a href="#hero" className="logo">
            <img src={logo} alt="Aadhaar Logo" />
            <span className="logo-text">Aadhaar ID Gateway</span>
          </a>
          <a href="#" className="demo-button">Request a demo</a>
        </div>
      </header>

      <main>
        <section id="hero" className="hero-section">
          {/* BACKGROUND VECTORS: FIXED position is handled in CSS */}
          <div className="background-vectors">
            <img src={bgPattern} className="bg-vector bg-vector-1" alt="" />
            <img src={bgPattern} className="bg-vector bg-vector-2" alt="" />
          </div>
          <div className="container hero-container">
            <div className="hero-left">
              <div className="hero-text">
                <h1 className="headline-main">Namaste,</h1>
                <h2 className="headline-sub">Your Aadhaar is Your Key.</h2>
                <p className="headline-description">Seamless Digital Verification for Everyday Use</p>
              </div>
              <div className="app-downloads">
                <p className="app-download-title">Download the Aadhaar App</p>
                <div className="app-buttons">
                  <a href="#"><img src={appstore} alt="Download on the App Store" /></a>
                  <a href="#"><img src={playstore} alt="Get it on Google Play" /></a>
                </div>
              </div>
            </div>
            {/* HERO RIGHT: This container will manage the horizontal scroll */}
            <div className="hero-right">
              <div className="cards-wrapper">
                
                {/* Card 1 */}
                <article className="card">
                  <img src={Arrow} alt="Arrow Icon" className="card-arrow" />
                  <div className="card-illustration">
                    <img
                      src={Biggirl}
                      alt="Hotel Check-in Illustration"
                      className="illustration-base"
                      style={{ left: '22.5px', top: '0', width: '194.8px', height: '222.2px' }}
                    />
                    <img
                      src={Bigblue}
                      alt=""
                      className="illustration-overlay"
                      style={{ left: '98.9px', top: '104.3px', width: '69px', height: '106.2px' }}
                    />
                  </div>
                  <div className="card-content">
                    <span className="pill">No Face Authentication Needed</span>
                    <h3 className="card-title">Hotel Check-In</h3>
                  <p className="card-description">Skip the queues and check in easily with our partner hotels.</p>
                  </div>
                </article>
                
                {/* Card 2 */}
                <article className="card">
                  <img src={Arrow} alt="Arrow Icon" className="card-arrow" />
                  <div className="card-illustration">
                    <img
                      src={Biggirl}
                      alt="Hotel Check-in Illustration"
                      className="illustration-base"
                      style={{ left: '22px', top: '21.4px', width: '194.8px', height: '222.2px' }}
                    />
                    <img
                      src={Bigblue}
                      alt=""
                      className="illustration-overlay"
                      style={{ left: '98.4px', top: '125.7px', width: '69px', height: '106.2px' }}
                    />
                  </div>
                  <div className="card-content">
                    <h3 className="card-title">Hotel Check-In</h3>
                    <p className="card-description">Skip the queues and check in easily with our partner hotels.</p>
                  </div>
                </article>
                
                {/* Card 3 */}
                <article className="card">
                  <img src={Arrow} alt="Arrow Icon" className="card-arrow" />
                  <div className="card-illustration">
                    <img
                      src={Id}
                      alt="Age Verification Illustration"
                      className="illustration-base"
                      style={{ left: '22.7px', top: '0', width: '181.6px', height: '251.3px' }}
                    />
                  
                  </div>
                  <div className="card-content">
                    <h3 className="card-title">Age Verification</h3>
                    <p className="card-description">Confirm your age to access movies, bars, and more.</p>
                  </div>
                </article>

              </div>
            </div>
          </div>
        </section>
      </main>
      
      <style>
        {`
        
          :root {
            --color-primary-text: #2d343f;
            --color-secondary-text: #2c353e;
            --color-accent-brown: #875e37;
            --color-accent-light-brown: #a07852;
            --color-card-title: #343434;
            --color-card-description: rgba(45, 52, 63, 0.72);
            --color-pill-text: #3491fc;
            --color-pill-bg: rgba(52, 145, 252, 0.09);
            --color-white: #ffffff;
            --font-primary: 'Noto Sans', sans-serif;
            --font-secondary: 'Geist', sans-serif;
            --font-tertiary: 'SF Pro', sans-serif;
          }

          body {
            margin: 0;
            font-family: var(--font-primary);
            background-color: var(--color-white);
            color: var(--color-primary-text);
            overflow-y: auto;
            /* Prevents the global horizontal scrollbar when only the card section should scroll */
            overflow-x: hidden; 
             position: relative;
          }

          * {
            box-sizing: border-box;
          }

          h1, h2, h3, p {
            margin: 0;
          }

          a {
            text-decoration: none;
            color: inherit;
          }

          .container {
            max-width: 1440px;
            margin-left: auto;
            margin-right: auto;
            padding-left: 52px;
            padding-right: 52px;
          }

          @media (max-width: 768px) {
            .container {
              padding-left: 24px;
              padding-right: 24px;
            }
          }

          .header-section {
            padding-top: 36px;
            position: relative;
            z-index: 10;
          }

          .header-container {
            display: flex;
            justify-content: space-between;
            align-items: center;
          }

          .logo {
            display: flex;
            align-items: center;
            gap: 15px;
          }

          .logo img {
            width: 64px;
            height: 43px;
          }

          .logo-text {
            font-family: var(--font-primary);
            font-weight: 700;
            font-size: 20px;
            color: var(--color-primary-text);
            letter-spacing: 0.4px;
          }

          .demo-button {
            background-color: var(--color-primary-text);
            color: var(--color-white);
            font-family: var(--font-secondary);
            font-size: 13.6px;
            padding: 5.5px 22.6px;
            border-radius: 24px;
            line-height: 21px;
            text-align: center;
            transition: opacity 0.3s;
          }

          .demo-button:hover {
            opacity: 0.9;
          }

          @media (max-width: 768px) {
            .header-container {
              flex-direction: column;
              gap: 20px;
            }
          }

          .hero-section {
            position: relative;
          }

          .background-vectors {
            /* FIX: Ensures the background stays put */
            position: fixed; 
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 0;
          }

          .bg-vector {
            position: absolute;
            opacity: 0.7;
            pointer-events: none;
          }

          .bg-vector-1 {
            width: 895px;
            height: 885px;
            top: -295px;
            left: -329px;
            transform: rotate(-148.37deg);
          }

          .bg-vector-2 {
            width: 1456px;
            height: 1471px;
            top: -195px;
            left: 425px;
            transform: rotate(-58.69deg);
          }

          .hero-container {
            position: relative;
            z-index: 1;
            display: flex;
            align-items: center;
            gap: 100px;
            padding-top: 130px;
            padding-bottom: 130px;
          }

          .hero-left {
            display: flex;
            flex-direction: column;
            gap: 72px;
            flex-shrink: 0;
            width: 421px;
          }

          .hero-text {
            display: flex;
            flex-direction: column;
            gap: 6px;
          }

          .headline-main {
            font-family: var(--font-primary);
            font-weight: 700;
            font-size: 40px;
            line-height: 52px;
            letter-spacing: -0.8px;
            color: var(--color-accent-brown);
          }

          .headline-sub {
            font-family: var(--font-primary);
            font-weight: 600;
            font-size: 24px;
            line-height: 33px;
            letter-spacing: 0.48px;
            color: var(--color-secondary-text);
            margin-top: 6px;
          }

          .headline-description {
            font-family: var(--font-primary);
            font-weight: 600;
            font-size: 14px;
            line-height: 19px;
            letter-spacing: 0.28px;
            color: var(--color-primary-text);
            margin-top: 14.5px;
          }

          .app-downloads {
            display: flex;
            flex-direction: column;
            gap: 16px;
          }

          .app-download-title {
            font-family: var(--font-tertiary);
            font-weight: 590;
            font-size: 16px;
            line-height: 19px;
            letter-spacing: 0.32px;
            color: var(--color-accent-light-brown);
          }

          .app-buttons {
            display: flex;
            align-items: center;
            gap: 5px;
          }

          .app-buttons a img {
            height: 37px;
            transition: transform 0.2s;
          }
          .app-buttons a:hover img {
            transform: scale(1.05);
          }

          .hero-right {
            flex-grow: 1;
            min-width: 0;
            /* FIX: Enables horizontal scroll on this container */
            overflow-x: auto; 
          }

          .cards-wrapper {
            display: flex;
            gap: 22px;
            /* FIX: Forces cards to stay in a row, triggering scroll */
            flex-wrap: nowrap; 
            min-width: min-content; /* Ensures content dictates minimum width */
          }

          .card {
            background-color: var(--color-white);
            border-radius: 11.1px;
            box-shadow: 0px 7px 42px 0px rgba(0, 0, 0, 0.15);
            width: 420.5px;
            height: 437.3px;
            position: relative;
            flex-shrink: 0; /* Ensures the card doesn't shrink when space runs out */
            overflow: hidden;
            display: flex;
            flex-direction: column;
          }

          .card-arrow {
            position: absolute;
            top: 34px;
            right: 25px;
            width: 60.3px;
            height: 60.3px;
          
           
          }

          .card-illustration {
            position: relative;
            height: 222px;
            margin: 23px 0 40px;
          }
          
          .card-illustration img {
            position: absolute;
          }

          .card-content {
            padding: 0 22px 24px;
            display: flex;
            flex-direction: column;
            gap: 13px;
          }

          .pill {
            background-color: var(--color-pill-bg);
            border-radius: 4.6px;
            padding: 4.5px 9.1px;
            color: var(--color-pill-text);
            font-family: var(--font-secondary);
            font-weight: 700;
            font-size: 11.4px;
            line-height: 1.3;
            align-self: flex-start;
            margin-bottom: -9px;
          }

          .card-title {
            font-family: var(--font-primary);
            font-weight: 600;
            font-size: 22.2px;
            line-height: 1.5;
            color: var(--color-card-title);
          }

          .card-description {
            font-family: var(--font-primary);
            font-weight: 500;
            font-size: 16.7px;
            line-height: 1.33;
            color: var(--color-card-description);
          }

          @media (max-width: 1350px) {
            .hero-container {
              flex-direction: column;
              align-items: center;
              text-align: center;
              gap: 60px;
            }
            .hero-left {
              width: 100%;
              max-width: 500px;
              align-items: center;
            }
            .cards-wrapper {
              justify-content: flex-start;
              flex-wrap: nowrap;
            }
            .hero-right {
                width: 100%;
            }
          }

          @media (max-width: 992px) {
            .cards-wrapper {
              padding-left: 24px; /* Adjust padding for scrollable content on mobile */
              align-items: flex-start;
            }
          }

          @media (max-width: 480px) {
            .card {
              width: 100%;
              height: auto;
            }
            .headline-main {
              font-size: 32px;
            }
            .headline-sub {
              font-size: 20px;
            }
          }
        `}
      </style>
    </>
  );
};

export default AadhaarHeroSection;