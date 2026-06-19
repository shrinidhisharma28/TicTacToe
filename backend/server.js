const express = require("express")
const http = require("http")
const { Server } = require("socket.io")

const {
  createRoom,
  joinRoom,
  removePlayer,
  getRoom
} = require("./roomManager")

const {
    startGame,
    makeMove,
    resetGame,
    STATUS
} = require("./gameLogic")

const app = express()

const server = http.createServer(app)

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173"
  }
})

const users = {}

io.on("connection", (socket) => {

  console.log(
    "Connected:",
    socket.id
  )


  socket.on("join", (username) => {

    users[socket.id] = {
      socketId: socket.id,
      username
    }

  })


  socket.on("create-room", () => {

    const player = {
      ...users[socket.id],
      symbol: "X"
    }

    const roomId = createRoom(player)

    socket.join(roomId)

    socket.emit(
      "room-created",
      roomId
    )

  })


  socket.on("join-room", (roomId) => {

    const player = {
      ...users[socket.id],
      symbol: "O"
    }


    const result = joinRoom(
      roomId,
      player
    )


    if (!result.success) {

      socket.emit(
        "error-message",
        result.message
      )

      return
    }


    startGame(
      result.room
    )


    socket.join(
      roomId
    )


    io.to(roomId).emit(

      "game-start",

      result.room

    )

  })


  socket.on("disconnect", () => {

    const room = removePlayer(
        socket.id
    );

    if (room){
        io.to(room.roomId).emit("opponent-left");
    }

    delete users[
        socket.id
    ];
});

  socket.on("make-move", ({ roomId, row, col }) => {

      const room = getRoom(roomId);

      if (!room) return;
  
      const playerIndex = room.players.findIndex(
          player =>
              player.socketId === socket.id
      );

      if (playerIndex === -1)
          return;

      if (playerIndex !== room.currentTurn)
        return;

    makeMove(
        room,
        row,
        col
    );

    io.to(roomId).emit(
        "game-updated",
        room
    );
  });

socket.on("restart-game", (roomId) => {

    const room = getRoom(roomId);

    if (!room)
        return;

    resetGame(room);

    io.to(roomId).emit(
        "game-updated",
        room
    );
  });

})

server.listen(5000, () => {
  console.log(
    "Server Running"
  )
})