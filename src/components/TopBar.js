import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { Link } from "react-router-dom";
import logo from '../logo.png';
import { tokens, fonts } from '../theme';

export function StatusPill({ children, sx }) {
  return (
    <Box
      component="span"
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        px: 1.5,
        py: 0.5,
        borderRadius: 9999,
        bgcolor: tokens.primaryTint,
        color: tokens.onPrimaryTint,
        fontFamily: fonts.mono,
        fontWeight: 700,
        fontSize: 14,
        lineHeight: '18px',
        fontVariantNumeric: 'tabular-nums',
        whiteSpace: 'nowrap',
        ...sx,
      }}
    >
      {children}
    </Box>
  );
}

// Status shown on the right: ROOM #ID in the lobby, ROUND X / Y between rounds, FINAL at the end.
export function roomStatus(room) {
  if (!room) return null;
  const total = room.settings?.numberOfRounds;
  if (room.round === 0) return `ROOM #${room.ID}`;
  if (!room.inRound && room.round === total) return 'FINAL';
  return `ROUND ${room.round} / ${total}`;
}

export default function TopBar({ status }) {
  return (
    <Box
      component="header"
      sx={{
        position: 'sticky',
        top: 0,
        zIndex: 10,
        bgcolor: tokens.surface,
        borderBottom: `1px solid ${tokens.hairline}`,
      }}
    >
      <Box
        sx={{
          maxWidth: 1120,
          mx: 'auto',
          px: 2,
          height: 56,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 1,
        }}
      >
        <Box
          component={Link}
          to="/"
          sx={{ display: 'flex', alignItems: 'center', gap: 1.5, color: 'inherit', textDecoration: 'none', minWidth: 0 }}
        >
          <Box
            component="img"
            src={logo}
            alt=""
            sx={{ width: 32, height: 32, borderRadius: '8px', border: `1px solid ${tokens.hairline}`, display: 'block' }}
          />
          <Typography sx={{ fontFamily: fonts.display, fontWeight: 700, fontSize: 20, letterSpacing: '-0.1px' }}>
            Wordathon
          </Typography>
        </Box>
        {status && <StatusPill>{status}</StatusPill>}
      </Box>
    </Box>
  );
}
