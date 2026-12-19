import React from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  TextField,
} from '@mui/material';

import DiamondIcon from '@mui/icons-material/Diamond';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ShieldOutlinedIcon from '@mui/icons-material/ShieldOutlined';

export default function Footer({ isDarkMode = true, onNavigate = () => {} }) {
  const colors = {
    canvas: isDarkMode ? '#0B0A0F' : '#1C1A24',
    surfaceDeep: isDarkMode ? '#13111A' : '#221F2D',
    surfaceElevated: isDarkMode ? '#1C1826' : '#2C273A',
    border: 'rgba(200, 176, 132, 0.35)',
    borderSubtle: 'rgba(200, 176, 132, 0.12)',
    gold: '#C8B084',
    goldLight: '#E8D4B0',
    goldGlow: 'rgba(200, 176, 132, 0.15)',
    sage: '#A1B79E',
    textPrimary: '#FFFFFF',
    textMuted: '#9690A0',
  };

  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: colors.surfaceDeep,
        color: colors.textPrimary,
        borderTop: `2px solid ${colors.border}`,
        pt: { xs: 9, md: 12 },
        pb: 5,
        position: 'relative',
        zIndex: 2,
        overflow: 'hidden',
        boxShadow: '0 -20px 80px rgba(0,0,0,0.8)',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: '60%',
          height: '1px',
          background: 'linear-gradient(90deg, transparent, #C8B084, transparent)',
        },
      }}
    >
      <Container maxWidth="xl" sx={{ px: { xs: 3, md: 6 } }}>
        {/* TOP BRAND & NEWSLETTER STRIP */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', lg: '1.2fr 1.8fr' },
            gap: 6,
            pb: 7,
            borderBottom: `1px solid ${colors.borderSubtle}`,
            alignItems: 'center',
          }}
        >
          {/* Brand Info */}
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2.5 }}>
              <Box
                sx={{
                  width: 50,
                  height: 50,
                  borderRadius: '14px',
                  backgroundColor: colors.surfaceElevated,
                  border: `1.5px solid ${colors.border}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: `0 0 25px ${colors.goldGlow}`,
                }}
              >
                <DiamondIcon sx={{ color: colors.gold, fontSize: 26 }} />
              </Box>
              <Box>
                <Typography
                  variant="h4"
                  sx={{
                    fontFamily: '"Cinzel", "Playfair Display", serif',
                    fontWeight: 700,
                    letterSpacing: '0.28em',
                    color: colors.textPrimary,
                    lineHeight: 1,
                  }}
                >
                  ALPINE
                </Typography>
                <Typography
                  variant="caption"
                  sx={{
                    fontFamily: 'monospace',
                    fontSize: '0.65rem',
                    letterSpacing: '0.35em',
                    color: colors.gold,
                    textTransform: 'uppercase',
                    display: 'block',
                    mt: 0.5,
                  }}
                >
                  Resort & Living • 5-Star Sanctuary
                </Typography>
              </Box>
            </Box>
            <Typography variant="body2" sx={{ color: colors.textMuted, lineHeight: 1.85, maxWidth: 440, fontSize: '0.92rem' }}>
              An unmatched sanctuary of alpine elegance, private forest retreats, and royal hospitality. Designed for those who seek absolute distinction.
            </Typography>
          </Box>

          {/* Exclusive Newsletter Signup */}
          <Box
            sx={{
              backgroundColor: colors.surfaceElevated,
              p: { xs: 3.5, sm: 4.5 },
              borderRadius: '28px',
              border: `1.5px solid ${colors.border}`,
              boxShadow: `0 25px 60px rgba(0,0,0,0.7)`,
              position: 'relative',
              '&::after': {
                content: '""',
                position: 'absolute',
                inset: 0,
                borderRadius: '28px',
                border: '1px solid rgba(255,255,255,0.03)',
                pointerEvents: 'none',
              },
            }}
          >
            <Typography variant="subtitle1" sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, color: colors.gold, mb: 1, fontSize: '1.15rem' }}>
              Join The Alpine Inner Circle
            </Typography>
            <Typography variant="body2" sx={{ color: colors.textMuted, mb: 3, fontSize: '0.88rem' }}>
              Receive private invitations, seasonal retreat openings, and bespoke member privileges.
            </Typography>
            
            <Box
              component="form"
              onSubmit={(e) => { e.preventDefault(); alert('Subscribed successfully to Alpine Inner Circle!'); }}
              sx={{ display: 'flex', gap: 1.5, flexDirection: { xs: 'column', sm: 'row' } }}
            >
              <TextField
                placeholder="Enter your elite email address"
                type="email"
                required
                fullWidth
                size="small"
                autoComplete="off"
                InputLabelProps={{ style: { color: colors.textMuted } }}
                sx={{
                  input: {
                    color: colors.textPrimary,
                    WebkitBoxShadow: '0 0 0 1000px #1C1826 inset',
                    WebkitTextFillColor: '#FFFFFF',
                    fontSize: '0.9rem',
                  },
                  '& .MuiOutlinedInput-root': {
                    backgroundColor: colors.canvas,
                    borderRadius: '14px',
                    '& fieldset': { borderColor: colors.border },
                    '&:hover fieldset': { borderColor: colors.gold },
                    '&.Mui-focused fieldset': { borderColor: colors.gold },
                  },
                }}
              />
              <Button
                type="submit"
                variant="contained"
                endIcon={<ArrowForwardIcon />}
                sx={{
                  backgroundColor: colors.gold,
                  color: '#0B0A0F',
                  fontWeight: 800,
                  fontFamily: 'monospace',
                  fontSize: '0.8rem',
                  py: 1.4,
                  px: 3.5,
                  borderRadius: '14px',
                  textTransform: 'uppercase',
                  whiteSpace: 'nowrap',
                  boxShadow: `0 8px 25px ${colors.goldGlow}`,
                  '&:hover': { backgroundColor: colors.goldLight },
                }}
              >
                Join
              </Button>
            </Box>
          </Box>
        </Box>

        {/* MAIN FOOTER LINKS GRID */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
            gap: 5,
            py: 7,
            borderBottom: `1px solid ${colors.borderSubtle}`,
          }}
        >
          {/* Column 1: Sanctuary Stays */}
          <Box>
            <Typography variant="subtitle2" sx={{ fontFamily: 'monospace', color: colors.gold, letterSpacing: '0.2em', mb: 3, fontWeight: 800, fontSize: '0.82rem' }}>
              LUXURY SANCTUARY
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.8 }}>
              {['Alpine Penthouse Suites', 'Private Forest Chalets', 'Royal Banquet Halls', 'Executive Work Spaces', 'Alpine Library & Lounge'].map((item, idx) => (
                <Typography
                  key={idx}
                  variant="body2"
                  onClick={() => onNavigate('stays')}
                  sx={{
                    color: colors.textMuted,
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                    transition: 'all 0.25s ease',
                    '&:hover': { color: colors.gold, transform: 'translateX(4px)' },
                  }}
                >
                  {item}
                </Typography>
              ))}
            </Box>
          </Box>

          {/* Column 2: Guest Services */}
          <Box>
            <Typography variant="subtitle2" sx={{ fontFamily: 'monospace', color: colors.gold, letterSpacing: '0.2em', mb: 3, fontWeight: 800, fontSize: '0.82rem' }}>
              BESPOKE SERVICES
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.8 }}>
              {['24/7 Butler & Dining', 'Emergency Medical Desk', 'Pet Spa & Grooming', 'Helicopter Landing Pad', 'Private Forest Trails'].map((item, idx) => (
                <Typography
                  key={idx}
                  variant="body2"
                  onClick={() => onNavigate('services')}
                  sx={{
                    color: colors.textMuted,
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                    transition: 'all 0.25s ease',
                    '&:hover': { color: colors.gold, transform: 'translateX(4px)' },
                  }}
                >
                  {item}
                </Typography>
              ))}
            </Box>
          </Box>

          {/* Column 3: Concierge & Support */}
          <Box>
            <Typography variant="subtitle2" sx={{ fontFamily: 'monospace', color: colors.gold, letterSpacing: '0.2em', mb: 3, fontWeight: 800, fontSize: '0.82rem' }}>
              CONCIERGE DESK
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.8 }}>
              {['My Bookings & Stays', 'Saved Sanctuary Wishlist', 'Google ID & QR Reviews', 'Privacy Policy & Terms', 'Direct Management Contact'].map((item, idx) => (
                <Typography
                  key={idx}
                  variant="body2"
                  onClick={() => onNavigate('profile')}
                  sx={{
                    color: colors.textMuted,
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                    transition: 'all 0.25s ease',
                    '&:hover': { color: colors.gold, transform: 'translateX(4px)' },
                  }}
                >
                  {item}
                </Typography>
              ))}
            </Box>
          </Box>

          {/* Column 4: Contact & Location */}
          <Box>
            <Typography variant="subtitle2" sx={{ fontFamily: 'monospace', color: colors.gold, letterSpacing: '0.2em', mb: 3, fontWeight: 800, fontSize: '0.82rem' }}>
              GLOBAL HEADQUARTERS
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.2 }}>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                <LocationOnOutlinedIcon sx={{ color: colors.gold, fontSize: 20, mt: 0.3 }} />
                <Typography variant="body2" sx={{ color: colors.textMuted, fontSize: '0.88rem', lineHeight: 1.6 }}>
                  Alpine Heights, Glacier Ridge Pathway, Swiss Alps / Global Domain
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <PhoneOutlinedIcon sx={{ color: colors.gold, fontSize: 20 }} />
                <Typography variant="body2" sx={{ color: colors.textMuted, fontSize: '0.88rem', fontFamily: 'monospace' }}>
                  +41 800 ALPINE LUX
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <EmailOutlinedIcon sx={{ color: colors.gold, fontSize: 20 }} />
                <Typography variant="body2" sx={{ color: colors.textMuted, fontSize: '0.88rem', fontFamily: 'monospace' }}>
                  concierge@alpine.resort
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>

        {/* BOTTOM COPYRIGHT & LEGAL BAR */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'space-between',
            alignItems: 'center',
            pt: 4.5,
            gap: 2.5,
            textAlign: { xs: 'center', sm: 'left' },
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <ShieldOutlinedIcon sx={{ color: colors.gold, fontSize: 18 }} />
            <Typography variant="caption" sx={{ color: colors.textMuted, fontFamily: 'monospace', fontSize: '0.78rem' }}>
              © 2026 ALPINE Resort & Living Corporation. All Rights Reserved. Crafted for Royalty.
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', gap: 3.5 }}>
            <Typography variant="caption" sx={{ color: colors.textMuted, cursor: 'pointer', fontFamily: 'monospace', fontSize: '0.78rem', '&:hover': { color: colors.gold } }}>
              Privacy Terms
            </Typography>
            <Typography variant="caption" sx={{ color: colors.textMuted, cursor: 'pointer', fontFamily: 'monospace', fontSize: '0.78rem', '&:hover': { color: colors.gold } }}>
              Security Protocol
            </Typography>
            <Typography variant="caption" sx={{ color: colors.textMuted, cursor: 'pointer', fontFamily: 'monospace', fontSize: '0.78rem', '&:hover': { color: colors.gold } }}>
              Cookie Preferences
            </Typography>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}