const { WebSocketServer } = require("ws");
exports.initWebSocketServer = (server) => {
  const wss = new WebSocketServer({ server });
  wss.on("connection", (ws) => {
    console.log("Client connected to WebSocket");
    ws.on("message", (message) => {
      wss.clients.forEach(client => { if (client !== ws && client.readyState === 1) client.send(message.toString()); });
    });
  });
};
