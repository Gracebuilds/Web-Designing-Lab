const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    const currentTime = new Date().toLocaleString();

    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Dynamic Website</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    text-align: center;
                    background: #f2f2f2;
                    padding: 60px;
                }
                .container {
                    background: white;
                    padding: 40px;
                    border-radius: 10px;
                    max-width: 600px;
                    margin: auto;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>Welcome to My Dynamic Website</h1>
                <p>This page is generated using Node.js and Express.</p>
                <h3>Current Date and Time:</h3>
                <p>${currentTime}</p>
            </div>
        </body>
        </html>
    `);
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});