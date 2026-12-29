import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import PlayArrowRounded from '@mui/icons-material/PlayArrowRounded';
import { tokens, sectionCard, ease } from '../theme';

const ROUNDS = [3, 5, 10].map(v => ({ value: v, label: String(v) }));
const DURATIONS = [30, 60, 90, 120].map(v => ({ value: v, label: `${v}s` }));
const DIFFICULTIES = [
    { value: 8, label: 'Hard (8)' },
    { value: 12, label: 'Normal (12)' },
    { value: 16, label: 'Easy (16)' },
];

function Segmented({ label, options, value, onChange }) {
    return (
        <Box role="radiogroup" aria-label={label}>
            <Typography variant="caption" component="div" sx={{ color: tokens.inkVariant, mb: 0.75 }}>{label}</Typography>
            <Box sx={{ display: 'grid', gridTemplateColumns: `repeat(${options.length}, 1fr)`, gap: 1 }}>
                {options.map(opt => {
                    const selected = opt.value === value;
                    return (
                        <Box
                            key={opt.value}
                            component="button"
                            type="button"
                            role="radio"
                            aria-checked={selected}
                            onClick={() => onChange(opt.value)}
                            sx={{
                                height: 36,
                                borderRadius: 9999,
                                border: `1px solid ${selected ? tokens.cyan : tokens.hairline}`,
                                bgcolor: selected ? tokens.cyan : tokens.surfaceLow,
                                color: selected ? '#fff' : tokens.ink,
                                font: 'inherit',
                                fontWeight: 700,
                                fontSize: 13,
                                cursor: 'pointer',
                                whiteSpace: 'nowrap',
                                transition: `transform 90ms ${ease}, background-color 120ms ${ease}`,
                                '&:active': { transform: 'scale(0.95)' },
                                '&:focus-visible': { outline: `2px solid ${tokens.primary}`, outlineOffset: 2 },
                            }}
                        >
                            {opt.label}
                        </Box>
                    );
                })}
            </Box>
        </Box>
    );
}

export default function GameParameters(props) {
    const [roundDuration, setRoundDuration] = useState(60);
    const [numberOfRounds, setNumberOfRounds] = useState(5);
    const [numberOfLetters, setNumberOfLetters] = useState(12);

    const startGame = () => {
        props.emitStart({ roundDuration, numberOfRounds, numberOfLetters });
    };

    return (
        <Box component="section" sx={sectionCard}>
            <Typography variant="h5" component="h2" sx={{ mb: 2 }}>Game Settings</Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.75 }}>
                <Segmented label="Rounds" options={ROUNDS} value={numberOfRounds} onChange={setNumberOfRounds} />
                <Segmented label="Round Time" options={DURATIONS} value={roundDuration} onChange={setRoundDuration} />
                <Segmented label="Difficulty (Tray Letters)" options={DIFFICULTIES} value={numberOfLetters} onChange={setNumberOfLetters} />
            </Box>
            <Button variant="contained" size="large" fullWidth startIcon={<PlayArrowRounded />} onClick={startGame} sx={{ mt: 2.5 }}>
                Start Game
            </Button>
        </Box>
    );
}
