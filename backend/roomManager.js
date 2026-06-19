const rooms = {}


const STATUS = {
WAITING : "waiting",
PLAYING : "playing",
FINISHED : "finished",
DRAW : "draw"
}

function generateRoomId() {

    return Math.random()
        .toString(36)
        .substring(2, 8)
        .toUpperCase()

}

function createRoom(player) {
    const roomId =
        generateRoomId()

    rooms[roomId] = {
        roomId,

        players: [
            player
        ],

        board: [
            ["", "", ""],
            ["", "", ""],
            ["", "", ""]
        ],

        currentTurn: null,
        winner: null,
        status: STATUS.WAITING
    }

    return roomId

}

function getRoom(roomId) {
    return rooms[roomId]
}

function joinRoom(roomId, player) {

    const room =
        rooms[roomId]


    if (!room) {
        return {
            success: false,
            message:
                "Room not found"
        }

    }
    if (room.players.length >= 2) {
        return {
            success: false,
            message:
                "Room Full"
        }
    }

    room.players.push(player)

    return {
        success: true,
        room
    }

    status: STATUS.PLAYING

}


function removePlayer(socketId) {

    for (const roomId in rooms) {

        const room = rooms[roomId];
        
        room.players = room.players.filter(
            player =>
                player.socketId !== socketId
        );

        if (room.players.length === 1) {
            room.board = [
                ["","",""],
                ["","",""],
                ["","",""]
            ];
            room.currentTurn = null;
            room.winner = null;
            room.status = STATUS.WAITING;
            return room;
        }

        if (room.players.length === 0) {
            delete rooms[roomId];
        }
    }
}

module.exports = {
    createRoom,
    getRoom,
    joinRoom,
    removePlayer
}