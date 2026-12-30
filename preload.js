const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('vitreumAPI', {
  minimizeWindow: () => ipcRenderer.send('window-action', 'minimize'),
  maximizeWindow: () => ipcRenderer.send('window-action', 'maximize'),
  closeWindow: () => ipcRenderer.send('window-action', 'close'),
  toggleAdBlock: (status) => ipcRenderer.send('toggle-adblock', status),
  clearCache: () => ipcRenderer.invoke('clear-cache'),
  openFolder: (filePath) => ipcRenderer.invoke('open-folder', filePath),
  
  performEditAction: (action, webContentsId, selectionText, isEditable) => ipcRenderer.send('perform-edit-action', { action, webContentsId, selectionText, isEditable }),
  copyLinkAddress: (linkURL) => ipcRenderer.send('copy-link-address', linkURL),
  copyText: (text) => ipcRenderer.invoke('clipboard-write-text', text),
  inspectElement: (webContentsId, x, y) => ipcRenderer.send('inspect-element', { webContentsId, x, y }),
  downloadUrl: (url, webContentsId) => ipcRenderer.send('download-url', { url, webContentsId }),
  copyImage: (webContentsId, x, y) => ipcRenderer.send('copy-image', { webContentsId, x, y }),
  onVpnDropped: (cb) => ipcRenderer.on('vpn-dropped', () => cb()),
  googleSignedIn: () => ipcRenderer.invoke('google-signed-in'),
  clearSiteData: () => ipcRenderer.invoke('clear-site-data'),
  getOfflineHtml: () => ipcRenderer.invoke('get-offline-html'),
  getOfflineUrl: () => ipcRenderer.sendSync('get-offline-url'),
  setRegion: (region) => ipcRenderer.send('set-region', region),

  parseVpnSub: (url) => ipcRenderer.invoke('vpn-parse-sub', url),
  connectVpn: (server) => ipcRenderer.invoke('vpn-connect', server),
  disconnectVpn: () => ipcRenderer.invoke('vpn-disconnect'),

  onDownloadStarted: (cb) => ipcRenderer.on('download-started', (e, data) => cb(data)),
  onDownloadProgress: (cb) => ipcRenderer.on('download-progress', (e, data) => cb(data)),
  onConfirmExit: (cb) => ipcRenderer.on('confirm-exit', (e, n) => cb(n)),
  confirmExit: () => ipcRenderer.send('confirm-exit-yes'),
  setFlags: (f) => ipcRenderer.send('set-flags', f),
  openDownloads: () => ipcRenderer.invoke('open-downloads'),
  downloadControl: (id, action) => ipcRenderer.send('download-control', { id, action }),
  onDownloadState: (cb) => ipcRenderer.on('download-state', (e, d) => cb(d)),
  onDownloadEnded: (cb) => ipcRenderer.on('download-ended', (e, d) => cb(d)),
  setWindowMaterial: (mode) => ipcRenderer.invoke('set-window-material', mode),
  factoryReset: () => ipcRenderer.invoke('factory-reset'),
  googleSignin: (mode) => ipcRenderer.invoke('google-signin', mode),
  onGoogleSigninDone: (cb) => ipcRenderer.on('google-signin-done', () => cb()),
  getAdblockStatus: () => ipcRenderer.invoke('get-adblock-status'),
  getAbout: () => ipcRenderer.invoke('get-about'),
  checkForUpdates: () => ipcRenderer.invoke('check-for-updates'),
  downloadUpdate: () => ipcRenderer.invoke('download-update'),
  installUpdate: () => ipcRenderer.invoke('install-update'),
  onUpdateDownloaded: (cb) => ipcRenderer.on('update-downloaded', () => cb()),
  getGfxCompat: () => ipcRenderer.invoke('get-gfx-compat'),
  setGfxCompat: (on) => ipcRenderer.send('set-gfx-compat', on),
  getDefaultSub: () => ipcRenderer.invoke('get-default-sub'),
  savePage: (webContentsId, kind) => ipcRenderer.invoke('save-page', { webContentsId, kind }),
  openFile: (filePath) => ipcRenderer.invoke('open-file', filePath),
  onShortcut: (cb) => ipcRenderer.on('shortcut', (e, name) => cb(name)),
  onDownloadIcon: (cb) => ipcRenderer.on('download-icon', (e, data) => cb(data)),
  onDownloadCompleted: (cb) => ipcRenderer.on('download-completed', (e, data) => cb(data)),
  onOpenInNewTab: (cb) => ipcRenderer.on('open-in-new-tab', (e, url) => cb(url)),
  onShowContextMenu: (cb) => ipcRenderer.on('show-context-menu', (e, params) => cb(params)),
  onHideContextMenu: (cb) => ipcRenderer.on('hide-context-menu', () => cb())
});

window.addEventListener('win-minimize', () => ipcRenderer.send('window-action', 'minimize'));
window.addEventListener('win-maximize', () => ipcRenderer.send('window-action', 'maximize'));
window.addEventListener('win-close', () => ipcRenderer.send('window-action', 'close'));