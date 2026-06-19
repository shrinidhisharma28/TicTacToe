import { useState } from "react";

function WaitingScreen({ roomId }) {

    const [copied, setCopied] = useState(false);

    function copyRoomId() {

        navigator.clipboard.writeText(roomId);
        setCopied(true);
        setTimeout(() => {
            setCopied(false);
        }, 2000);

    }


    return (

        <div className="glass-card">

            <h1> Waiting for Opponent</h1>

            <h2> Room Code</h2>

            <div className="room-code">
                {roomId}
            </div>

            <button
                className="copy-btn"
                onClick={copyRoomId}
            >
                {
                    copied
                    ?
                    "✓ Copied"
                    :
                    "📋 Copy"
                }
            </button>

            <p>
                Share this code with your friend
            </p>
        </div>
    );
}

export default WaitingScreen;