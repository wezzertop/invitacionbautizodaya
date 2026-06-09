const https = require('https');
const fs = require('fs');

const url = 'https://commons.wikimedia.org/w/api.php?action=query&list=allimages&aiprop=url&aimime=audio/mpeg&aistart=Ave_Maria&ailimit=5&format=json';

https.get(url, (res) => {
    let data = '';
    res.on('data', (chunk) => { data += chunk; });
    res.on('end', () => {
        try {
            const json = JSON.parse(data);
            console.log(JSON.stringify(json.query.allimages, null, 2));
        } catch (e) {
            console.error(e);
        }
    });
});
