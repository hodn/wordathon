import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Snackbar from '@mui/material/Snackbar';
import Dialog from '@mui/material/Dialog';
import ShareOutlined from '@mui/icons-material/ShareOutlined';
import ContentCopyRounded from '@mui/icons-material/ContentCopyRounded';
import QRCode from "react-qr-code";
import { tokens, fonts, sectionCard } from '../theme';

export default function InviteLinkCard({ room }) {
    const parts = window.location.href.split('/');
    const inviteLink = 'https://' + parts[2] + '/' + parts[3] + "/join/" + room.ID;
    const displayLink = inviteLink.replace(/^https:\/\//, '').replace('/#/', '/');
    const [snackOpen, setSnackOpen] = useState(false);
    const [qrOpen, setQrOpen] = useState(false);
    const canShare = Boolean(navigator.canShare);

    const dataShare = {
        title: 'Wordathon',
        text: (room.players[room.ownerID]?.name || 'A player') + ' challenges you to a game!',
        url: inviteLink
    };

    const copyToClipboard = () => {
        navigator.clipboard?.writeText(inviteLink);
        setSnackOpen(true);
    };

    const shareLink = async () => {
        try {
            await navigator.share(dataShare);
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <Box component="section" sx={sectionCard}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 2 }}>
                <Box>
                    <Typography variant="h5" component="h2">Invite Friends</Typography>
                    <Typography variant="body2" sx={{ color: tokens.inkVariant, mt: 0.5 }}>
                        Scan the QR or share the room link
                    </Typography>
                </Box>
                <Box
                    component="button"
                    type="button"
                    onClick={() => setQrOpen(true)}
                    aria-label="Show QR code"
                    sx={{
                        flexShrink: 0,
                        p: '6px',
                        width: 64,
                        height: 64,
                        bgcolor: '#fff',
                        border: `1px solid ${tokens.hairline}`,
                        borderRadius: '10px',
                        cursor: 'zoom-in',
                        transition: 'transform 90ms',
                        '&:active': { transform: 'scale(0.95)' },
                    }}
                >
                    <QRCode value={inviteLink} size={50} fgColor={tokens.ink} style={{ display: 'block', width: '100%', height: '100%' }} />
                </Box>
            </Box>

            <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
                <Box
                    component="button"
                    type="button"
                    onClick={copyToClipboard}
                    title="Copy link"
                    sx={{
                        flex: 1,
                        minWidth: 0,
                        height: 36,
                        px: 1.5,
                        textAlign: 'left',
                        bgcolor: tokens.surfaceLow,
                        border: `1px solid ${tokens.hairline}`,
                        borderRadius: '10px',
                        fontFamily: fonts.mono,
                        fontWeight: 700,
                        fontSize: 12,
                        color: tokens.ink,
                        cursor: 'copy',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                    }}
                >
                    {displayLink}
                </Box>
                <Button
                    onClick={canShare ? shareLink : copyToClipboard}
                    startIcon={canShare ? <ShareOutlined /> : <ContentCopyRounded />}
                    sx={{
                        minHeight: 36,
                        px: 2,
                        flexShrink: 0,
                        bgcolor: tokens.primaryTint,
                        color: tokens.onPrimaryTint,
                        border: `1px solid ${tokens.hairline}`,
                        '&:hover': { bgcolor: '#B5F1FA' },
                    }}
                >
                    {canShare ? 'Share' : 'Copy'}
                </Button>
            </Box>

            <Dialog open={qrOpen} onClose={() => setQrOpen(false)} PaperProps={{ sx: { maxWidth: 360 } }}>
                <Box sx={{ p: 3, textAlign: 'center' }} onClick={() => setQrOpen(false)}>
                    <Box sx={{ p: 2, bgcolor: '#fff', border: `1px solid ${tokens.hairline}`, borderRadius: '14px', display: 'inline-block' }}>
                        <QRCode value={inviteLink} size={240} fgColor={tokens.ink} />
                    </Box>
                    <Typography variant="subtitle1" sx={{ mt: 2 }}>Scan to join</Typography>
                    <Typography sx={{ fontFamily: fonts.mono, fontWeight: 700, fontSize: 14, color: tokens.primary, mt: 0.5 }}>
                        ROOM #{room.ID}
                    </Typography>
                </Box>
            </Dialog>

            <Snackbar
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
                open={snackOpen}
                autoHideDuration={2000}
                onClose={() => setSnackOpen(false)}
                message="Link copied to clipboard"
            />
        </Box>
    );
}
