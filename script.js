import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [showPopup, setShowPopup] = useState(false);

  // Fake loading bar animation
  useEffect(() => {
    let interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setLoading(false);
          setTimeout(() => setShowPopup(true), 800);
          return 100;
        }
        return p + 2;
      });
    }, 80);

    return () => clearInterval(interval);
  }, []);

  // Optional sound effect
  useEffect(() => {
    if (!loading) {
      const audio = new Audio("/boot-sound.mp3");
      audio.volume = 0.4;
      audio.play().catch(() => {});
    }
  }, [loading]);

  return (
    <div className="boot-screen">
      <h1 className="logo fade-in">DexOS</h1>
      <p className="status fade-in-delay">Initializing system modules...</p>

      {/* Loading bar */}
      {loading && (
        <div className="loading-container">
          <div className="loading-bar" style={{ width: `${progress}%` }}></div>
        </div>
      )}

      {/* Popup */}
      {showPopup && (
        <div className="popup">
          <div className="popup-box slide-up">
            <h2>DexOS</h2>
            <p>System boot complete. Restart required.</p>
            <button onClick={() => setShowPopup(false)}>Restart</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
