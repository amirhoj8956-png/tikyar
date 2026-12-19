const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('tikyarAPI', {
  notify: (title, body) => ipcRenderer.invoke('show-notification', { title, body })
});
