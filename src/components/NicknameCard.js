import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import InputBase from '@mui/material/InputBase';
import { tokens, sectionCard } from '../theme';

export default function NicknameCard({ actionLabel, actionIcon, onSubmit }) {
  const [playerName, setPlayerName] = useState(sessionStorage.getItem('playerName') || '');
  const name = playerName.trim();

  const submit = (e) => {
    e.preventDefault();
    if (name) onSubmit(name);
  };

  return (
    <Box component="form" onSubmit={submit} sx={{ ...sectionCard, display: 'flex', flexDirection: 'column', gap: 2 }}>
      <Box>
        <Box component="label" htmlFor="nickname" sx={{ display: 'block', fontWeight: 700, fontSize: 14, mb: 1 }}>
          Your Nickname
        </Box>
        <InputBase
          id="nickname"
          value={playerName}
          onChange={(e) => setPlayerName(e.target.value)}
          placeholder="e.g. Maya"
          autoComplete="nickname"
          inputProps={{ maxLength: 20 }}
          fullWidth
          sx={{
            px: 2,
            height: 50,
            fontSize: 16,
            fontWeight: 500,
            bgcolor: tokens.surfaceLow,
            border: `1px solid ${tokens.hairline}`,
            borderRadius: '10px',
            transition: 'border-color 120ms',
            '&.Mui-focused': { borderColor: tokens.cyan, boxShadow: `0 0 0 1px ${tokens.cyan}` },
          }}
        />
      </Box>
      <Button type="submit" variant="contained" size="large" fullWidth disabled={!name} startIcon={actionIcon}>
        {actionLabel}
      </Button>
    </Box>
  );
}
