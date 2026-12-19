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

import FitnessCenterIcon from '@mui/icons-material/FitnessCenter';
import SelfImprovementIcon from '@mui/icons-material/SelfImprovement';
import BoltIcon from '@mui/icons-material/Bolt';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import MonitorHeartIcon from '@mui/icons-material/MonitorHeart';
import ShieldOutlinedIcon from '@mui/icons-material/ShieldOutlined';

// 3 CLEAR & SIMPLE WELLNESS PILLARS (ALL 100% FREE FOR GUESTS)
const ROTUNDA_ARENAS = [
  {
    id: '01',
    code: 'FITNESS-GYM',
    badge: 'ALPINE GYM',
    title: 'Modern Fitness Gym & Training Zone',
    tagline: 'Full cardio workout, heavy weight lifting, and professional running machines.',
    timing: 'Open 24 Hours Daily for Hotel Guests',
    telemetry: {
      zone: 'Daily Cardio & Strength',
      oxygen: 'Fresh Mountain Air Flow',
      capacity: 'Up to 10 Persons',
      metricTitle: 'WORKOUT TYPE',
      metricVal: 'Full Body Fitness',
    },
    coach: 'Fitness Trainer Marco Valenti',
    features: ['Heavy Dumbbells & Barbell Sets', 'Smart Running Treadmills', 'Cold Drinking Water & Towels'],
    visual: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1600&q=85',
  },
  {
    id: '02',
    code: 'YOGA-STUDIO',
    badge: 'YOGA PAVILION',
    title: 'Morning Mountain Yoga & Meditation',
    tagline: 'Calm glass room with mountain views, clean exercise mats, and deep breathing.',
    timing: 'Daily Morning: 07:00 AM • Evening: 05:30 PM',
    telemetry: {
      zone: 'Mind Peace & Body Stretching',
      oxygen: 'Quiet Mountain View Deck',
      capacity: 'Up to 12 Persons',
      metricTitle: 'SESSION STYLE',
      metricVal: 'Gentle Yoga Flow',
    },
    coach: 'Yoga Instructor Elena Szekely',
    features: ['Comfortable Warm Yoga Mats', 'Peaceful Sound Bowls', 'Fresh Herbal Warm Tea'],
    visual: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=1600&q=85',
  },
  {
    id: '03',
    code: 'BODY-RECOVERY',
    badge: 'RECOVERY LAB',
    title: 'Body Muscle Pain Relief & Massage',
    tagline: 'Quick muscle tiredness relief with warm leg massage boots and massage guns.',
    timing: 'Open Daily: 08:00 AM to 09:00 PM',
    telemetry: {
      zone: 'Leg & Back Muscle Rest',
      oxygen: 'Private Relaxing Cabins',
      capacity: '1-on-1 Personal Care',
      metricTitle: 'BODY RELIEF',
      metricVal: 'Fast Recovery',
    },
    coach: 'Physio Expert Dr. Lucas Meyer',
    features: ['Electric Leg Massage Boots', 'Deep Muscle Massage Guns', 'Energy Drink & Fruit Juice'],
    visual: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1600&q=85',
  },
];

