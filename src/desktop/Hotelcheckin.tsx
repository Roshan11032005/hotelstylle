import React from "react";

// ✅ Imported images
import bgImage from "../assets/hotelbackground.png";
import pvrLogo from "../assets/hotel-svgrepo-com.svg";
import aadhaarLogo from "../assets/icon.svg";
import qrCode from "../assets/Qr.svg";
import bg1 from "../assets/background.png";
import appstore from "../assets/appstore.svg"
import playstore from "../assets/playstore.svg"

const backgrounds = [bg1];

const CheckInPage = ({ bgIndex = 0 }) => {
  return (
    <>
      <style>{`
html, body, #root {
  height: 100%;
}

html {
  font-size: 62.5%;
  box-sizing: border-box;
}
*, *::before, *::after {
  box-sizing: inherit;
}
body {
  margin: 0;
  font-family: 'Inter', 'Geist', 'SF Pro', sans-serif;
  background-color:transparent;
}

a {
  text-decoration: none;
  color: inherit;
}
ul { list-style: none; margin: 0; padding: 0; }
h1,h2,h3,h4,p { margin: 0; }

#check-in-page {
  min-height: 100vh;
  position: relative;
}

.page-wrapper {
  width: 100%;
  height:100%;
  padding: 2.4rem 4.8rem;
  position: relative;
}


.background-container {
  position: absolute; 
  inset: 0;
  width: 100%; 
  height: 100%;
  z-index: -1;
  overflow: hidden;
}

.background-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.background-overlay {
  position: absolute;
  inset: 0;
  background-color: rgba(14, 14, 23, 0.4);
}

.site-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 9.6rem;
}
.logo {
  width: 6.4rem;
  height: 6.1rem;
}

.main-nav {
  background-color: rgba(1, 3, 20, 0.95);
  border: 1px solid rgba(255,255,255,0.2);
  border-radius: 2.6rem;
  padding: 1.2rem 2.4rem;
}
.main-nav ul {
  display: flex;
  align-items: center;
  gap: 2.1rem;
}
.main-nav a {
  color: #ffffff;
  font-size: 1.3rem;
  font-weight: 500;
  padding: 1rem 0.5rem;
}
.main-nav a.active {
  color: #ffcb05;
  font-weight: 900;
}

.btn-demo {
  background-color: #ffffff;
  border-radius: 2.4rem;
  padding: 0.8rem 2.4rem;
  font-size: 1.4rem;
  font-weight: 500;
}

.main-content {
  display: flex;
  align-items: flex-start;
  gap: 2.8rem;
}

.check-in-card {
  flex: 1;
  background-color: #ffffff;
  border-radius: 1.7rem;
  padding: 4.2rem;
  display: flex;
  flex-direction: column;
  gap: 4.2rem;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.powered-by {
  display: flex;
  align-items: center;
  gap: 1.4rem;
  font-size: 1.5rem;
}
.powered-by img { width: 4.2rem; }

.kiosk-info {
  background-color: rgba(255,152,88,0.09);
  border-radius: 0.7rem;
  padding: 0.7rem 1.4rem;
  color: #551800;
  font-size: 1.7rem;
}
   .app-buttons {
            display: flex;
            align-items: center;
            gap: 5px;
          }


.card-body {
  display: flex;
  align-items: center;
  gap: 4.2rem;
}

.info-text {
  flex-basis: 40%;
  display: flex;
  flex-direction: column;
  gap: 1.4rem;
}
.info-text h1 {
  font-size: 3.6rem;
}
.info-text p {
  font-size: 1.7rem;
}

.qr-code-container {
  flex: 1;
  background-color: #ffffff;
  border-radius: 2.9rem;
  padding: 1.9rem;
  display: flex;
  justify-content: center;
  align-items: center;
}
.qr-code-container img {
  width: 100%;
  max-width: 35.6rem;
}
.step-details {
  position: relative;
  padding-left: 2rem;
}

.step-details::before {
  content: "➜"; /* Blue arrow */
  position: absolute;
  left: 0;
  top: 0;
  color: #3491fc; /* Blue color */
  font-size: 1.4rem;
  font-weight: 700;
}

.instructions-card {
  width: 39.3rem;
  flex-shrink: 0;
  background: #fff;
  border-radius: 1.2rem;
  padding: 2.9rem;
  display: flex;
  flex-direction: column;
  gap: 3.2rem;
}

.steps-list { display: flex; flex-direction: column; gap: 2.5rem;list-style: none;  }

.step-number {
  background-color: #3491fc;
  color: #ffffff;
  width: 1.7rem; height: 1.7rem;
  border-radius: 50%;
  font-size: 1.2rem;
  display: inline-flex;
  justify-content: center;
  align-items: center;
}


  .step-description {
    color: rgba(27, 27, 52, 0.57);
    font-size: 1.4rem;
    padding-left: 2.4rem;
  }
.separator {
  height: 1px;
  background-color: rgba(0,0,0,0.1);
  border: none;
}

/* ✅ Mobile Responsive */
@media (max-width: 1200px) {
  .main-content {
    flex-direction: column;
    align-items: center;
  }
  .check-in-card, .instructions-card {
    width: 100%;
    max-width: 70rem;
  }
}
@media (max-width: 992px) {
  .site-header { flex-direction: column; gap: 2rem; padding-bottom: 4rem; }
  .card-body { flex-direction: column; text-align: center; }
}
@media (max-width: 768px) {
  .page-wrapper { padding: 2rem; }
  .main-nav ul { flex-wrap: wrap; justify-content: center; gap:1rem; }
  .check-in-card, .instructions-card { padding: 2rem; }
}
      `}</style>

      <section id="check-in-page">
        <div className="page-wrapper">

          {/* ✅ Background */}
          <div className="background-container">
            <img src={bgImage} className="background-image" alt="Background" />
            <div className="background-overlay" />
          </div>

          {/* Header */}
          <header className="site-header">
            <img src={pvrLogo} className="logo" alt="PVR Logo" />
            <nav className="main-nav">
              <ul>
                <li><a href="#">Home</a></li>
                <li><a href="#" className="active">Check-in</a></li>
                <li><a href="#">Customers</a></li>
                <li><a href="#">Location</a></li>
                <li><a href="#">Contact us</a></li>
              </ul>
            </nav>
            <a href="#" className="btn-demo">Request a demo</a>
          </header>

          {/* Main */}
          <main className="main-content">

            <div className="check-in-card">
              <div className="card-header">
                <div className="powered-by">
                  <span>Powered by:</span>
                  <img src={aadhaarLogo} alt="Aadhaar" />
                </div>
                <div className="kiosk-info">
                  <span>Kiosk #001</span>
                </div>
              </div>

              <div className="card-body">
                <div className="info-text">
                  <h1>Let’s get you verified!</h1>
                  <p>Scan and Check-In using your Aadhaar app</p>
                </div>
                <div className="qr-code-container">
                  <img src={qrCode} alt="QR Code" />
                </div>
              </div>
            </div>

            <aside className="instructions-card">
              <div>
                <h2>How to Check-In</h2>
                <p>Follow these steps for a seamless Hotel Room Check-In experience.</p>
              </div>

              <ol className="steps-list">
                <li>
                  <span className="step-number">1</span> <strong className="step-title">Open your Aadhaar App</strong>
                  <div className="step-description">
                    <p className="step-details">Launch the Aadhaar or UIDAI app on your phone</p>
                  </div>
                </li>
                <li>
                  <span className="step-number">2</span> <strong className="step-title">Scan the QR Code</strong>
                  <div className="step-description">
                    <p className="step-details">Use your camera to scan the code above</p>
                  </div>
                </li>
                <li>
                  <span className="step-number">3</span> <strong className="step-title">Verify your Identity</strong>
                  <div className="step-description">
                    <p className="step-details">Complete verification in the app</p>
                  </div>
                </li>
                <li>
                  <span className="step-number">4</span> <strong className="step-title">Check-In Complete</strong>
                  <div className="step-description">
                    <p className="step-details">Room details sent to your registered number</p>
                  </div>
                </li>
              </ol>

              <hr className="separator" />
              <div className="app-buttons">
<img src = {appstore}></img> <img src = {playstore}></img>
</div>
            </aside>

          </main>
        </div>
      </section>
    </>
  );
};

export default CheckInPage;
