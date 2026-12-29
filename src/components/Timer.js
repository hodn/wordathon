import React, { useState, useEffect, useRef } from 'react';
import Box from '@mui/material/Box';
import TimerOutlined from '@mui/icons-material/TimerOutlined';
import { tokens, monoNums } from '../theme';

const START_SOUND = 'https://audio.code.org/goal1.mp3';
const END_SOUND = 'https://audio.code.org/losepoint2.mp3';

const secondsUntil = (time) => (time ? Math.max(0, Math.round((time - Date.now()) / 1000)) : null);

// Seconds left in the current round (null outside a round). Plays the start and end
// sounds once per round.
export function useRoundTimer(room) {
  const roomRef = useRef(room);
  roomRef.current = room;
  const [remaining, setRemaining] = useState(() => (room?.inRound ? secondsUntil(room.roundEndTime) : null));
  const played = useRef({ round: null, start: false, end: false });

  useEffect(() => {
    const tick = () => {
      const current = roomRef.current;
      if (!current || !current.inRound) {
        setRemaining(null);
        return;
      }
      const secs = secondsUntil(current.roundEndTime);
      setRemaining(secs);

      if (played.current.round !== current.round) {
        played.current = { round: current.round, start: false, end: false };
      }
      if (!played.current.start && secs >= current.settings.roundDuration - 1) {
        played.current.start = true;
        new Audio(START_SOUND).play().catch(() => {});
      }
      if (!played.current.end && secs === 1) {
        played.current.end = true;
        new Audio(END_SOUND).play().catch(() => {});
      }
    };
    tick();
    const timer = setInterval(tick, 500);
    return () => clearInterval(timer);
  }, []);

  return remaining;
}

export const formatClock = (secs) => {
  if (secs === null || secs === undefined) return '–:––';
  const m = Math.floor(secs / 60);
  const s = String(secs % 60).padStart(2, '0');
  return `${m}:${s}`;
};

export default function Timer({ room }) {
  const remaining = useRoundTimer(room);
  const urgent = remaining !== null && remaining <= 10;

  return (
    <Box
      role="timer"
      aria-label={`${remaining ?? 0} seconds left`}
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 0.5,
        px: 1.5,
        py: 0.5,
        borderRadius: 9999,
        bgcolor: urgent ? tokens.orange : tokens.secondary,
        color: '#FFFFFF',
        transition: 'background-color 200ms',
      }}
    >
      <TimerOutlined sx={{ fontSize: 20 }} />
      <Box component="span" sx={{ ...monoNums, fontSize: 20, lineHeight: '24px' }}>
        {formatClock(remaining)}
      </Box>
    </Box>
  );
}
