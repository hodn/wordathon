import React, { useState, useEffect, useRef } from 'react';
import { io } from 'socket.io-client';
import { useLocation, useNavigate } from "react-router-dom"; 
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Alert from '@mui/material/Alert';
import AlertTitle from '@mui/material/AlertTitle';
import EmojiEventsOutlined from '@mui/icons-material/EmojiEventsOutlined';

import GameParameters from "../components/GameParameters";
import ScoreBoard from '../components/ScoreBoard';
import Gameplay from '../components/Gameplay';
import InviteLinkCard from '../components/InviteLinkCard';
import WordCloud from '../components/WordCloud';
import ColoredLinearProgress from '../components/ColoredLinearProgress';
import EndDialog from '../components/EndDialog';
import TopBar, { roomStatus } from '../components/TopBar';
import { tokens, ease } from '../theme';
import { sortedPlayers, isGameOver } from '../game';

function RoundBanner({ room, playerID }) {
  const players = sortedPlayers(room);
  const leader = players[0];
  const tie = players.length > 1 && players[1].points === leader?.points;
  const gameOver = isGameOver(room);
  let headline = 'Round complete';
  if (leader) {
    if (tie) headline = 'Tied at the top!';
    else if (leader.ID === playerID) headline = gameOver ? 'You win!' : 'You lead!';
    else headline = gameOver ? `${leader.name} wins!` : `${leader.name} leads!`;
  }

  return (
    <Box
      sx={{
        p: 2,
        borderRadius: '18px',
        bgcolor: tokens.cyan,
        color: '#fff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 2,
        animation: `wa-enter 240ms ${ease}`,
      }}
    >
      <Box sx={{ minWidth: 0 }}>
        <Typography variant="overline" component="div" sx={{ opacity: 0.9 }}>
          {gameOver ? `Match complete • ${room.settings.numberOfRounds} rounds` : `Round ${room.round} complete`}
        </Typography>
        <Typography variant="h2" component="h1" sx={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {headline}
        </Typography>
      </Box>
      <Box sx={{ flexShrink: 0, width: 48, height: 48, borderRadius: 9999, bgcolor: tokens.secondary, display: 'grid', placeItems: 'center' }}>
        <EmojiEventsOutlined />
      </Box>
    </Box>
  );
}

// Secret that lets the server recognise this tab as the same player after a reconnect
function getSessionToken() {
  let token = sessionStorage.getItem('sessionToken');
  if (!token) {
    token = Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, '0')).join('');
    sessionStorage.setItem('sessionToken', token);
  }
  return token;
}

