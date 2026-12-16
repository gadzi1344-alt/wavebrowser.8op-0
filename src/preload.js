const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("wave", {
  openExternal: (url) => ipcRenderer.invoke("wave:open-external", url)
});
