import { app, BrowserWindow, ipcMain, dialog } from 'electron';
import * as path from 'path';
import * as fs from 'fs';

let mainWindow: BrowserWindow | null = null;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1000,
    minHeight: 700,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js'),
    },
    backgroundColor: '#ffffff',
    show: false,
    frame: true,
    titleBarStyle: 'default',
  });

  // Load the app
  if (process.env.NODE_ENV === 'development') {
    mainWindow.loadURL('http://localhost:5173');
    mainWindow.webContents.openDevTools();
  } else {
    mainWindow.loadFile(path.join(__dirname, '../react/index.html'));
  }

  mainWindow.once('ready-to-show', () => {
    mainWindow?.show();
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// IPC Handlers
ipcMain.handle('select-file', async () => {
  const result = await dialog.showOpenDialog({
    properties: ['openFile'],
    filters: [
      { name: 'CSV Files', extensions: ['csv'] },
      { name: 'JSON Files', extensions: ['json'] },
      { name: 'All Files', extensions: ['*'] },
    ],
  });

  if (!result.canceled && result.filePaths.length > 0) {
    const filePath = result.filePaths[0];
    const content = fs.readFileSync(filePath, 'utf-8');
    return {
      success: true,
      filePath,
      content,
      fileName: path.basename(filePath),
    };
  }

  return { success: false };
});

ipcMain.handle('save-file', async (_event, data: { content: string; fileName: string; fileType: string }) => {
  const filters: { name: string; extensions: string[] }[] = [];

  if (data.fileType === 'csv') {
    filters.push({ name: 'CSV Files', extensions: ['csv'] });
  } else if (data.fileType === 'json') {
    filters.push({ name: 'JSON Files', extensions: ['json'] });
  } else if (data.fileType === 'pdf') {
    filters.push({ name: 'PDF Files', extensions: ['pdf'] });
  }

  filters.push({ name: 'All Files', extensions: ['*'] });

  const result = await dialog.showSaveDialog({
    defaultPath: data.fileName,
    filters,
  });

  if (!result.canceled && result.filePath) {
    fs.writeFileSync(result.filePath, data.content);
    return { success: true, filePath: result.filePath };
  }

  return { success: false };
});

ipcMain.handle('save-config', async (_event, config: string) => {
  const userDataPath = app.getPath('userData');
  const configPath = path.join(userDataPath, 'config.json');

  try {
    fs.writeFileSync(configPath, config, 'utf-8');
    return { success: true };
  } catch (error) {
    return { success: false, error: (error as Error).message };
  }
});

ipcMain.handle('load-config', async () => {
  const userDataPath = app.getPath('userData');
  const configPath = path.join(userDataPath, 'config.json');

  try {
    if (fs.existsSync(configPath)) {
      const content = fs.readFileSync(configPath, 'utf-8');
      return { success: true, config: content };
    }
    return { success: false, error: 'Config file not found' };
  } catch (error) {
    return { success: false, error: (error as Error).message };
  }
});
