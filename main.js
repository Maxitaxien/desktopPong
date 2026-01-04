const { app, BrowserWindow, globalShortcut } = require("electron");

app.disableHardwareAcceleration();
let win;

app.whenReady().then(() => {
  win = new BrowserWindow({
    show: false,
    frame: false,
    transparent: true,
    alwaysOnTop: true,
    fullscreen: false,
  });

  win.loadFile("index.html");
  win.maximize();

  globalShortcut.register("F10", () => {
    if (win.isVisible()) {
      win.hide();
    } else {
      win.show();
    }
  });
});

app.on("will-quit", () => {
  globalShortcut.unregisterAll();
});
