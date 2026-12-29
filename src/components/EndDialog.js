import React, { useState } from 'react';
import Dialog from '@mui/material/Dialog';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import EmojiEventsOutlined from '@mui/icons-material/EmojiEventsOutlined';
import ReplayRounded from '@mui/icons-material/ReplayRounded';
import { tokens, monoNums } from '../theme';
import { sortedPlayers } from '../game';

function Stat({ label, value }) {
    return (
        <Box sx={{ flex: 1, minWidth: 0, p: 1.5, borderRadius: '14px', bgcolor: tokens.surfaceLow, border: `1px solid ${tokens.hairline}` }}>
            <Typography variant="caption" component="div" sx={{ color: tokens.inkVariant }}>{label}</Typography>
            <Typography variant="h4" component="div" sx={{ color: tokens.primary, mt: 0.5, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', textTransform: 'uppercase' }}>
                {value}
            </Typography>
        </Box>
    );
}

export default function EndDialog({ room, playerID, emitRestart }) {
    const [open, setOpen] = useState(true);
    const handleClose = () => setOpen(false);

    const players = sortedPlayers(room);
    const best = players[0] || null;
    const tie = players.length > 1 && players[1].points === best.points;
    const youWon = best && best.ID === playerID && !tie;

    const words = new Set();
    (Array.isArray(room?.wordPool) ? room.wordPool : []).forEach(pool => {
        if (pool) Object.keys(pool).forEach(w => words.add(w));
    });
    const longest = [...words].sort((a, b) => b.length - a.length || a.localeCompare(b))[0];

    const headline = !best ? 'Game over!' : tie ? 'It’s a tie!' : youWon ? 'You win!' : `${best.name} wins!`;
    const isHost = playerID === room.ownerID;

    return (
        <Dialog open={open} onClose={handleClose} aria-labelledby="end-title" PaperProps={{ sx: { maxWidth: 400 } }}>
            <Box sx={{ p: 3, textAlign: 'center' }}>
                <Box sx={{ width: 56, height: 56, mx: 'auto', borderRadius: 9999, bgcolor: tokens.secondary, color: '#fff', display: 'grid', placeItems: 'center' }}>
                    <EmojiEventsOutlined sx={{ fontSize: 30 }} />
                </Box>
                <Typography variant="overline" component="div" sx={{ color: tokens.primary, mt: 1.5 }}>
                    MATCH COMPLETE • {room.settings.numberOfRounds} ROUNDS
                </Typography>
                <Typography id="end-title" variant="h2" component="h2" sx={{ mt: 0.5 }}>{headline}</Typography>
                <Typography variant="body2" sx={{ color: tokens.inkVariant, mt: 1 }}>
                    {words.size} unique {words.size === 1 ? 'word' : 'words'} found across all rounds.
                </Typography>

                <Box component="ol" sx={{ listStyle: 'none', m: 0, mt: 2.5, p: 0, display: 'flex', flexDirection: 'column', gap: 1, textAlign: 'left' }}>
                    {players.slice(0, 5).map((player, i) => {
                        const top = i === 0;
                        return (
                            <Box
                                component="li"
                                key={player.ID}
                                sx={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 1,
                                    px: 1.5,
                                    height: top ? 42 : 36,
                                    borderRadius: '10px',
                                    bgcolor: top ? tokens.cyan : tokens.surfaceLow,
                                    color: top ? '#fff' : tokens.ink,
                                    border: `1px solid ${top ? tokens.cyan : tokens.hairline}`,
                                }}
                            >
                                <Box component="span" sx={{ ...monoNums, fontSize: 14, width: 24 }}>#{i + 1}</Box>
                                <Typography variant="subtitle2" sx={{ minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                    {player.name}{player.ID === playerID ? ' (You)' : ''}
                                </Typography>
                                <Box component="span" sx={{ ...monoNums, fontSize: 14, ml: 'auto', whiteSpace: 'nowrap' }}>{player.points} pts</Box>
                            </Box>
                        );
                    })}
                </Box>

                <Box sx={{ display: 'flex', gap: 1, mt: 2, textAlign: 'left' }}>
                    <Stat label="Longest Word" value={longest || '–'} />
                    <Stat label="Unique Words" value={words.size} />
                </Box>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mt: 2.5 }}>
                    {isHost && (
                        <Button variant="contained" size="large" fullWidth startIcon={<ReplayRounded />} onClick={() => { handleClose(); emitRestart(); }}>
                            Restart Game
                        </Button>
                    )}
                    <Button variant="outlined" size="large" fullWidth onClick={handleClose}>
                        View Word Cloud
                    </Button>
                </Box>
            </Box>
        </Dialog>
    );
}
