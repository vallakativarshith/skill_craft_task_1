'use strict';
const {app, BrowserWindow} = require('electron');
const path = require('path');

let mainWindow;
function createWindow(){
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
    }
  });

  // Load the local index.html
  const indexPath = path.join(__dirname, 'index.html');
  mainWindow.loadFile(indexPath);

  // Open devtools for debugging (enabled)
  mainWindow.webContents.openDevTools();

  mainWindow.on('closed', ()=>{ mainWindow = null; });
}

app.on('ready', createWindow);
app.on('window-all-closed', ()=>{ if(process.platform !== 'darwin') app.quit(); });
app.on('activate', ()=>{ if(mainWindow === null) createWindow(); });
