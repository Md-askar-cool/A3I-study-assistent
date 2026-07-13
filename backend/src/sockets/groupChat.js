// backend/src/sockets/groupChat.js
const prisma = require("../config/db");

module.exports = function (io) {
  io.on("connection", (socket) => {
    socket.on("joinGroup", (groupId) => {
      socket.join(`group_${groupId}`);
    });

    socket.on("leaveGroup", (groupId) => {
      socket.leave(`group_${groupId}`);
    });

    socket.on("sendMessage", async ({ groupId, userId, content }) => {
      try {
        const message = await prisma.groupMessage.create({
          data: { groupId: Number(groupId), userId: Number(userId), content },
          include: { user: { select: { id: true, name: true } } }
        });

        io.to(`group_${groupId}`).emit("newMessage", message);
      } catch (err) {
        console.error("Failed to save/broadcast message:", err);
        socket.emit("errorMessage", { error: "Failed to send message" });
      }
    });
  });
};
