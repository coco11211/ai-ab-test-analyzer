import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('electronAPI', {
  selectFile: () => ipcRenderer.invoke('select-file'),
  saveFile: (data: { content: string; fileName: string; fileType: string }) =>
    ipcRenderer.invoke('save-file', data),
  saveConfig: (config: string) => ipcRenderer.invoke('save-config', config),
  loadConfig: () => ipcRenderer.invoke('load-config'),
});
