import background from "../assets/hotelbackground.png";
import aadhaarLogo from "../assets/icon.svg";
import Qr from "../assets/Qr.svg"

const CheckInPage = () => {
  return (
    <>
      <style>{`
        :root {
          --text-primary: #2c353e;
          --text-secondary: rgba(27, 27, 52, 0.57);
          --text-tertiary: #1b1b34;
          --text-white: #ffffff;
          --text-link: #3491fc;
          --bg-card: #ffffff;
          --bg-pill: rgba(202, 77, 0, 0.09);
          --pill-text: #551800;
          --primary-accent: #3491fc;
        }

        * {
          box-sizing: border-box;
        }
html, body {
  margin: 0;
  padding: 0;
  min-height: 100%;
  background: url(${background}) center / cover no-repeat fixed;
  font-family: 'Inter', 'SF Pro', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
}

body::before {
  content: "";
  position: fixed;
  inset: 0;
  background: rgba(14, 14, 23, 0.45);
  z-index: -1;
}


        .page-container {
          max-width: 360px;
          min-height: 800px;
          margin: 0 auto;
          background-size: cover;
          background-position: center top;
          background-repeat: no-repeat;
          position: relative;
          overflow: hidden;
        }
    .wrapper {
          width: 100%;
          padding: 30px 40px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 40px;
        }

        .page-container::before {
          content: '';
          position: absolute;
          inset: 0;
          background-color: rgba(14, 14, 23, 0.2);
          z-index: 1;
        }

        main {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
        }

        .hero-section main {
          padding: 14px 21px 32px 29px;
          gap: 76px;
        }

        .hero-content {
          display: flex;
          flex-direction: column;
          gap: 6px;
          color: var(--text-white);
        }

        .welcome-text {
          margin: 0;
          font-weight: 590;
          font-size: 20px;
          line-height: 1.2;
        }

        .location-title {
          margin: 0;
          font-weight: 700;
          font-size: 32px;
          line-height: 1.3;
        }

        .check-in-section {
          padding: 0 22.5px 24px;
          margin-top: -100px;
          position: relative;
          z-index: 3;
        }

        .card {
          background-color: var(--bg-card);
          border-radius: 10px;
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
.powered-by {
  display: flex;
  justify-content: flex-start;
  align-items: center;
  gap: 8px;
  width: 100%;
}
.powered-by-text {
  font-size: 9px;
  color: #000000;
  text-align: left;
}



        .aadhaar-logo {
          width: 24px;
          height: 16px;
        }

        .audi-pill {
          background-color: var(--bg-pill);
          color: var(--pill-text);
          padding: 4px 8px;
          border-radius: 4px;
          font-size: 10px;
        }
.card-header {
  display: flex;
  flex-direction: column;
  align-items: flex-start; /* ✅ forces left alignment */
  gap: 6px;
}

        .card-body {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .check-in-title {
          margin: 0;
          font-size: 20px;
          color: var(--text-primary);
        }

        .check-in-subtitle {
          margin: 0;
          font-size: 10px;
          color: var(--text-primary);
        }

        .qr-code-wrapper {
          display: flex;
          justify-content: center;
          align-items: center;
          padding-top: 16px;
        }

        .qr-code-card {
          background-color: var(--bg-card);
          border-radius: 15px;
          padding: 10px;
          box-shadow: 0.7px 3px 6.7px rgba(0,0,0,0.1);
        }

        .qr-code-image {
          width: 194px;
          height: 194px;
        }

        .card-footer {
          text-align: center;
        }

        .scan-caption {
          margin: 0;
          font-size: 15px;
          color: rgba(45, 52, 63, 0.8);
        }

        .movie-title {
          font-weight: 700;
          color: var(--text-link);
        }
.instructions-section {
  padding: 0 22.5px 40px;
 
  backdrop-filter: blur(2px);       /* ✅ Subtle blur over background */
  position: relative;
  z-index: 3;
}


        .steps-list {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 21px;
        }

        .step-number {
          background-color: var(--primary-accent);
          color: var(--text-white);
          width: 14px;
          height: 14px;
          border-radius: 50%;
          font-size: 10px;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .step-title {
          font-size: 10px;
          font-weight: 700;
          color: var(--text-tertiary);
        }

        .step-description {
          padding-left: 18px;
        }

        .step-details {
          margin: 0;
          font-size: 10px;
          color: var(--text-secondary);
        }
      `}</style>

      {/* ✅ HERO SECTION */}
      
    <section id="hero" className="hero-section">
  {/* ✅ Add this */}
    <main>
      <div className="hero-content">
        <br></br>
        <br></br>
        <br></br>
 <br>
 </br>
      </div>
    </main>
 
</section>

   

      {/* ✅ CHECK-IN CARD */}
      <section id="check-in" className="check-in-section">
          <div className="hero-content">
            <p className="welcome-text">Hey there, Welcome to</p>
        <h1 className="location-title">PVR DLF Avenue</h1>
           <br></br> 
           <br></br> 
            </div>

        <div className="card">
          
          <header className="card-header">
            <div className="powered-by">
              <span className="powered-by-text">Powered by:</span>
              <img className="aadhaar-logo" src={aadhaarLogo} alt="Aadhaar" />
            </div>
           
          </header>

          <div className="card-body">
            <h2 className="check-in-title">Let’s get you checked in!</h2>
            <p className="check-in-subtitle">Scan and Check-In using your Aadhaar app</p>

            <div className="qr-code-wrapper">
              <div className="qr-code-card">
              <img className="qr-code-image" src={Qr} alt="QR" />
              </div>
            </div>
          </div>

          <footer className="card-footer">
            <p className="scan-caption">
              Scan the QR for <span className="movie-title">Rocky aur Raani</span>
            </p>
          </footer>
        </div>
      </section>

      {/* ✅ INSTRUCTIONS SECTION */}
      <section id="instructions" className="instructions-section">
        <div className="card">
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
        </div>
      </section>
    </>
  );
};

export default CheckInPage;
