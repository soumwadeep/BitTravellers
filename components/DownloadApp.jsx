"use client";

import { useState, useEffect } from "react";
const DownloadApp = () => {
  // PWA Install
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  useEffect(() => {
    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    return () => {
      window.removeEventListener(
        "beforeinstallprompt",
        handleBeforeInstallPrompt
      );
    };
  }, []);
  const handleInstall = async () => {
    if (deferredPrompt && deferredPrompt.prompt) {
      try {
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        if (outcome === "accepted") {
          setDeferredPrompt(null);
        }
      } catch (error) {
        console.error("Error during app installation:", error);
      }
    }
  };
  return (
    <center>
      <button
        className="btn btn-success text-center m-2"
        onClick={handleInstall}
      >
        <i className="bi bi-download"></i> Download Our App
      </button>
    </center>
  );
};

export default DownloadApp;
