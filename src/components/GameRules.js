import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import SportsEsportsOutlined from '@mui/icons-material/SportsEsportsOutlined';
import { tokens, mutedCard, fonts } from '../theme';

const RULES = {
  howToPlay: {
    title: 'How to Play',
    items: [
      'Tap letters from your tray to spell nouns of 3 or more letters.',
      'Every valid word scores 20 pts per letter. Find it first for +50.',
      'Words of 5 or more letters earn a +300 bonus. Beat the clock!',
    ],
  },
  scoring: {
    title: 'Scoring Rules',
    items: [
      '20 pts × letter count for every valid noun you build.',
      '+50 bonus points for finding a word first in the round.',
      '+300 bonus points for words of 5 or more letters.',
    ],
  },
};

export default function GameRules({ variant = 'howToPlay' }) {
  const { title, items } = RULES[variant];

  return (
    <Box component="section" sx={mutedCard}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
        <SportsEsportsOutlined sx={{ color: tokens.primary, fontSize: 22 }} />
        <Typography variant="h5" component="h2">{title}</Typography>
      </Box>
      <Box component="ol" sx={{ listStyle: 'none', m: 0, p: 0, display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        {items.map((text, i) => (
          <Box component="li" key={i} sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-start' }}>
            <Box
              aria-hidden
              sx={{
                flexShrink: 0,
                width: 24,
                height: 24,
                mt: '-1px',
                borderRadius: 9999,
                bgcolor: tokens.primaryTint,
                color: tokens.onPrimaryTint,
                fontFamily: fonts.mono,
                fontWeight: 700,
                fontSize: 12,
                display: 'grid',
                placeItems: 'center',
              }}
            >
              {i + 1}
            </Box>
            <Typography variant="body2" sx={{ color: tokens.ink }}>{text}</Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
