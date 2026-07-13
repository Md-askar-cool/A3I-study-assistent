// backend/src/server.js
require("dotenv").config();

const app = require("./app");
const http = require("http");
const { Server } = require("socket.io");
const registerGroupChat = require("./sockets/groupChat");

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: process.env.CLIENT_URL || "*" } });

registerGroupChat(io);

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`A3I backend running on port ${PORT}`));
