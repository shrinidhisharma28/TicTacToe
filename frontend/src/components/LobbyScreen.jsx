import { useState } from "react";

function LobbyScreen({
    username,
    createRoom, 
    joinRoom 
    }) {

    const [joinRoomId, setJoinRoomId] = useState("");

    return (
        <div className="glass-card">
            <h1>Welcome {username}</h1>

            <button 
                className="primary-btn"
                onClick={createRoom}>
                    Create Room
            </button>

            <hr className="separator"/>

            <input
                className="input-field"
                type="text"
                placeholder="Room ID"
                value={joinRoomId}
                onChange={(e) => setJoinRoomId(e.target.value)}
            />

            <button 
                className="primary-btn"
                onClick={() => joinRoom(joinRoomId)}>
                Join Room
            </button>
        </div>
    );
}

export default LobbyScreen;