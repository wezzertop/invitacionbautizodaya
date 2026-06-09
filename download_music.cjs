const https = require('https');
const fs = require('fs');

const options = {
  hostname: 'upload.wikimedia.org',
  path: '/wikipedia/commons/3/30/J._S._Bach_-_Air_on_the_G_String.ogg',
  headers: {
    'User-Agent': 'Node.js/Downloader (test@example.com)'
  }
};

const req = https.get(options, (res) => {
  if (res.statusCode === 200) {
    const file = fs.createWriteStream('public/music.ogg');
    res.pipe(file);
    file.on('finish', () => {
      file.close();
      console.log('Download complete.');
    });
  } else {
    console.log(`Failed with status: ${res.statusCode}`);
    if (res.statusCode === 301 || res.statusCode === 302) {
       console.log('Redirect location:', res.headers.location);
    }
  }
});

req.on('error', (e) => {
  console.error(e);
});
