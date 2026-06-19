import { useEffect, useState } from "react";
import socket from "./socket";

import JoinScreen from "./components/JoinScreen";
import LobbyScreen from "./components/LobbyScreen";
import WaitingScreen from "./components/WaitingScreen";
import GameScreen from "./components/GameScreen";

const SCREEN = {
    JOIN: "join",
    LOBBY: "lobby",
    WAITING: "waiting",
    GAME: "game"
};

function App() {

    const [screen, setScreen] = useState(SCREEN.JOIN);
    const [username, setUsername] = useState("");
    const [waitingRoomId, setWaitingRoomId] = useState("");
    const [game, setGame] = useState(null);


    function joinUser() {
        if (!username.trim()) return;

        socket.emit("join", username);

        setScreen(SCREEN.LOBBY);
    }

    function createRoom() {
        socket.emit("create-room");
    }

    function joinRoom(roomId) {

        if (!roomId.trim()) return;

        socket.emit(
            "join-room",
            roomId.toUpperCase()
        );
    }

    function makeMove(row, col) {

        socket.emit("make-move", {
            roomId: game.roomId,
            row,
            col
        });
    }

    function restartGame() {
        socket.emit(
            "restart-game",
            game.roomId
        );
    }
    

    useEffect(() => {

        socket.on("room-created", (roomId) => {
            setWaitingRoomId(roomId);
            setScreen(SCREEN.WAITING);
        });

        socket.on("game-start", (room) => {
            setGame(room);
            setScreen(SCREEN.GAME);
        });

        socket.on("game-updated", (room) => {
            setGame(room);
        });

        socket.on("error-message", (message) => {
            alert(message);
        });

        socket.on("player-left", () => {
            alert("Opponent disconnected");
              setScreen(SCREEN.LOBBY);
        });

        socket.on("opponent-left",()=>{
            setScreen(SCREEN.WAITING);
        });

        return () => {
            socket.off("room-created");
            socket.off("game-start");
            socket.off("game-updated");
            socket.off("error-message");
            socket.off("player-left")
            socket.off("opponent-left")
        };
    }, []);

    return (

        <>
            {
                screen === SCREEN.JOIN &&
                <JoinScreen
                    username={username}
                    setUsername={setUsername}
                    joinUser={joinUser}
                />
            }

            {
                screen === SCREEN.LOBBY &&
                <LobbyScreen
                    username={username}
                    createRoom={createRoom}
                    joinRoom={joinRoom}
                />
            }

            {
                screen === SCREEN.WAITING &&
                <WaitingScreen
                    roomId={waitingRoomId}
                />
            }

            {
                screen === SCREEN.GAME &&
                <GameScreen
                    game={game}
                    makeMove={makeMove}
                    restartGame={restartGame}
                />
            }
        </>
    );
}

export default App;