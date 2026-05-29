const WebSocket = require("ws");

const PORT = process.env.PORT || 8080;

const wss = new WebSocket.Server({ port: PORT });

wss.on("connection", (ws) => {
    console.log("Client connected");

    ws.on("message", (data) => {
        // broadcast to everyone
        wss.clients.forEach((client) => {
            if (client.readyState === WebSocket.OPEN) {
                client.send(data.toString());
            }
        });
    });

    ws.send("Connected to server!");
});

console.log("Server running on port " + PORT);