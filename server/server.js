const http = require("http");
const express = require("express");
const { initWebSocketServer } = require("./websocket/syncHandler");
const app = express();
const server = http.createServer(app);
initWebSocketServer(server);
server.listen(4000, () => console.log("WebSocket server running on port 4000"));
