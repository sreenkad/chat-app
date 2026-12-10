const express = require('express');
const { WebSocketServer } = require('ws');
const path = require('path');

const app = express();

app.get('/',(req, res)=>{
    res.sendFile(path.join(__dirname, 'public/index.html'));
});

const server= app.listen(3000, () => {
    console.log('Server running on port 3000');
});

const wss = new WebSocketServer({ server });

wss.on('connection', (socket) => {

    console.log("Client connected!");

    socket.on('message', (message) => {
        const data = JSON.parse(message.toString());

        console.log(data.username);
        console.log(data.message);
    });

    socket.on('close', () => {
        console.log("Client disconnected!");
    });

});