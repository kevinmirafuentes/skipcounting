const { app, BrowserWindow } = require('electron')

const createWindow = () => {
  const win = new BrowserWindow({
    height: 715,
    width: 1200,
    minWidth: 600,
    minHeight: 200,
    center: true,
    show: false
  })
  win.maximize()
  win.show()
  win.loadFile('index.html')
}

app.whenReady().then(() => {
    createWindow()

    app.on('activate', function () {
        if (BrowserWindow.getAllWindows().length === 0) createWindow()
    }) 
})

app.on('window-all-closed', () => {
if (process.platform !== 'darwin') app.quit()
})