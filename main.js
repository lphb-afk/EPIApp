// main.js
const { app, BrowserWindow } = require('electron');
const path = require('path');
const { spawn } = require('child_process');

let mainWindow;
let backendProcess;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    },
    icon: path.join(__dirname, 'frontend', 'icon.png'), // (facultatif)
  });

  // Charger l'interface frontend du gestionnaire (par défaut)
  mainWindow.loadFile(path.join(__dirname, 'frontend', 'gestionnaire.html'));

  mainWindow.on('closed', () => {
    mainWindow = null;
    if (backendProcess) backendProcess.kill();
  });
}

// 🚀 Lancer le serveur backend automatiquement
function startBackend() {
  const backendPath = path.join(__dirname, 'index.js');
  backendProcess = spawn('node', [backendPath]);

  backendProcess.stdout.on('data', data => {
    console.log(`🟢 [Backend] ${data}`);
  });
  backendProcess.stderr.on('data', data => {
    console.error(`🔴 [Backend Error] ${data}`);
  });
}

app.whenReady().then(() => {
  startBackend();
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
