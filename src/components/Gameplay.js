import React, { useState, useEffect, useRef, useCallback } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import ShuffleRounded from '@mui/icons-material/ShuffleRounded';
import BackspaceOutlined from '@mui/icons-material/BackspaceOutlined';
import SendRounded from '@mui/icons-material/SendRounded';
import MenuBookOutlined from '@mui/icons-material/MenuBookOutlined';
import InfoOutlined from '@mui/icons-material/InfoOutlined';
import Timer from './Timer';
import { tokens, fonts, monoNums, ease } from '../theme';
import { wordPoints, potentialPoints } from '../game';

const identityOrder = (n) => Array.from({ length: n }, (_, i) => i);

function ScorePill({ label, points, tint }) {
    return (
        <Box
            sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 0.75,
                px: 1.5,
                py: 0.5,
                minWidth: 0,
                borderRadius: 9999,
                bgcolor: tint ? tokens.primaryTint : tokens.surfaceLow,
                color: tint ? tokens.onPrimaryTint : tokens.ink,
                border: `1px solid ${tint ? tokens.primaryTint : tokens.hairline}`,
            }}
        >
            <Box component="span" sx={{ fontSize: 12, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 72 }}>
                {label}
            </Box>
            <Box component="span" sx={{ ...monoNums, fontSize: 14 }}>{points}</Box>
        </Box>
    );
}

// Unique (found first) = cyan tint, shared = orange tint, rejected = struck-through neutral.
const chipColors = (result) => {
    if (result === 2) return { bgcolor: tokens.primaryTint, color: tokens.onPrimaryTint, border: `1px solid ${tokens.primaryTint}` };
    if (result === 1) return { bgcolor: tokens.secondaryTint, color: tokens.onSecondaryTint, border: `1px solid ${tokens.secondaryTint}` };
    return { bgcolor: tokens.surfaceContainer, color: tokens.inkVariant, border: `1px solid ${tokens.hairline}`, textDecoration: 'line-through' };
};

const tileBase = {
    position: 'relative',
    display: 'grid',
    placeItems: 'center',
    borderRadius: '10px',
    fontFamily: fonts.display,
    fontWeight: 800,
    textTransform: 'uppercase',
    lineHeight: 1,
    userSelect: 'none',
    touchAction: 'manipulation',
    transition: `transform 90ms ${ease}, background-color 120ms ${ease}`,
    '&:focus-visible': { outline: `2px solid ${tokens.primary}`, outlineOffset: 2 },
};

