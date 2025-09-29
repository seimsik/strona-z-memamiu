const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    const imagesDir = path.join(__dirname, 'public', 'images');
    fs.readdir(imagesDir, (err, files) => {
        if (err) {
            return res.status(500).send('Błąd serwera');
        }
        const imageFiles = files.filter(f => /\.(jpg|jpeg|png|gif)$/i.test(f));
        if (imageFiles.length === 0) {
            return res.send('<h2>Brak obrazków w puli!</h2>');
        }
        const randomImage = imageFiles[Math.floor(Math.random() * imageFiles.length)];
        res.send(`
            <!DOCTYPE html>
            <html lang="pl">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Losowy Obrazek</title>
                <link rel="stylesheet" href="/style.css">
            </head>
            <body>
                <div class="container">
                    <h1>Losowy obrazek</h1>
                    <img src="/images/${randomImage}" alt="Losowy obrazek" class="main-img" />
                    <button onclick="location.reload()">Wylosuj ponownie</button>
                </div>
            </body>
            </html>
        `);
    });
});

app.listen(PORT, () => {
    console.log(`Serwer działa na http://localhost:${PORT}`);
});
