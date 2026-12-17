const { app, BrowserWindow, shell, Menu, dialog } = require("electron");
const path = require("path");
const fs = require("fs");

const cfg = JSON.parse(fs.readFileSync(path.join(__dirname, "config.json"), "utf8"));
const APP_URL = cfg.appUrl;
const APP_ORIGIN = new URL(APP_URL).origin;

if (!app.requestSingleInstanceLock()) app.quit();

let win;
function createWindow() {
  win = new BrowserWindow({
    width: 1280,
    height: 820,
    minWidth: 900,
    minHeight: 600,
    backgroundColor: "#ffffff",
    icon: path.join(__dirname, "build", "icon.ico"),
    autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true, preload: path.join(__dirname, "preload.js") },
  });
  Menu.setApplicationMenu(null);
  win.loadURL(APP_URL);

  // external links open in the normal browser; app pages stay inside
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith(APP_ORIGIN)) return { action: "allow" };
    shell.openExternal(url);
    return { action: "deny" };
  });
  win.webContents.on("will-navigate", (e, url) => {
    if (!url.startsWith(APP_ORIGIN)) { e.preventDefault(); shell.openExternal(url); }
  });

  win.webContents.on("did-fail-load", (_e, code, desc, _url, isMain) => {
    if (!isMain || code === -3) return;
    const html = `<body style="font-family:Segoe UI,sans-serif;text-align:center;padding:15vh 20px;color:#8d2525">
      <h2>Internet connection nahi mila</h2><p>${desc}</p>
      <button onclick="location.href='${APP_URL}'" style="padding:10px 22px;font-size:16px;background:#8d2525;color:#fff;border:0;border-radius:8px;cursor:pointer">Retry</button></body>`;
    win.loadURL("data:text/html;charset=utf-8," + encodeURIComponent(html));
  });

  // PDF / file downloads -> ask where to save
  win.webContents.session.on("will-download", (_e, item) => {
    item.once("done", (_ev, state) => {
      if (state === "completed") shell.showItemInFolder(item.getSavePath());
    });
  });
}

app.on("second-instance", () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
app.whenReady().then(createWindow);
app.on("window-all-closed", () => app.quit());
