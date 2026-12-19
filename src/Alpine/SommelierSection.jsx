import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  TextField,
  Dialog,
  Divider,
} from '@mui/material';

import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

export default function ReservationBookingSection({ isDarkMode = true }) {
  const [hostName, setHostName] = useState('');
  const [phoneNo, setPhoneNo] = useState('');
  const [plannedDate, setPlannedDate] = useState('2026-11-20');
  const [confirmationPass, setConfirmationPass] = useState(null);

  // Exact 2nd Image Slate Dark Palette (#1C1A24)
  const colors = {
    canvas: isDarkMode ? '#0B0A0F' : '#1C1A24',
    surfaceDeep: isDarkMode ? '#13111A' : '#23202E',
    surfaceElevated: isDarkMode ? '#1D1A26' : '#2E2A3B',
    border: isDarkMode ? 'rgba(200, 176, 132, 0.22)' : 'rgba(200, 176, 132, 0.32)',
    gold: '#C8B084',
    goldBright: '#E8D4B0',
    sage: '#A1B79E',
    textPrimary: '#F6F4F8',
    textMuted: '#A6A0AD',
    inputBg: isDarkMode ? '#08070B' : '#171520',
  };

  const handleBooking = (e) => {
    e.preventDefault();
    if (!hostName.trim() || !phoneNo.trim()) {
      alert('Please provide your Host Name and Phone Number.');
      return;
    }

    setConfirmationPass({
      code: `RSV-${Math.floor(1000 + Math.random() * 9000)}-RES`,
      host: hostName,
      phone: phoneNo,
      date: plannedDate,
    });
  };

  // 100% Autofill & White Overlay Fix Style
  const inputOverrideStyle = {
    color: `${colors.textPrimary} !important`,
    fontSize: '0.94rem',
    px: 1.8,
    py: 1.5,
    // Browser autofill white background ne dark background sathe override kare chhe:
    '&:-webkit-autofill, &:-webkit-autofill:hover, &:-webkit-autofill:focus, &:-webkit-autofill:active': {
      WebkitBoxShadow: `0 0 0 1000px ${colors.inputBg} inset !important`,
      WebkitTextFillColor: `${colors.textPrimary} !important`,
      caretColor: colors.textPrimary,
      transition: 'background-color 5000s ease-in-out 0s !important',
    },
  };

  return (
    <Box
      component="section"
      id="reservation-booking-section"
      sx={{
        backgroundColor: colors.canvas,
        color: colors.textPrimary,
        py: { xs: 8, md: 12 },
        position: 'relative',
        transition: 'background-color 0.4s ease',
      }}
    >
     

      {/* Confirmation Pass Modal */}
      <Dialog
        open={Boolean(confirmationPass)}
        onClose={() => setConfirmationPass(null)}
        BackdropProps={{ sx: { backgroundColor: 'rgba(0, 0, 0, 0.92)', backdropFilter: 'blur(10px)' } }}
        PaperProps={{
          sx: {
            backgroundColor: colors.surfaceDeep,
            color: colors.textPrimary,
            border: `1.5px solid ${colors.border}`,
            borderRadius: '20px',
            maxWidth: 460,
            width: '100%',
            p: 3.5,
            textAlign: 'center',
          },
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
          <Box
            sx={{
              width: 54,
              height: 54,
              borderRadius: '50%',
              backgroundColor: 'rgba(200, 176, 132, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: colors.gold,
              border: `1px solid ${colors.gold}50`,
            }}
          >
            <CheckCircleOutlineIcon sx={{ fontSize: 32 }} />
          </Box>
        </Box>

        <Typography variant="h5" sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, mb: 1 }}>
          Reservation Logged
        </Typography>

        <Typography variant="body2" sx={{ color: colors.textMuted, fontSize: '0.85rem', mb: 3 }}>
          Our guest experience director has registered your booking. A confirmation briefing has been dispatched.
        </Typography>

        {confirmationPass && (
          <Box sx={{ p: 2, borderRadius: '12px', backgroundColor: colors.inputBg, border: `1px solid ${colors.border}`, mb: 3, textAlign: 'left' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="caption" sx={{ color: colors.textMuted }}>DOSSIER REF</Typography>
              <Typography variant="caption" sx={{ fontFamily: 'monospace', fontWeight: 700, color: colors.gold }}>
                {confirmationPass.code}
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ fontSize: '0.85rem', mb: 0.3 }}>
              <strong>Host:</strong> {confirmationPass.host}
            </Typography>
            <Typography variant="body2" sx={{ fontSize: '0.85rem', mb: 0.3 }}>
              <strong>Phone:</strong> {confirmationPass.phone}
            </Typography>
            <Typography variant="body2" sx={{ fontSize: '0.85rem', mb: 1 }}>
              <strong>Date:</strong> {confirmationPass.date}
            </Typography>
            <Divider sx={{ borderColor: colors.border, my: 1 }} />
            <Typography variant="caption" sx={{ color: colors.gold, fontWeight: 700 }}>
              STATUS: PRIORITY ITINERARY ASSIGNED
            </Typography>
          </Box>
        )}

        <Button
          fullWidth
          variant="contained"
          onClick={() => setConfirmationPass(null)}
          sx={{
            backgroundColor: colors.gold,
            color: '#0B0A0F',
            fontWeight: 700,
            py: 1.2,
            borderRadius: '10px',
            textTransform: 'uppercase',
            fontFamily: 'monospace',
            '&:hover': { backgroundColor: colors.sage },
          }}
        >
          Done & Close
        </Button>
      </Dialog>
    </Box>
  );
}