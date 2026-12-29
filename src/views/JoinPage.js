import React from 'react';
import { useNavigate, useParams } from "react-router-dom";
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import LoginRounded from '@mui/icons-material/LoginRounded';
import GroupAddOutlined from '@mui/icons-material/GroupAddOutlined';
import GameRules from '../components/GameRules';
import NicknameCard from '../components/NicknameCard';
import TopBar from '../components/TopBar';
import { tokens, ease } from '../theme';

export default function JoinPage() {
  const navigate = useNavigate();
  const { roomID } = useParams();

  const redirectToGameRoom = (playerName) => {
    navigate('/game', { state: { playerName, roomID } });
  };

  return (
    <Box sx={{ minHeight: '100dvh' }}>
      <TopBar status={`ROOM #${roomID}`} />
      <Box sx={{ maxWidth: 480, mx: 'auto', px: 2, py: 2, display: 'flex', flexDirection: 'column', gap: 2 }}>
        <Box
          sx={{
            p: 2,
            borderRadius: '18px',
            bgcolor: tokens.primaryTint,
            color: tokens.onPrimaryTint,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 2,
            animation: `wa-enter 240ms ${ease}`,
          }}
        >
          <Box>
            <Typography variant="h3" component="h1">You’re invited</Typography>
            <Typography variant="body2" sx={{ mt: 0.5 }}>Pick a nickname and jump into the room.</Typography>
          </Box>
          <Box sx={{ flexShrink: 0, width: 40, height: 40, borderRadius: 9999, bgcolor: tokens.cyan, color: '#fff', display: 'grid', placeItems: 'center' }}>
            <GroupAddOutlined fontSize="small" />
          </Box>
        </Box>

        <NicknameCard actionLabel="Join Game" actionIcon={<LoginRounded />} onSubmit={redirectToGameRoom} />
        <GameRules variant="scoring" />
      </Box>
    </Box>
  );
}