export default function Gameplay(props) {
    const { room, socket, playerID } = props;
    const [pressedLetters, setPressedLetters] = useState([]);
    const [order, setOrder] = useState(() => identityOrder(room.roundLetters.length));
    const [feedback, setFeedback] = useState(null);
    const [evaluations, setEvaluations] = useState([]);
    const feedbackTimer = useRef(null);

    const letters = room.roundLetters;
    const word = pressedLetters.map(i => letters[i]).join('');

    useEffect(() => {
        socket.on("evaluationReply", (reply) => {
            let text;
            if (reply.definitions && reply.definitions.length) text = reply.definitions[0];
            if (!reply.result) text = reply.definitions ? 'Already played this round.' : 'Not in word list.';
            setFeedback({ word: reply.word, text, ok: Boolean(reply.result) });
            // Restart the timer so an earlier reply doesn't hide this one early
            clearTimeout(feedbackTimer.current);
            feedbackTimer.current = setTimeout(() => setFeedback(null), 3000);
            // One chip per word: a word can come back more than once (double tap on Send,
            // re-submitting it, or re-submitting after a reconnect gave us a new player ID).
            // Keep the first chip, upgrading its result if a later reply is better.
            setEvaluations(evaluations => {
                const existing = evaluations.findIndex(e => e.word === reply.word);
                if (existing === -1) return [...evaluations, reply];
                if (reply.result <= evaluations[existing].result) return evaluations;
                const next = [...evaluations];
                next[existing] = { ...evaluations[existing], ...reply };
                return next;
            });
        });

        return () => {
            socket.off("evaluationReply");
            clearTimeout(feedbackTimer.current);
        };
    }, [socket]);

    // Clear the board when a round ends and when a new one starts. Keying on the round
    // number too covers a client that missed the end-of-round update (e.g. while
    // reconnecting) and would otherwise keep last round's words and pressed letters.
    useEffect(() => {
        setEvaluations([]);
        setPressedLetters([]);
        setOrder(identityOrder(room.roundLetters.length));
    }, [room.inRound, room.round, room.roundLetters.length]);

    const addLetter = useCallback((index) => {
        setPressedLetters(prev => (prev.includes(index) ? prev : [...prev, index]));
    }, []);

    const removeAt = (position) => setPressedLetters(prev => prev.filter((_, j) => j !== position));
    const deleteInput = useCallback(() => setPressedLetters(prev => prev.slice(0, -1)), []);

    const submitWord = useCallback(() => {
        if (word.length < 3 || !room.inRound) return;
        socket.emit("evaluateWordEntry", word);
        setPressedLetters([]);
    }, [word, room.inRound, socket]);

    const shuffle = () => {
        setOrder(prev => {
            const next = [...prev];
            for (let i = next.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [next[i], next[j]] = [next[j], next[i]];
            }
            return next;
        });
    };

    // Physical keyboard: type letters, Backspace to delete, Enter to play.
    useEffect(() => {
        const onKey = (e) => {
            if (e.metaKey || e.ctrlKey || e.altKey) return;
            if (e.key === 'Enter') { e.preventDefault(); submitWord(); return; }
            if (e.key === 'Backspace') { e.preventDefault(); deleteInput(); return; }
            if (e.key.length !== 1) return;
            const ch = e.key.toLowerCase();
            const idx = order.find(i => letters[i] === ch && !pressedLetters.includes(i));
            if (idx !== undefined) addLetter(idx);
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [order, letters, pressedLetters, addLetter, deleteInput, submitWord]);

    // HUD scores: you and your closest rival
    const players = Object.values(room.players || {}).filter(Boolean);
    const me = room.players?.[playerID];
    const rival = players.filter(p => p.ID !== playerID).sort((a, b) => b.points - a.points)[0];
    const accepted = evaluations.filter(e => e.result > 0).length;

    return (
        <Box sx={{ height: '100dvh', display: 'flex', flexDirection: 'column', maxWidth: 560, mx: 'auto', bgcolor: tokens.background }}>
            {/* HUD */}
            <Box component="header" sx={{ flexShrink: 0, px: 2, py: 1.5, bgcolor: tokens.surface, borderBottom: `1px solid ${tokens.hairline}`, display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', gap: 1 }}>
                <Box sx={{ justifySelf: 'start', minWidth: 0 }}>
                    <ScorePill label="You" points={me?.points ?? 0} tint />
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Box component="span" sx={{ fontSize: 12, fontWeight: 600, color: tokens.inkVariant }}>
                        R{room.round}/{room.settings.numberOfRounds}
                    </Box>
                    <Timer room={room} />
                </Box>
                <Box sx={{ justifySelf: 'end', minWidth: 0 }}>
                    {rival && <ScorePill label={rival.name} points={rival.points} />}
                </Box>
            </Box>

            {/* Word arena */}
            <Box component="main" sx={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', gap: 1.5, px: 2, py: 1.5 }}>
                <Box
                    aria-live="polite"
                    sx={{
                        flexShrink: 0,
                        minHeight: 44,
                        px: 1.5,
                        py: 1,
                        borderRadius: '10px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1,
                        bgcolor: feedback ? (feedback.ok ? tokens.primaryTint : tokens.surfaceContainer) : 'transparent',
                        color: feedback ? (feedback.ok ? tokens.onPrimaryTint : tokens.inkVariant) : tokens.outline,
                        border: feedback ? '1px solid transparent' : `1px dashed ${tokens.hairline}`,
                        transition: `background-color 200ms ${ease}`,
                    }}
                >
                    {feedback ? (
                        <>
                            {feedback.ok ? <MenuBookOutlined sx={{ fontSize: 20, flexShrink: 0 }} /> : <InfoOutlined sx={{ fontSize: 20, flexShrink: 0 }} />}
                            <Typography variant="body2" sx={{ color: 'inherit', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                                <Box component="strong" sx={{ fontWeight: 700, textTransform: 'uppercase' }}>{feedback.word}:</Box> {feedback.text}
                            </Typography>
                        </>
                    ) : (
                        <Typography variant="body2" sx={{ color: 'inherit' }}>Definitions of your words show up here.</Typography>
                    )}
                </Box>

                <Box component="section" sx={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', p: 2, bgcolor: tokens.surface, border: `1px solid ${tokens.hairline}`, borderRadius: '18px' }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.25, gap: 1 }}>
                        <Typography variant="h6" component="h1">Your Words ({accepted})</Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, fontSize: 12, fontWeight: 600, color: tokens.inkVariant }}>
                            <Box sx={{ width: 10, height: 10, borderRadius: 9999, bgcolor: tokens.cyan }} /> First
                            <Box sx={{ width: 10, height: 10, borderRadius: 9999, bgcolor: tokens.orange, ml: 0.75 }} /> Shared
                        </Box>
                    </Box>
                    <Box sx={{ flex: 1, minHeight: 0, overflowY: 'auto', display: 'flex', flexWrap: 'wrap', alignContent: 'flex-start', gap: 1 }}>
                        {evaluations.length === 0 && (
                            <Typography variant="body2" sx={{ color: tokens.outline }}>
                                Nouns of 3+ letters. Longer words score big.
                            </Typography>
                        )}
                        {evaluations.map((evaluation) => (
                            <Tooltip key={evaluation.word} title={evaluation.definitions?.[0] || ''} enterTouchDelay={0} leaveTouchDelay={3000} arrow>
                                <Box
                                    sx={{
                                        ...chipColors(evaluation.result),
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: 1,
                                        px: 1.5,
                                        height: 30,
                                        borderRadius: 9999,
                                        animation: `wa-enter 200ms ${ease}`,
                                    }}
                                >
                                    <Box component="span" sx={{ fontWeight: 700, fontSize: 14, letterSpacing: '0.6px', textTransform: 'uppercase' }}>{evaluation.word}</Box>
                                    <Box component="span" sx={{ ...monoNums, fontSize: 13 }}>
                                        {evaluation.result ? `+${wordPoints(evaluation.word, evaluation.result)}` : '0'}
                                    </Box>
                                </Box>
                            </Tooltip>
                        ))}
                    </Box>
                </Box>
            </Box>

            {/* Letter tray */}
            <Box component="footer" sx={{ flexShrink: 0, px: 2, pt: 1.5, pb: 'max(16px, env(safe-area-inset-bottom))', bgcolor: tokens.surfaceLow, borderTop: `1px solid ${tokens.hairline}`, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                <Box sx={{ minHeight: 58, px: 1.5, py: 1, bgcolor: tokens.surface, border: `1px solid ${tokens.hairline}`, borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1 }}>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, minWidth: 0 }}>
                        {pressedLetters.length === 0 && (
                            <Typography variant="body2" sx={{ color: tokens.outline, pl: 0.5 }}>Tap letters to build a word</Typography>
                        )}
                        {pressedLetters.map((idx, pos) => (
                            <Box
                                key={`${idx}-${pos}`}
                                component="button"
                                type="button"
                                onClick={() => removeAt(pos)}
                                aria-label={`Remove letter ${letters[idx].toUpperCase()} from word`}
                                sx={{
                                    ...tileBase,
                                    width: 36,
                                    height: 40,
                                    border: 'none',
                                    fontSize: 20,
                                    bgcolor: tokens.primaryTint,
                                    color: tokens.onPrimaryTint,
                                    cursor: 'pointer',
                                    animation: `wa-enter 120ms ${ease}`,
                                    '&:active': { transform: 'scale(0.95)' },
                                }}
                            >
                                {letters[idx]}
                            </Box>
                        ))}
                    </Box>
                    <Box component="span" sx={{ ...monoNums, fontSize: 14, flexShrink: 0, color: word.length >= 3 ? tokens.primary : tokens.outline }}>
                        {word.length >= 3 ? `+${potentialPoints(word)} pts` : `${word.length}/3`}
                    </Box>
                </Box>

                <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 1 }}>
                    {order.map((idx) => {
                        const used = pressedLetters.includes(idx);
                        return (
                            <Box
                                key={idx}
                                component="button"
                                type="button"
                                disabled={used}
                                onClick={() => addLetter(idx)}
                                aria-label={used ? `Letter ${letters[idx].toUpperCase()} already placed` : `Letter ${letters[idx].toUpperCase()}`}
                                sx={{
                                    ...tileBase,
                                    height: 48,
                                    fontSize: 24,
                                    letterSpacing: '-0.2px',
                                    ...(used
                                        ? { bgcolor: tokens.surfaceContainer, color: tokens.inkVariant, border: `1px dashed ${tokens.hairline}`, opacity: 0.5, cursor: 'default' }
                                        : {
                                            bgcolor: tokens.surface,
                                            color: tokens.ink,
                                            border: `1px solid ${tokens.hairline}`,
                                            boxShadow: '0 1px 2px rgba(2, 31, 41, 0.08)',
                                            cursor: 'pointer',
                                            '@media (hover: hover)': { '&:hover': { bgcolor: tokens.surfaceLow } },
                                            '&:active': { transform: 'scale(0.95)' },
                                        }),
                                }}
                            >
                                {letters[idx]}
                            </Box>
                        );
                    })}
                </Box>

                <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', touchAction: 'manipulation' }}>
                    <IconButton onClick={shuffle} aria-label="Shuffle letters" sx={{ width: 48, height: 48, flexShrink: 0, bgcolor: tokens.surface, border: `1px solid ${tokens.hairline}`, color: tokens.ink }}>
                        <ShuffleRounded />
                    </IconButton>
                    <Button variant="outlined" size="large" onClick={deleteInput} disabled={!pressedLetters.length} startIcon={<BackspaceOutlined />} sx={{ flexShrink: 0 }}>
                        Delete
                    </Button>
                    <Button variant="contained" size="large" fullWidth onClick={submitWord} disabled={word.length < 3 || !room.inRound} endIcon={<SendRounded />}>
                        Play Word
                    </Button>
                </Box>
            </Box>
        </Box>
    );
}
