(() => {
  "use strict";

  const INSTALL_BUTTON_ID = "reksarasa-install-button";
  let deferredInstallPrompt = null;

  function isStandalone() {
    return window.matchMedia("(display-mode: standalone)").matches ||
      window.navigator.standalone === true;
  }

  function isIOS() {
    return /iphone|ipad|ipod/i.test(window.navigator.userAgent) &&
      !window.MSStream;
  }

  function createInstallButton() {
    if (document.getElementById(INSTALL_BUTTON_ID) || isStandalone()) return;

    const button = document.createElement("button");
    button.id = INSTALL_BUTTON_ID;
    button.type = "button";
    button.className = "reksarasa-install-button";
    button.textContent = "Install aplikasi";
    button.setAttribute("aria-label", "Install aplikasi Reksarasa");
    button.hidden = true;
    document.body.appendChild(button);

    button.addEventListener("click", async () => {
      if (deferredInstallPrompt) {
        deferredInstallPrompt.prompt();
        const choice = await deferredInstallPrompt.userChoice;
        if (choice && choice.outcome === "accepted") {
          button.hidden = true;
        }
        deferredInstallPrompt = null;
        return;
      }

      if (isIOS()) {
        window.alert(
          'Untuk memasang Reksarasa di iPhone/iPad:\n' +
          '1. Ketuk tombol Share (Bagikan) di Safari.\n' +
          '2. Pilih "Add to Home Screen" / "Tambahkan ke Layar Utama".\n' +
          '3. Ketuk "Add" / "Tambahkan".'
        );
      }
    });
  }

  function setupInstallPrompt() {
    createInstallButton();
    const button = document.getElementById(INSTALL_BUTTON_ID);
    if (!button) return;

    if (isIOS() && !isStandalone()) {
      button.hidden = false;
      button.textContent = "Cara pasang";
    }

    window.addEventListener("beforeinstallprompt", (event) => {
      event.preventDefault();
      deferredInstallPrompt = event;
      button.hidden = false;
      button.textContent = "Install aplikasi";
    });

    window.addEventListener("appinstalled", () => {
      deferredInstallPrompt = null;
      button.hidden = true;
    });
  }

  function registerServiceWorker() {
    if (!("serviceWorker" in navigator)) return;

    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./service-worker.js", { scope: "./" })
        .then((registration) => {
          console.info("REKSARASA PWA aktif", registration.scope);
        })
        .catch((error) => {
          console.error("REKSARASA PWA gagal diaktifkan:", error);
        });
    }, { once: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setupInstallPrompt, { once: true });
  } else {
    setupInstallPrompt();
  }

  registerServiceWorker();
})();
