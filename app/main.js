// Particle Incremental desktop app.
// Loads the game from the website so every update arrives without reinstalling;
// the game's own offline cache keeps it playable without internet, and a bundled copy is the last fallback.
const { app, BrowserWindow, shell } = require('electron');
const path = require('path');
const GAME_URL = require('./channel.json').url; // play/ for the main app, beta/ for the tester app

function createWindow() {
  const win = new BrowserWindow({
    width: 1280, height: 820, minWidth: 380, minHeight: 600,
    backgroundColor: '#060718', title: 'Particle Incremental', autoHideMenuBar: true,
    icon: path.join(__dirname, 'offline', 'icon-512.png'),
    webPreferences: { contextIsolation: true, sandbox: true }
  });
  let fellBack = false;
  win.webContents.on('did-fail-load', (_e, code, _desc, url, isMainFrame) => {
    if (isMainFrame && !fellBack && code !== -3) { fellBack = true; win.loadFile(path.join(__dirname, 'offline', 'index.html')); }
  });
  // links to other sites open in the normal browser
  win.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', (e, url) => { if (!url.startsWith(GAME_URL) && !url.startsWith('file:')) { e.preventDefault(); shell.openExternal(url); } });
  win.loadURL(GAME_URL);
}
app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
