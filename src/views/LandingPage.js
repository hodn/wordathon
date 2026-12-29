import React from 'react';
import { useNavigate } from "react-router-dom";
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import BoltRounded from '@mui/icons-material/BoltRounded';
import GameRules from '../components/GameRules';
import NicknameCard from '../components/NicknameCard';
import logo from '../logo.png';
import { tokens, fonts } from '../theme';

export default function LandingPage() {
  const navigate = useNavigate();

  const redirectToGameRoom = (playerName) => {
    navigate('/game', { state: { playerName, roomID: null } });
  };

  return (
    <Box sx={{ maxWidth: 480, mx: 'auto', px: 2, pt: 4.5, pb: 4, minHeight: '100dvh', display: 'flex', flexDirection: 'column' }}>
      <Box component="header" sx={{ textAlign: 'center', mb: 4.5 }}>
        <Box
          component="img"
          src={logo}
          alt="Wordathon logo"
          sx={{ width: 80, height: 80, borderRadius: '18px', border: `1px solid ${tokens.hairline}`, display: 'block', mx: 'auto' }}
        />
        <Box
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 0.75,
            mt: 1.5,
            px: 1.5,
            py: 0.5,
            borderRadius: 9999,
            bgcolor: tokens.surfaceLow,
            border: `1px solid ${tokens.hairline}`,
          }}
        >
          <Box sx={{ width: 8, height: 8, borderRadius: 9999, bgcolor: tokens.cyan }} />
          <Box sx={{ width: 8, height: 8, borderRadius: 9999, bgcolor: tokens.orange }} />
          <Box component="span" sx={{ fontFamily: fonts.mono, fontWeight: 700, fontSize: 12, letterSpacing: '0.5px', color: tokens.inkVariant, ml: 0.5 }}>
            MULTIPLAYER WORD SPRINT
          </Box>
        </Box>
        <Typography variant="h1" sx={{ mt: 1.5 }}>Wordathon</Typography>
        <Typography sx={{ mt: 1, color: tokens.inkVariant, maxWidth: 320, mx: 'auto' }}>
          Build the longest and most words before your friends beat the clock.
        </Typography>
      </Box>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <NicknameCard actionLabel="Create Game" actionIcon={<BoltRounded />} onSubmit={redirectToGameRoom} />
        <GameRules variant="howToPlay" />
      </Box>

      <Box component="footer" sx={{ mt: 'auto', pt: 5, textAlign: 'center', color: tokens.inkVariant }}>
        <Typography variant="caption" component="p" sx={{ maxWidth: 220, mx: 'auto' }}>
          Have an invite link? Open it to jump straight into a friend’s room.
        </Typography>
        <Typography variant="caption" component="p" sx={{ mt: 1.5, color: tokens.outline }}>
          Made by{' '}
          <Box component="a" href="https://github.com/hodn" sx={{ color: 'inherit' }}>hodn</Box>
        </Typography>
      </Box>
    </Box>
  );
}
