import { useEffect, useState } from "react";
import "./App.css";

import logo from "./assets/logo.png";
import radarClose from "./assets/radar-close.png";
import radarFar from "./assets/radar-far.png";
import radarFound from "./assets/radar-found.png";

function App() {
  const [screen, setScreen] = useState("landing");
  const [farClicks, setFarClicks] = useState(0);
  const [closeClicks, setCloseClicks] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [animateVisual, setAnimateVisual] = useState(false);

  useEffect(() => {
    if (screen !== "home" && screen !== "landing") {
      setAnimateVisual(false);
      const t = setTimeout(() => setAnimateVisual(true), 30);
      return () => clearTimeout(t);
    }
  }, [screen]);

  const vibrate = () => {
    if (navigator.vibrate) {
      navigator.vibrate([120, 60, 160]);
    }
  };

  const delayedScreenChange = (nextScreen) => {
    setIsTransitioning(true);
    setTimeout(() => {
      setScreen(nextScreen);
      setIsTransitioning(false);
    }, 320);
  };

  const handleBuzz = () => {
    if (isTransitioning) return;

    if (screen === "home") {
      vibrate();
      delayedScreenChange("buzz-far");
      setFarClicks(1);
      setCloseClicks(0);
      return;
    }

    if (screen === "buzz-far") {
      vibrate();
      const next = farClicks + 1;

      if (next >= 3) {
        setFarClicks(0);
        delayedScreenChange("buzz-close");
      } else {
        setFarClicks(next);
      }
      return;
    }

    if (screen === "buzz-close") {
      vibrate();
      const next = closeClicks + 1;

      if (next >= 3) {
        setCloseClicks(0);
        delayedScreenChange("buzz-found");
      } else {
        setCloseClicks(next);
      }
      return;
    }

    if (screen === "buzz-found") {
      setFarClicks(0);
      setCloseClicks(0);
      delayedScreenChange("home");
    }
  };

  const getCenterContent = () => {
    if (screen === "buzz-far") {
      return (
        <div className={`statusBlock ${animateVisual ? "show" : ""}`}>
          <div className="visualGlow farGlow"></div>
          <img src={radarFar} alt="Far from chip" className="statusImage" />
        </div>
      );
    }

    if (screen === "buzz-close") {
      return (
        <div className={`statusBlock ${animateVisual ? "show" : ""}`}>
          <div className="visualGlow closeGlow"></div>
          <img src={radarClose} alt="Close to chip" className="statusImage" />
        </div>
      );
    }

    if (screen === "buzz-found") {
      return (
        <div className={`statusBlock ${animateVisual ? "show" : ""}`}>
          <div className="visualGlow foundGlow"></div>
          <img src={radarFound} alt="Chip found" className="statusImage" />
        </div>
      );
    }

    return <div className="emptyMiddle"></div>;
  };

  if (screen === "landing") {
    return (
      <div className="app landingScreen" onClick={() => setScreen("home")}>
        <div className="backgroundOrbs">
          <div className="orb orb1"></div>
          <div className="orb orb2"></div>
          <div className="orb orb3"></div>
        </div>

        <div className="landingContent">
          <img src={logo} alt="KeyBee" className="landingLogo" />
          <p className="landingText">Tap anywhere to start</p>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <div className="backgroundOrbs">
        <div className="orb orb1"></div>
        <div className="orb orb2"></div>
        <div className="orb orb3"></div>
      </div>

      <div className="phoneShell">
        <div className="topSection">
          <img src={logo} alt="KeyBee" className="headerLogo" />

          <h1 className="headline">
            Hey! Lost your keys again?
            <br />
            We got you!
          </h1>

          {screen === "home" ? (
            <>
              <div className="buttonBlock">
                <p className="buttonLabel">Connect to your Chip</p>
                <button className="modeButton" type="button">
                  Pairing Mode
                </button>
              </div>

              <div className="buttonBlock">
                <p className="buttonLabel">See my Chip Location</p>
                <button className="modeButton" type="button">
                  Map Mode
                </button>
              </div>
            </>
          ) : (
            <div className="buttonBlock singleMapBlock">
              <p className="buttonLabel">See my Chip Location</p>
              <button className="modeButton" type="button">
                Map Mode
              </button>
            </div>
          )}
        </div>

        <div className="middleSection">{getCenterContent()}</div>

        <div className="bottomSection">
          <p className="buttonLabel bottomLabel">Find your Chip</p>

          <button
            className={`buzzButton ${isTransitioning ? "disabled" : ""}`}
            type="button"
            onClick={handleBuzz}
          >
            {screen === "buzz-found" ? "Start Again" : "Buzz ME!"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;