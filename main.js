
const { app, BrowserWindow, WebContentsView, session } = require('electron');

const GAME_URL = 'https://kingdomwuaze.online/play.html';

let win;
const accounts = [];

function layout() {
  const [width, height] = win.getContentSize();

  const cols = 5;
  const rows = 2;
  const gap = 3;
  const cellWidth = Math.floor((width - gap * 4) / 5);
  const cellHeight = Math.floor((height - gap) / 2);

  accounts.forEach((view, i) => {
    const col = i % 5;
    const row = Math.floor(i / 5);

    view.setBounds({
      x: col * (cellWidth + gap),
      y: row * (cellHeight + gap),
      width: cellWidth,
      height: cellHeight
    });
  });
}

function createApp() {
  win = new BrowserWindow({
    width: 1600,
    height: 900,
    minWidth: 1000,
    minHeight: 600,
    title: 'KW 10 Akun PC',
    backgroundColor: '#111111'
  });

  for (let i = 1; i <= 10; i++) {
    const accountSession = session.fromPartition(`persist:akun${i}`);

    const view = new WebContentsView({
      webPreferences: {
        session: accountSession,
        nodeIntegration: false,
        contextIsolation: true
      }
    });

    win.contentView.addChildView(view);
    accounts.push(view);

    view.webContents.loadURL(GAME_URL);
  }

  layout();
  win.on('resize', layout);

  win.on('closed', () => {
    accounts.length = 0;
    win = null;
  });
}

app.whenReady().then(createApp);

app.on('window-all-closed', () => {
  app.quit();
});
