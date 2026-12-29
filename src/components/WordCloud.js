import React, { useMemo } from 'react';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Tooltip from '@mui/material/Tooltip';
import Button from '@mui/material/Button';
import CheckCircleOutlineRounded from '@mui/icons-material/CheckCircleOutlineRounded';
import CheckCircleRounded from '@mui/icons-material/CheckCircleRounded';
import { tokens, fonts, sectionCard, ease } from '../theme';

// Unique long words get the solid brand chip, unique short ones the tint,
// words several players found the orange tint, and 3-letter words stay neutral.
const chipStyle = (word) => {
    if (word.count > 1) return { bg: tokens.secondaryTint, fg: tokens.onSecondaryTint, border: tokens.secondaryTint, badge: '#fff' };
    if (word.text.length > 4) return { bg: tokens.cyan, fg: '#fff', border: tokens.cyan, badge: '#fff', badgeFg: tokens.onPrimaryTint };
    if (word.text.length > 3) return { bg: tokens.primaryTint, fg: tokens.onPrimaryTint, border: tokens.primaryTint, badge: '#fff' };
    return { bg: tokens.surfaceLow, fg: tokens.inkVariant, border: tokens.hairline, badge: '#fff' };
};

export default function WordCloud(props) {
    const { room, socket, playerID } = props;

    const words = useMemo(() => {
        let usedWords = room.roundWordPool || {};

        // At the end of the whole game, show words from all rounds
        if (room.round === room.settings.numberOfRounds && !room.inRound) {
            usedWords = Object.create(null);
            (room.wordPool || []).forEach(pool => {
                if (!pool) return;
                for (const [key, info] of Object.entries(pool)) {
                    if (!usedWords[key]) {
                        usedWords[key] = {
                            players: [...(info.players || [])],
                            playerNames: [...(info.playerNames || [])],
                            definition: info.definition
                        };
                    } else {
                        (info.players || []).forEach(p => {
                            if (!usedWords[key].players.includes(p)) {
                                usedWords[key].players.push(p);
                            }
                        });
                        (info.playerNames || []).forEach(name => {
                            if (!usedWords[key].playerNames.includes(name)) {
                                usedWords[key].playerNames.push(name);
                            }
                        });
                    }
                }
            });
        }

        const wordsArr = [];
        for (const [key, info] of Object.entries(usedWords)) {
            // Resolve player nicknames
            let playerNames = [];
            if (Array.isArray(info.playerNames) && info.playerNames.length > 0) {
                playerNames = [...info.playerNames];
            } else if (Array.isArray(info.players) && room.players) {
                playerNames = info.players
                    .map(id => room.players[id]?.name)
                    .filter(Boolean);
            }
            if (playerNames.length === 0) {
                playerNames = info.players && info.players.length > 0 
                    ? info.players.map(id => room.players?.[id]?.name || "Anonymous")
                    : ["Anonymous"];
            }

            // Deduplicate names for display
            const uniqueNames = Array.from(new Set(playerNames));

            wordsArr.push({
                text: key,
                count: (info.players && info.players.length) || uniqueNames.length,
                playerNames: uniqueNames,
                definition: Array.isArray(info.definition) ? info.definition.join(', ') : (info.definition || "")
            });
        }

        // Sort by longest first (or highest points essentially), then by count, then alphabetically
        return wordsArr.sort((a, b) => 
            b.text.length - a.text.length || 
            b.count - a.count || 
            a.text.localeCompare(b.text)
        );
    }, [room]);

    const isGameEnded = room.round === room.settings.numberOfRounds;
    const isReady = room.readyPlayers?.includes(playerID);

    const handleReady = () => {
        if (socket) socket.emit("toggleReady");
    };

    const handleForceStart = () => {
        if (socket) socket.emit("forceStartNextRound");
    };

    const tooltipProps = { arrow: true, placement: 'top', enterTouchDelay: 0, leaveTouchDelay: 3000 };

    return (
        <>
            <Box component="section" sx={sectionCard}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', mb: 1.5, gap: 1 }}>
                    <Typography variant="h5" component="h2">
                        {isGameEnded ? 'All Words' : 'Found Words'}
                    </Typography>
                    {words.length > 0 && (
                        <Typography variant="caption" sx={{ color: tokens.inkVariant }}>Tap a word for its definition</Typography>
                    )}
                </Box>

                {words.length > 0 ? (
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                        {words.map((word) => {
                            const c = chipStyle(word);
                            return (
                                <Box
                                    key={word.text}
                                    sx={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: 1,
                                        pl: 1.5,
                                        pr: 0.75,
                                        height: 32,
                                        borderRadius: 9999,
                                        bgcolor: c.bg,
                                        color: c.fg,
                                        border: `1px solid ${c.border}`,
                                        animation: `wa-enter 200ms ${ease}`,
                                    }}
                                >
                                    <Tooltip title={word.definition || "No definition available"} {...tooltipProps}>
                                        <Box
                                            component="span"
                                            sx={{ cursor: 'pointer', fontWeight: 700, fontSize: word.text.length > 3 ? 14 : 13, letterSpacing: '0.6px', textTransform: 'uppercase' }}
                                        >
                                            {word.text}
                                        </Box>
                                    </Tooltip>
                                    <Tooltip
                                        title={
                                            <Box sx={{ textAlign: 'center' }}>
                                                <Box sx={{ fontWeight: 700, fontSize: 12 }}>
                                                    {word.playerNames.length === 1 ? 'Entered by' : `Entered by (${word.playerNames.length})`}
                                                </Box>
                                                <Box sx={{ fontSize: 13 }}>{word.playerNames.join(', ')}</Box>
                                            </Box>
                                        }
                                        {...tooltipProps}
                                    >
                                        <Box
                                            component="span"
                                            onClick={(e) => e.stopPropagation()}
                                            aria-label={`Found by ${word.count}`}
                                            sx={{
                                                minWidth: 20,
                                                height: 20,
                                                px: 0.5,
                                                borderRadius: 9999,
                                                display: 'grid',
                                                placeItems: 'center',
                                                bgcolor: c.badge,
                                                color: c.badgeFg || c.fg,
                                                fontFamily: fonts.mono,
                                                fontWeight: 700,
                                                fontSize: 12,
                                                cursor: 'pointer',
                                            }}
                                        >
                                            {word.count}
                                        </Box>
                                    </Tooltip>
                                </Box>
                            );
                        })}
                    </Box>
                ) : (
                    <Typography variant="body2" sx={{ color: tokens.inkVariant, textAlign: 'center', py: 2 }}>
                        No words were found this round.
                    </Typography>
                )}
            </Box>

            {!isGameEnded && (
                <Box sx={{ display: 'flex', gap: 1.5 }}>
                    {room.ownerID === playerID && (
                        <Button variant="outlined" size="large" onClick={handleForceStart} sx={{ flexShrink: 0 }}>
                            Force Start
                        </Button>
                    )}
                    <Button
                        variant={isReady ? 'outlined' : 'contained'}
                        size="large"
                        fullWidth
                        onClick={handleReady}
                        startIcon={isReady ? <CheckCircleRounded sx={{ color: tokens.primary }} /> : <CheckCircleOutlineRounded />}
                        sx={isReady ? { bgcolor: tokens.primaryTint, borderColor: tokens.primaryTint, color: tokens.onPrimaryTint, '&:hover': { bgcolor: tokens.primaryTint, borderColor: tokens.cyan } } : undefined}
                    >
                        {isReady ? 'Ready! Waiting for others' : 'Ready!'}
                    </Button>
                </Box>
            )}
        </>
    );
}
