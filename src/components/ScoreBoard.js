import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import CheckCircleOutlineRounded from '@mui/icons-material/CheckCircleOutlineRounded';
import ReplayRounded from '@mui/icons-material/ReplayRounded';
import { tokens, fonts, monoNums, sectionCard, mutedCard } from '../theme';
import { sortedPlayers, isGameOver } from '../game';

function Tag({ children, strong }) {
    return (
        <Box
            component="span"
            sx={{
                px: 1,
                py: '2px',
                borderRadius: 9999,
                fontSize: 12,
                fontWeight: 600,
                lineHeight: '16px',
                bgcolor: strong ? tokens.primaryTint : tokens.surfaceLow,
                color: strong ? tokens.onPrimaryTint : tokens.inkVariant,
                border: strong ? 'none' : `1px solid ${tokens.hairline}`,
            }}
        >
            {children}
        </Box>
    );
}

function Avatar({ name, highlight }) {
    return (
        <Box
            aria-hidden
            sx={{
                width: 32,
                height: 32,
                flexShrink: 0,
                borderRadius: 9999,
                display: 'grid',
                placeItems: 'center',
                fontFamily: fonts.display,
                fontWeight: 800,
                fontSize: 15,
                bgcolor: highlight ? tokens.cyan : tokens.surfaceContainer,
                color: highlight ? '#fff' : tokens.ink,
            }}
        >
            {(name || '?').trim().charAt(0).toUpperCase()}
        </Box>
    );
}

// Lobby: who is in the room.
function PlayerList({ room, playerID }) {
    const players = Object.values(room.players || {}).filter(Boolean);
    const isHost = playerID === room.ownerID;

    return (
        <Box component="section" sx={mutedCard}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', mb: 1.5 }}>
                <Typography variant="h5" component="h2">Players ({players.length})</Typography>
                <Typography variant="caption" sx={{ color: tokens.inkVariant }}>
                    {isHost ? (players.length > 1 ? 'Ready when you are' : 'Invite someone to play') : 'Waiting for host'}
                </Typography>
            </Box>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                {players.map(player => {
                    const isYou = player.ID === playerID;
                    return (
                        <Box
                            key={player.ID}
                            sx={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 1.25,
                                px: 1.5,
                                py: 1,
                                bgcolor: tokens.surface,
                                border: `1px solid ${tokens.hairline}`,
                                borderRadius: '14px',
                                animation: 'wa-enter 200ms',
                            }}
                        >
                            <Avatar name={player.name} highlight={isYou} />
                            <Typography variant="subtitle2" sx={{ flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                {player.name}{isYou ? ' (You)' : ''}
                            </Typography>
                            {player.ID === room.ownerID ? <Tag strong>Host</Tag> : <Tag>Joined</Tag>}
                        </Box>
                    );
                })}
            </Box>
        </Box>
    );
}

export default function ScoreBoard({ room, playerID, emitRestart }) {
    if (!room) return null;
    if (room.round === 0) return <PlayerList room={room} playerID={playerID} />;

    const players = sortedPlayers(room);
    const gameOver = isGameOver(room);
    const readyCount = (room.readyPlayers || []).length;
    const isHost = playerID === room.ownerID;

    return (
        <Box component="section" sx={sectionCard}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', mb: 1.5 }}>
                <Typography variant="h5" component="h2">{gameOver ? 'Final Standings' : 'Scoreboard'}</Typography>
                {!gameOver && !room.inRound && (
                    <Typography variant="caption" sx={{ color: tokens.inkVariant }}>
                        {readyCount} of {players.length} Ready
                    </Typography>
                )}
            </Box>
            <Box component="ol" sx={{ listStyle: 'none', m: 0, p: 0, display: 'flex', flexDirection: 'column', gap: 1 }}>
                {players.map((player, i) => {
                    const isYou = player.ID === playerID;
                    const ready = !gameOver && room.readyPlayers?.includes(player.ID);
                    return (
                        <Box
                            component="li"
                            key={player.ID}
                            sx={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 1,
                                px: 1.5,
                                height: 36,
                                borderRadius: '10px',
                                bgcolor: isYou ? tokens.primaryTint : tokens.surfaceLow,
                                color: isYou ? tokens.onPrimaryTint : tokens.ink,
                                border: isYou ? `1px solid ${tokens.primaryTint}` : `1px solid ${tokens.hairline}`,
                            }}
                        >
                            <Box component="span" sx={{ ...monoNums, fontSize: 14, width: 24 }}>#{i + 1}</Box>
                            <Typography variant="subtitle2" sx={{ minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                {player.name}{isYou ? ' (You)' : ''}
                            </Typography>
                            {ready && <CheckCircleOutlineRounded aria-label="Ready" sx={{ fontSize: 18, color: tokens.primary }} />}
                            <Box component="span" sx={{ ...monoNums, fontSize: 14, ml: 'auto', whiteSpace: 'nowrap' }}>
                                {player.points} pts
                            </Box>
                        </Box>
                    );
                })}
            </Box>

            {gameOver && (
                isHost ? (
                    <Button variant="contained" size="large" fullWidth startIcon={<ReplayRounded />} onClick={emitRestart} sx={{ mt: 2 }}>
                        Restart Game
                    </Button>
                ) : (
                    <Typography variant="caption" component="p" sx={{ mt: 1.5, textAlign: 'center', color: tokens.inkVariant }}>
                        Waiting for the host to restart
                    </Typography>
                )
            )}
        </Box>
    );
}