export default function GameRoom() {
  const socketRef = useRef();
  const location = useLocation();
  const navigate = useNavigate();
  
  const [room, setRoom] = useState(null);
  const [lostConnection, setLostConnection] = useState(false);
  const [isConnecting, setIsConnecting] = useState(true);
  const [isSocketConnected, setIsSocketConnected] = useState(false);
  const [sessionPlayerID, setSessionPlayerID] = useState(null);
  const [disconnectReason, setDisconnectReason] = useState("");

  // Helper to re-register the player on the server
  const reRegisterPlayer = () => {
    const savedName = sessionStorage.getItem('playerName');
    const savedRoom = sessionStorage.getItem('roomID');
    
    if (savedName && savedRoom) {
      socketRef.current.emit("registerPlayer", savedName);
      socketRef.current.emit("joinRoom", savedRoom);
    }
  };

  useEffect(() => {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3001';
    
    // 1. Setup Socket with robust reconnection settings
    socketRef.current = io(apiUrl, {
      auth: { token: getSessionToken() },
      reconnectionAttempts: 25,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      timeout: 20000,
    }); 

    // Keep Render free tier awake by pinging /health every 4 minutes while in room
    const pingInterval = setInterval(() => {
      fetch(`${apiUrl}/health`).catch(() => {});
    }, 4 * 60 * 1000);

    // 2. Persistent Identity Logic
    // location.state survives a page reload (iOS reloads background tabs), so a host who
    // already created their room from this history entry must rejoin it, not create another.
    let isCreatingRoom = false;
    const alreadyCreatedRoom =
      sessionStorage.getItem('createdRoomKey') === location.key && sessionStorage.getItem('roomID');

    if (location.state?.playerName && !alreadyCreatedRoom) {
      // New Join/Create: Save to storage
      sessionStorage.setItem('playerName', location.state.playerName);
      if (location.state.roomID) sessionStorage.setItem('roomID', location.state.roomID);
      
      socketRef.current.emit("registerPlayer", location.state.playerName);
      if (location.state.roomID) {
        socketRef.current.emit("joinRoom", location.state.roomID);
      } else {
        socketRef.current.emit("createRoom");
        isCreatingRoom = true;
      }
    } else {
      // Potential Reconnect: Check storage
      const savedName = sessionStorage.getItem('playerName');
      const savedRoom = sessionStorage.getItem('roomID');
      
      if (savedName && savedRoom) {
        socketRef.current.emit("registerPlayer", savedName);
        socketRef.current.emit("joinRoom", savedRoom);
      } else {
        navigate("/");
      }
    }

    // 3. Socket Event Listeners
    // Our player ID, which unlike the socket ID survives reconnects
    socketRef.current.on("session", setSessionPlayerID);

    socketRef.current.on("updateRoom", (roomState) => {
      if (!roomState) {
        sessionStorage.removeItem('roomID');
        navigate("/");
        return;
      }
      // Capture the roomID once the room is created/joined
      if (roomState?.ID) sessionStorage.setItem('roomID', roomState.ID);
      if (isCreatingRoom) sessionStorage.setItem('createdRoomKey', location.key);
      setRoom(roomState);
      setLostConnection(false); // Clear error on successful update
    });

    socketRef.current.on("roomNotFound", () => {
      sessionStorage.removeItem('roomID');
      navigate("/");
    });

    // The first connect is covered by the emits above (they are buffered until connected).
    // Re-registering on it too would register the player twice and, with a stale roomID
    // in sessionStorage, also join the previous room before creating the new one.
    let hasConnectedBefore = false;
    socketRef.current.on("connect", () => {
      setIsConnecting(false);
      setIsSocketConnected(true);
      setLostConnection(false);
      if (hasConnectedBefore) reRegisterPlayer(); // Ensure server knows who we are after a reconnect
      hasConnectedBefore = true;
    });

    socketRef.current.on("disconnect", (reason) => {
      setDisconnectReason(reason);
      setIsSocketConnected(false);
      // Don't show "Lost Connection" immediately for "io client disconnect" 
      // which happens when we manually close it or background it.
      if (reason !== "io client disconnect") {
        setLostConnection(true);
      }
    });

    // 4. Visibility API: The "Wake Up" Call for iPhone
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        if (socketRef.current && !socketRef.current.connected) {
          setIsConnecting(true);
          socketRef.current.connect();
        }
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      clearInterval(pingInterval);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      if (socketRef.current) socketRef.current.disconnect();
    };
  }, [location, navigate]);

  const emitStart = (settings) => socketRef.current.emit("startGame", settings);
  const emitRestart = () => socketRef.current.emit("restartGame");
  const playerID = sessionPlayerID || socketRef.current?.id;

  const connectionAlert = lostConnection && (
    <Alert severity="warning" sx={{ mx: 2, mt: 1.5 }}>
      <AlertTitle>Connection unstable</AlertTitle>
      Reconnecting… (reason: {disconnectReason}). If you switched apps, the game will resume shortly.
    </Alert>
  );

  // Live round: full-screen HUD + letter tray, no brand bar
  if (room && room.round > 0 && room.inRound) {
    return (
      <Box sx={{ position: 'relative' }}>
        {isConnecting && <Box sx={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 20 }}><ColoredLinearProgress /></Box>}
        {lostConnection && <Box sx={{ position: 'fixed', top: 64, left: 0, right: 0, zIndex: 20 }}>{connectionAlert}</Box>}
        <Gameplay room={room} socket={socketRef.current} playerID={playerID} />
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: '100dvh' }}>
      <TopBar status={roomStatus(room)} />
      {isConnecting && <ColoredLinearProgress />}
      {connectionAlert}

      <Box sx={{ maxWidth: 480, mx: 'auto', px: 2, py: 2, display: 'flex', flexDirection: 'column', gap: 2 }}>
        {!room && (
          <Typography variant="body2" sx={{ textAlign: 'center', color: tokens.inkVariant, py: 6 }}>
            Joining the room…
          </Typography>
        )}

        {room && room.round === 0 && (
          <>
            <InviteLinkCard room={room} />
            {isSocketConnected && <ScoreBoard room={room} playerID={playerID} emitRestart={emitRestart} />}
            {isSocketConnected && playerID === room.ownerID && <GameParameters room={room} emitStart={emitStart} />}
          </>
        )}

        {room && room.round > 0 && !room.inRound && isSocketConnected && (
          <>
            <RoundBanner room={room} playerID={playerID} />
            <ScoreBoard room={room} playerID={playerID} emitRestart={emitRestart} />
            <WordCloud room={room} socket={socketRef.current} playerID={playerID} />
          </>
        )}
      </Box>
      {isGameOver(room) && <EndDialog room={room} playerID={playerID} emitRestart={emitRestart} />}
    </Box>
  );
}