export default function FitnessRotundaSection({ isDarkMode = true }) {
  const [selectedIdx, setSelectedIdx] = useState(0);

  // Reservation inputs
  const [suiteNo, setSuiteNo] = useState('');
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [preferredHour, setPreferredHour] = useState('07:30');
  const [confirmedPass, setConfirmedPass] = useState(null);

  // Exact Slate Dark Palette
  const colors = {
    canvas: isDarkMode ? '#0B0A0F' : '#1C1A24',
    surfaceDeep: isDarkMode ? '#13111A' : '#221F2D',
    surfaceElevated: isDarkMode ? '#1C1826' : '#2C273A',
    border: 'rgba(200, 176, 132, 0.28)',
    borderSubtle: 'rgba(200, 176, 132, 0.12)',
    gold: '#C8B084',
    goldLight: '#E8D4B0',
    goldGlow: 'rgba(200, 176, 132, 0.35)',
    sage: '#A1B79E',
    textPrimary: '#F6F4F8',
    textMuted: '#9690A0',
    inputBg: isDarkMode ? '#08070B' : '#151320',
  };

  const currentArena = ROTUNDA_ARENAS[selectedIdx];

  // 100% Autofill & Permanent Dark Styling
  const customInputStyle = {
    color: `${colors.textPrimary} !important`,
    fontSize: { xs: '0.82rem', sm: '0.86rem' },
    px: 1.4,
    py: 1.05,
    backgroundColor: `${colors.inputBg} !important`,
    borderRadius: '10px',
    '&:-webkit-autofill, &:-webkit-autofill:hover, &:-webkit-autofill:focus, &:-webkit-autofill:active': {
      WebkitBoxShadow: `0 0 0 1000px ${colors.inputBg} inset !important`,
      WebkitTextFillColor: `${colors.textPrimary} !important`,
      caretColor: colors.textPrimary,
      transition: 'background-color 5000s ease-in-out 0s !important',
    },
  };

  const handleAuthorize = (e) => {
    e.preventDefault();
    if (!suiteNo.trim() || !guestName.trim() || !guestPhone.trim()) {
      alert('Please fill in your Room Number, Name, and Phone Number.');
      return;
    }

    setConfirmedPass({
      passId: `FIT-${Math.floor(100 + Math.random() * 900)}-VIP`,
      title: currentArena.title,
      badge: currentArena.badge,
      timing: preferredHour,
      coach: currentArena.coach,
      suiteNo,
      guestName,
      guestPhone,
      rate: 'FREE FOR GUESTS',
    });
  };

  return (
    <Box
      component="section"
      id="fitness-rotunda-section"
      sx={{
        backgroundColor: colors.canvas,
        color: colors.textPrimary,
        mt: { xs: '-40px', md: '-70px' },
        pt: 0,
        pb: { xs: 7, md: 14 },
        position: 'relative',
        zIndex: 2,
        transition: 'background-color 0.4s ease',
      }}
    >
      <Container maxWidth="xl" sx={{ px: { xs: 2, sm: 3, md: 5 } }}>
        <Box sx={{ width: '100%', height: '1px', backgroundColor: colors.borderSubtle, mb: { xs: 3, md: 4.5 } }} />

        {/* =========================================================================
            1. EDITORIAL HEADER
           ========================================================================= */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            justifyContent: 'space-between',
            alignItems: { xs: 'center', md: 'flex-end' },
            textAlign: { xs: 'center', md: 'left' },
            pb: 2,
            mb: { xs: 3, md: 4.5 },
            borderBottom: `1px solid ${colors.borderSubtle}`,
            gap: 2,
          }}
        >
          <Box sx={{ maxWidth: 840, mx: { xs: 'auto', md: 0 } }}>
            <Box
              sx={{
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'row' },
                alignItems: 'center',
                justifyContent: { xs: 'center', md: 'flex-start' },
                gap: { xs: 0.8, sm: 1.2 },
                mb: 1,
                width: '100%',
              }}
            >
              <MonitorHeartIcon sx={{ fontSize: 18, color: colors.gold, flexShrink: 0 }} />
              <Typography
                variant="caption"
                sx={{
                  fontFamily: 'monospace',
                  color: colors.gold,
                  letterSpacing: { xs: '0.10em', sm: '0.24em' },
                  fontWeight: 700,
                  fontSize: { xs: '0.65rem', sm: '0.74rem' },
                }}
              >
                HOTEL HEALTH & FITNESS • WORKOUT GYM, YOGA & RECOVERY
              </Typography>
            </Box>

            <Typography
              variant="h3"
              sx={{
                fontFamily: '"Playfair Display", serif',
                fontWeight: 600,
                fontSize: { xs: '1.75rem', sm: '2.4rem', md: '3.1rem' },
                lineHeight: 1.15,
                letterSpacing: '-0.02em',
              }}
            >
              Fitness Gym, Yoga & Body Care
            </Typography>

            <Typography variant="body2" sx={{ color: colors.sage, mt: 0.5, fontSize: { xs: '0.85rem', sm: '0.94rem' } }}>
              • Modern workout gym machines, relaxing sunrise yoga classes, and quick muscle recovery sessions.
            </Typography>
          </Box>

          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 1,
              py: 0.8,
              px: 2,
              borderRadius: '30px',
              border: `1px solid ${colors.border}`,
              backgroundColor: colors.surfaceDeep,
              mx: { xs: 'auto', md: 0 },
            }}
          >
            <ShieldOutlinedIcon sx={{ fontSize: 16, color: colors.gold }} />
            <Typography variant="caption" sx={{ fontFamily: 'monospace', fontWeight: 700, color: colors.gold, fontSize: '0.72rem' }}>
              FREE GYM PASS WITH ROOM KEY
            </Typography>
          </Box>
        </Box>

        {/* =========================================================================
            2. 3-COLUMN ARCHITECTURAL PILLARS
           ========================================================================= */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
            gap: 2,
            mb: { xs: 3, md: 4 },
          }}
        >
          {ROTUNDA_ARENAS.map((arena, idx) => {
            const isPicked = selectedIdx === idx;

            return (
              <Box
                key={arena.id}
                onClick={() => setSelectedIdx(idx)}
                sx={{
                  position: 'relative',
                  borderRadius: { xs: '20px', md: '24px' },
                  overflow: 'hidden',
                  cursor: 'pointer',
                  minHeight: { xs: 300, sm: 340, md: 420 },
                  border: `2px solid ${isPicked ? colors.gold : colors.borderSubtle}`,
                  backgroundColor: colors.surfaceDeep,
                  transition: 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
                  boxShadow: isPicked ? `0 14px 45px ${colors.goldGlow}` : '0 8px 25px rgba(0,0,0,0.5)',
                  transform: isPicked ? 'translateY(-3px)' : 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  p: { xs: 2.2, sm: 2.8 },
                  '&:hover': {
                    borderColor: colors.gold,
                  },
                }}
              >
                {/* Background Image */}
                <Box
                  component="img"
                  src={arena.visual}
                  alt={arena.title}
                  sx={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    filter: isPicked ? 'brightness(0.72) contrast(1.15)' : 'brightness(0.45) grayscale(40%)',
                    transition: 'all 0.4s ease',
                  }}
                />
                <Box
                  sx={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(180deg, rgba(11,10,15,0.2) 0%, rgba(11,10,15,0.7) 50%, rgba(11,10,15,0.96) 100%)',
                  }}
                />

                {/* Top Pillar Badges */}
                <Box sx={{ position: 'relative', zIndex: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Box
                    sx={{
                      px: 1.4,
                      py: 0.45,
                      borderRadius: '20px',
                      backgroundColor: isPicked ? colors.gold : 'rgba(11, 10, 15, 0.85)',
                      backdropFilter: 'blur(8px)',
                      border: `1px solid ${isPicked ? colors.gold : colors.borderSubtle}`,
                    }}
                  >
                    <Typography
                      variant="caption"
                      sx={{
                        fontFamily: 'monospace',
                        color: isPicked ? '#0B0A0F' : colors.gold,
                        fontWeight: 800,
                        fontSize: { xs: '0.66rem', sm: '0.72rem' },
                        letterSpacing: '0.04em',
                      }}
                    >
                      /{arena.id} • {arena.badge}
                    </Typography>
                  </Box>

                  <Box
                    sx={{
                      width: 32,
                      height: 32,
                      borderRadius: '50%',
                      backgroundColor: 'rgba(11, 10, 15, 0.85)',
                      border: `1px solid ${isPicked ? colors.gold : colors.borderSubtle}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: isPicked ? colors.gold : colors.textMuted,
                    }}
                  >
                    {idx === 0 && <FitnessCenterIcon sx={{ fontSize: 16 }} />}
                    {idx === 1 && <SelfImprovementIcon sx={{ fontSize: 18 }} />}
                    {idx === 2 && <BoltIcon sx={{ fontSize: 18 }} />}
                  </Box>
                </Box>

                {/* Bottom Details */}
                <Box sx={{ position: 'relative', zIndex: 2 }}>
                  <Typography
                    variant="caption"
                    sx={{
                      fontFamily: 'monospace',
                      color: isPicked ? colors.goldLight : colors.textMuted,
                      fontSize: '0.66rem',
                      letterSpacing: '0.06em',
                      display: 'block',
                      mb: 0.4,
                    }}
                  >
                    {arena.code} • {arena.timing.split('•')[0]}
                  </Typography>

                  <Typography
                    variant="h5"
                    sx={{
                      fontFamily: '"Playfair Display", serif',
                      fontWeight: 600,
                      color: '#FFFFFF',
                      fontSize: { xs: '1.15rem', sm: '1.35rem' },
                      lineHeight: 1.25,
                      mb: 0.8,
                    }}
                  >
                    {arena.title}
                  </Typography>

                  <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.85)', fontSize: { xs: '0.78rem', sm: '0.82rem' }, lineHeight: 1.45, mb: 1.6 }}>
                    {arena.tagline}
                  </Typography>

                  {/* Micro Metric Tag */}
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      p: 1,
                      borderRadius: '10px',
                      backgroundColor: 'rgba(200, 176, 132, 0.1)',
                      border: `1px solid ${colors.borderSubtle}`,
                      backdropFilter: 'blur(8px)',
                    }}
                  >
                    <Typography variant="caption" sx={{ fontFamily: 'monospace', color: colors.textMuted, fontSize: '0.64rem' }}>
                      {arena.telemetry.metricTitle}
                    </Typography>
                    <Typography variant="subtitle2" sx={{ fontFamily: 'monospace', fontWeight: 700, color: colors.gold, fontSize: '0.82rem' }}>
                      {arena.telemetry.metricVal}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            );
          })}
        </Box>

        {/* =========================================================================
            3. FULLY RESPONSIVE SPECIFICATION & RESERVATION DOCK
           ========================================================================= */}
        <Box
          component="form"
          onSubmit={handleAuthorize}
          sx={{
            borderRadius: { xs: '20px', md: '26px' },
            backgroundColor: colors.surfaceDeep,
            border: `1.5px solid ${colors.border}`,
            p: { xs: 2.2, sm: 3, md: 4.5 },
            boxShadow: '0 25px 80px rgba(0,0,0,0.7)',
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', lg: '1.25fr 1fr' },
            gap: { xs: 3, md: 4, lg: 5 },
            alignItems: 'stretch',
          }}
        >
          {/* Left: Simple Details */}
          <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.8 }}>
                <Typography variant="caption" sx={{ fontFamily: 'monospace', color: colors.gold, fontWeight: 700, letterSpacing: '0.08em', fontSize: '0.7rem' }}>
                  SELECTED SERVICE: {currentArena.title.toUpperCase()}
                </Typography>
              </Box>

              <Typography
                variant="h4"
                sx={{
                  fontFamily: '"Playfair Display", serif',
                  fontWeight: 600,
                  color: '#FFFFFF',
                  fontSize: { xs: '1.35rem', sm: '1.65rem', md: '1.85rem' },
                  lineHeight: 1.25,
                  mb: 1,
                }}
              >
                Managed by {currentArena.coach}
              </Typography>

              <Typography variant="body2" sx={{ color: colors.textMuted, fontSize: { xs: '0.82rem', sm: '0.88rem' }, lineHeight: 1.6, mb: 2 }}>
                Enjoy this service inside the hotel with trained instructors and modern clean equipment.
              </Typography>

              {/* 4-Cell Telemetry Grid */}
              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' }, gap: 1.2, mb: 2.2 }}>
                <Box sx={{ p: 1.2, borderRadius: '12px', backgroundColor: 'rgba(200, 176, 132, 0.05)', border: `1px solid ${colors.borderSubtle}` }}>
                  <Typography variant="caption" sx={{ fontFamily: 'monospace', color: colors.textMuted, fontSize: '0.64rem', display: 'block', mb: 0.2 }}>
                    WORKOUT FOCUS
                  </Typography>
                  <Typography variant="subtitle2" sx={{ fontFamily: 'monospace', fontWeight: 700, color: colors.gold, fontSize: '0.84rem' }}>
                    {currentArena.telemetry.zone}
                  </Typography>
                </Box>

                <Box sx={{ p: 1.2, borderRadius: '12px', backgroundColor: 'rgba(200, 176, 132, 0.05)', border: `1px solid ${colors.borderSubtle}` }}>
                  <Typography variant="caption" sx={{ fontFamily: 'monospace', color: colors.textMuted, fontSize: '0.64rem', display: 'block', mb: 0.2 }}>
                    ROOM ENVIRONMENT
                  </Typography>
                  <Typography variant="subtitle2" sx={{ fontFamily: 'monospace', fontWeight: 700, color: colors.sage, fontSize: '0.84rem' }}>
                    {currentArena.telemetry.oxygen}
                  </Typography>
                </Box>

                <Box sx={{ p: 1.2, borderRadius: '12px', backgroundColor: 'rgba(200, 176, 132, 0.05)', border: `1px solid ${colors.borderSubtle}` }}>
                  <Typography variant="caption" sx={{ fontFamily: 'monospace', color: colors.textMuted, fontSize: '0.64rem', display: 'block', mb: 0.2 }}>
                    GROUP SIZE
                  </Typography>
                  <Typography variant="subtitle2" sx={{ fontFamily: 'monospace', fontWeight: 700, color: colors.goldLight, fontSize: '0.84rem' }}>
                    {currentArena.telemetry.capacity}
                  </Typography>
                </Box>

                <Box sx={{ p: 1.2, borderRadius: '12px', backgroundColor: 'rgba(200, 176, 132, 0.05)', border: `1px solid ${colors.borderSubtle}` }}>
                  <Typography variant="caption" sx={{ fontFamily: 'monospace', color: colors.textMuted, fontSize: '0.64rem', display: 'block', mb: 0.2 }}>
                    SESSION TIMING
                  </Typography>
                  <Typography variant="subtitle2" sx={{ fontFamily: 'monospace', fontWeight: 700, color: colors.gold, fontSize: '0.84rem' }}>
                    {currentArena.timing.split('•')[0]}
                  </Typography>
                </Box>
              </Box>
            </Box>

            {/* Perks Strip */}
            <Box sx={{ display: 'flex', gap: 0.8, flexWrap: 'wrap', mt: 1 }}>
              {currentArena.features.map((f, i) => (
                <Box key={i} sx={{ px: 1.2, py: 0.4, borderRadius: '16px', border: `1px solid ${colors.borderSubtle}`, backgroundColor: 'rgba(200, 176, 132, 0.08)' }}>
                  <Typography variant="caption" sx={{ fontFamily: 'monospace', color: colors.goldLight, fontSize: '0.68rem', fontWeight: 600 }}>
                    ✦ {f}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>

          {/* Right: Clean Reservation Form */}
          <Box
            sx={{
              p: { xs: 2, sm: 2.6, md: 3 },
              borderRadius: '20px',
              backgroundColor: colors.surfaceElevated,
              border: `1.5px solid ${colors.border}`,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 2,
            }}
          >
            <Box>
              <Typography variant="caption" sx={{ fontFamily: 'monospace', color: colors.gold, fontWeight: 700, letterSpacing: '0.1em', display: 'block', mb: 1.2 }}>
                BOOK SESSION FOR YOUR ROOM:
              </Typography>

              {/* Row 1: Room No & Time */}
              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 1.2, mb: 1.4 }}>
                <Box>
                  <Typography sx={{ fontFamily: 'monospace', color: colors.gold, fontSize: '0.68rem', fontWeight: 700, mb: 0.4 }}>
                    ROOM / SUITE NO. *
                  </Typography>
                  <TextField
                    required
                    fullWidth
                    value={suiteNo}
                    onChange={(e) => setSuiteNo(e.target.value)}
                    autoComplete="off"
                    spellCheck={false}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        backgroundColor: `${colors.inputBg} !important`,
                        borderRadius: '10px',
                        '& fieldset': { borderColor: colors.borderSubtle },
                        '&:hover fieldset': { borderColor: colors.gold },
                        '&.Mui-focused fieldset': { borderColor: colors.gold },
                      },
                      '& .MuiInputBase-input': customInputStyle,
                    }}
                  />
                </Box>

                <Box>
                  <Typography sx={{ fontFamily: 'monospace', color: colors.gold, fontSize: '0.68rem', fontWeight: 700, mb: 0.4 }}>
                    PREFERRED TIME
                  </Typography>
                  <TextField
                    type="time"
                    fullWidth
                    value={preferredHour}
                    onChange={(e) => setPreferredHour(e.target.value)}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        backgroundColor: `${colors.inputBg} !important`,
                        borderRadius: '10px',
                        '& fieldset': { borderColor: colors.borderSubtle },
                        '&:hover fieldset': { borderColor: colors.gold },
                        '&.Mui-focused fieldset': { borderColor: colors.gold },
                      },
                      '& .MuiInputBase-input': {
                        color: `${colors.textPrimary} !important`,
                        colorScheme: 'dark',
                        fontSize: { xs: '0.82rem', sm: '0.86rem' },
                        px: 1.4,
                        py: 1.05,
                      },
                    }}
                  />
                </Box>
              </Box>

              {/* Row 2: Full Name */}
              <Box sx={{ mb: 1.4 }}>
                <Typography sx={{ fontFamily: 'monospace', color: colors.gold, fontSize: '0.68rem', fontWeight: 700, mb: 0.4 }}>
                  YOUR FULL NAME *
                </Typography>
                <TextField
                  required
                  fullWidth
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  autoComplete="off"
                  spellCheck={false}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      backgroundColor: `${colors.inputBg} !important`,
                      borderRadius: '10px',
                      '& fieldset': { borderColor: colors.borderSubtle },
                      '&:hover fieldset': { borderColor: colors.gold },
                      '&.Mui-focused fieldset': { borderColor: colors.gold },
                    },
                    '& .MuiInputBase-input': customInputStyle,
                  }}
                />
              </Box>

              {/* Row 3: Phone Number */}
              <Box sx={{ mb: 1.8 }}>
                <Typography sx={{ fontFamily: 'monospace', color: colors.gold, fontSize: '0.68rem', fontWeight: 700, mb: 0.4 }}>
                  PHONE NUMBER *
                </Typography>
                <TextField
                  required
                  fullWidth
                  value={guestPhone}
                  onChange={(e) => setGuestPhone(e.target.value)}
                  autoComplete="off"
                  spellCheck={false}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      backgroundColor: `${colors.inputBg} !important`,
                      borderRadius: '10px',
                      '& fieldset': { borderColor: colors.borderSubtle },
                      '&:hover fieldset': { borderColor: colors.gold },
                      '&.Mui-focused fieldset': { borderColor: colors.gold },
                    },
                    '& .MuiInputBase-input': customInputStyle,
                  }}
                />
              </Box>
            </Box>

            {/* Bottom: Price (ALWAYS "FREE FOR GUESTS") & Button */}
            <Box
              sx={{
                borderTop: `1px solid ${colors.borderSubtle}`,
                pt: 1.8,
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'row' },
                justifyContent: 'space-between',
                alignItems: { xs: 'flex-start', sm: 'center' },
                gap: 1.5,
              }}
            >
              <Box>
                <Typography variant="caption" sx={{ fontFamily: 'monospace', color: colors.sage, fontWeight: 700, fontSize: '0.66rem' }}>
                  SESSION COST
                </Typography>
                <Typography
                  variant="h5"
                  sx={{
                    fontFamily: 'monospace',
                    fontWeight: 700,
                    color: colors.gold,
                    fontSize: { xs: '1.25rem', sm: '1.45rem' },
                    lineHeight: 1.1,
                  }}
                >
                  FREE FOR GUESTS
                </Typography>
              </Box>

              <Button
                type="submit"
                variant="contained"
                endIcon={<ArrowForwardIcon sx={{ fontSize: 18 }} />}
                sx={{
                  backgroundColor: colors.gold,
                  color: '#0B0A0F',
                  fontWeight: 700,
                  fontFamily: 'monospace',
                  fontSize: { xs: '0.78rem', sm: '0.84rem' },
                  py: { xs: 1.1, sm: 1.25 },
                  px: { xs: 2.5, sm: 3 },
                  width: { xs: '100%', sm: 'auto' },
                  borderRadius: '12px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  whiteSpace: 'nowrap',
                  boxShadow: `0 8px 30px ${colors.goldGlow}`,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    backgroundColor: colors.goldLight,
                    boxShadow: '0 14px 45px rgba(200, 176, 132, 0.55)',
                    transform: 'translateY(-2px)',
                  },
                }}
              >
                Book {currentArena.badge}
              </Button>
            </Box>
          </Box>
        </Box>

      </Container>

      {/* Confirmation Modal */}
      <Dialog
        open={Boolean(confirmedPass)}
        onClose={() => setConfirmedPass(null)}
        BackdropProps={{ sx: { backgroundColor: 'rgba(0, 0, 0, 0.94)', backdropFilter: 'blur(12px)' } }}
        PaperProps={{
          sx: {
            backgroundColor: colors.surfaceDeep,
            color: colors.textPrimary,
            border: `1.5px solid ${colors.border}`,
            borderRadius: '24px',
            maxWidth: 460,
            width: '90%',
            p: { xs: 2.5, sm: 4 },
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
              border: `1px solid ${colors.gold}`,
            }}
          >
            <CheckCircleOutlineIcon sx={{ fontSize: 32 }} />
          </Box>
        </Box>

        <Typography variant="h5" sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 600, mb: 1, fontSize: { xs: '1.25rem', sm: '1.5rem' } }}>
          Booking Confirmed
        </Typography>

        <Typography variant="body2" sx={{ color: colors.textMuted, fontSize: '0.85rem', mb: 3 }}>
          Your fitness session has been reserved. Please show your room key at the gym reception desk.
        </Typography>

        {confirmedPass && (
          <Box sx={{ p: 2, borderRadius: '14px', backgroundColor: colors.surfaceElevated, border: `1px solid ${colors.border}`, mb: 3, textAlign: 'left' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="caption" sx={{ color: colors.textMuted }}>BOOKING PASS ID</Typography>
              <Typography variant="caption" sx={{ fontFamily: 'monospace', fontWeight: 700, color: colors.gold }}>
                {confirmedPass.passId}
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ fontSize: '0.86rem', mb: 0.4 }}>
              <strong>Activity:</strong> {confirmedPass.title}
            </Typography>
            <Typography variant="body2" sx={{ fontSize: '0.86rem', mb: 0.4 }}>
              <strong>Guest:</strong> Room {confirmedPass.suiteNo} ({confirmedPass.guestName})
            </Typography>
            <Typography variant="body2" sx={{ fontSize: '0.86rem', mb: 0.4 }}>
              <strong>Phone:</strong> {confirmedPass.guestPhone}
            </Typography>
            <Typography variant="body2" sx={{ fontSize: '0.86rem', mb: 1 }}>
              <strong>Booked Time:</strong> {confirmedPass.timing} hrs ({confirmedPass.coach})
            </Typography>

            <Divider sx={{ borderColor: colors.borderSubtle, my: 1.2 }} />
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="caption" sx={{ fontWeight: 700 }}>Total Charge</Typography>
              <Typography variant="subtitle1" sx={{ fontFamily: 'monospace', fontWeight: 700, color: colors.gold }}>
                {confirmedPass.rate}
              </Typography>
            </Box>
          </Box>
        )}

        <Button
          fullWidth
          variant="contained"
          onClick={() => setConfirmedPass(null)}
          sx={{
            backgroundColor: colors.gold,
            color: '#0B0A0F',
            fontWeight: 700,
            py: 1.3,
            borderRadius: '10px',
            textTransform: 'uppercase',
            fontFamily: 'monospace',
            '&:hover': { backgroundColor: colors.sage },
          }}
        >
          Confirm & Close
        </Button>
      </Dialog>
    </Box>
  );
} 