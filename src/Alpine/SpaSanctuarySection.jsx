import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  TextField,
  Grid,
} from '@mui/material';

import LocalDrinkIcon from '@mui/icons-material/LocalDrink';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import BathtubIcon from '@mui/icons-material/Bathtub';

const SANCTUARY_PROTOCOLS = [
  {
    id: '01',
    code: 'VOLC-38 • 38.5°C',
    title: 'Basalt Spring Hydro-Immersion',
    description: 'Submerged natural mineral spring pool hand-hewn into mountain basalt. Infused with magnesium crystals and tableside heated basalt stone pressure therapy.',
    duration: '75 MINS',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
    elixir: 'Steamed Cardamom, Wild Sage & Raw Heather Honey Infusion',
    price: 4200,
  },
  {
    id: '02',
    code: 'CEDAR-85 • 85°C / 4°C',
    title: 'Nordic Cedar Steam & Ice Plunge',
    description: 'Dry radiant cedar wood heat paired with an immediate plunge into glacial meltwater tubs. Stimulates deep vascular constriction and endorphin release.',
    duration: '60 MINS',
    image: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1200&q=80',
    elixir: 'Boreal Juniper Berry & Distilled Mountain Pine Hydrosol',
    price: 4900,
  },
  {
    id: '03',
    code: 'AURUM-24K • 28°C AMBIENT',
    title: 'Colloidal 24K Gold Thermal Facial',
    description: 'Micro-active gold ions suspended in thermal spring mist, combined with organic alpine flower extracts to restore cellular elasticity and radiance.',
    duration: '50 MINS',
    image: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=1200&q=80',
    elixir: 'Saffron Infused White Tea & Organic Edelweiss Extract',
    price: 5600,
  },
  {
    id: '04',
    code: 'TIBET-32 • 32°C HEATED',
    title: 'Brass Singing Bowl & Herbal Poultice',
    description: 'Himalayan singing bowls placed along major meridian points while warm herbal compresses release tension across deep muscle groups.',
    duration: '90 MINS',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1200&q=80',
    elixir: 'Warm Golden Milk with Ashwagandha & Wild Lavender',
    price: 6100,
  },
];

export default function AlpineThermalSanctuary({ isDarkMode = true }) {
  const [selectedProtocol, setSelectedProtocol] = useState(SANCTUARY_PROTOCOLS[0]);
  const [suiteType, setSuiteType] = useState('Single Guest');
  const [multiplier, setMultiplier] = useState(1);
  const [roomNo, setRoomNo] = useState('');
  const [ritualTime, setRitualTime] = useState('16:30');
  const [guestName, setGuestName] = useState('');

  const colors = {
    canvas: isDarkMode ? '#0B0A0F' : '#1C1A24',
    surfaceDeep: isDarkMode ? '#13111A' : '#221F2D',
    surfaceElevated: isDarkMode ? '#1C1826' : '#2C273A',
    border: 'rgba(200, 176, 132, 0.4)',
    borderSubtle: 'rgba(200, 176, 132, 0.15)',
    gold: '#C8B084',
    goldLight: '#E8D4B0',
    goldGlow: 'rgba(200, 176, 132, 0.45)',
    sage: '#A1B79E',
    textPrimary: '#FFFFFF',
    textMuted: '#C2BCC7',
  };

  const handleSuiteChange = (type, priceVal, mult) => {
    setSuiteType(type);
    setMultiplier(mult);
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    if (!roomNo || !guestName) {
      alert('Krupa kari Room No ane Guest Name bhro.');
      return;
    }
    alert(`Reservation Confirmed for ${guestName} (${suiteType}) at ${ritualTime}!`);
    setRoomNo('');
    setGuestName('');
  };

  return (
    <Box
      component="section"
      sx={{
        backgroundColor: colors.canvas,
        color: colors.textPrimary,
        pt: { xs: 2, md: 4 },
        pb: { xs: 6, md: 10 },
        px: { xs: 1.5, sm: 3, md: 5 },
        width: '100%',
        maxWidth: '100vw',
        boxSizing: 'border-box',
        overflowX: 'hidden',
      }}
    >
      <Container maxWidth="xl" sx={{ px: { xs: 1, sm: 2, md: 3 }, width: '100%', maxWidth: '100% !important', boxSizing: 'border-box' }}>
        
        {/* TOP HEADER */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            justifyContent: 'space-between',
            alignItems: 'center',
            textAlign: { xs: 'center', md: 'left' },
            pt: 2,
            pb: 2.5,
            mb: { xs: 3, md: 4 },
            borderBottom: `1.5px solid ${colors.border}`,
            gap: 2,
            width: '100%',
            boxSizing: 'border-box',
          }}
        >
          <Box sx={{ width: '100%', boxSizing: 'border-box' }}>
            <Typography
              variant="h2"
              sx={{
                fontFamily: '"Playfair Display", serif',
                fontWeight: 700,
                fontSize: { xs: '1.6rem', sm: '2.2rem', md: '3.4rem' },
                lineHeight: 1.15,
                color: colors.textPrimary,
                wordBreak: 'break-word',
              }}
            >
              The Alpine Thermal Sanctuary
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: colors.sage,
                mt: 1,
                fontSize: { xs: '0.8rem', sm: '0.95rem', md: '1rem' },
                fontWeight: 500,
                wordBreak: 'break-word',
              }}
            >
              • Natural mineral thermal baths, volcanic basalt chambers, and organic contrast cold plunge ceremonies.
            </Typography>
          </Box>

          <Box
            sx={{
              backgroundColor: colors.surfaceElevated,
              border: `1px solid ${colors.border}`,
              borderRadius: '16px',
              px: { xs: 2, sm: 2.5 },
              py: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 1,
              width: { xs: '100%', sm: 'auto' },
              boxSizing: 'border-box',
            }}
          >
            <BathtubIcon sx={{ color: colors.gold, fontSize: 18, flexShrink: 0 }} />
            <Typography variant="caption" sx={{ fontFamily: 'monospace', color: colors.gold, fontWeight: 700, fontSize: { xs: '0.68rem', sm: '0.78rem' }, wordBreak: 'break-word' }}>
              PRIVATE CABANAS OPEN TILL 23:00
            </Typography>
          </Box>
        </Box>

        {/* MAIN 3-COLUMN FULL RESPONSIVE GRID */}
        <Grid container spacing={3} sx={{ width: '100%', m: 0, boxSizing: 'border-box', justifyContent: 'center' }}>
          
          {/* COLUMN 1: SANCTUARY PROTOCOLS (Left List) */}
          <Grid item xs={12} lg={3.5} sx={{ px: 0, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Box sx={{ mb: 1.5, width: '100%', textAlign: { xs: 'center', lg: 'left' } }}>
              <Typography variant="caption" sx={{ fontFamily: 'monospace', color: colors.gold, letterSpacing: '0.2em', fontWeight: 800 }}>
                SANCTUARY PROTOCOLS:
              </Typography>
            </Box>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, width: '100%', alignItems: 'center', boxSizing: 'border-box' }}>
              {SANCTUARY_PROTOCOLS.map((protocol) => {
                const isSelected = selectedProtocol.id === protocol.id;
                return (
                  <Box
                    key={protocol.id}
                    onClick={() => setSelectedProtocol(protocol)}
                    sx={{
                      backgroundColor: isSelected ? colors.surfaceElevated : colors.surfaceDeep,
                      border: `1.5px solid ${isSelected ? colors.gold : colors.borderSubtle}`,
                      borderRadius: '16px',
                      p: { xs: 2, sm: 2.5 },
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      width: '100%',
                      maxWidth: { xs: '100%', lg: 'none' },
                      boxSizing: 'border-box',
                      textAlign: { xs: 'center', sm: 'left' },
                      '&:hover': { borderColor: colors.gold },
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: { xs: 'center', sm: 'flex-start' }, gap: 1.5, mb: 1, flexWrap: 'wrap' }}>
                      <Box
                        sx={{
                          width: 30,
                          height: 30,
                          borderRadius: '8px',
                          backgroundColor: isSelected ? colors.gold : colors.surfaceElevated,
                          color: isSelected ? '#0B0A0F' : colors.textPrimary,
                          fontWeight: 700,
                          fontSize: '0.8rem',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        {protocol.id}
                      </Box>
                      <Typography variant="caption" sx={{ fontFamily: 'monospace', color: colors.sage, fontSize: { xs: '0.68rem', sm: '0.78rem' }, wordBreak: 'break-word' }}>
                        {protocol.code}
                      </Typography>
                    </Box>

                    <Typography variant="subtitle1" sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, color: colors.textPrimary, fontSize: { xs: '0.95rem', sm: '1.05rem' }, wordBreak: 'break-word' }}>
                      {protocol.title}
                    </Typography>
                  </Box>
                );
              })}

              {/* STATS FOOTER CARD INSIDE PROTOCOLS */}
              <Box
                sx={{
                  backgroundColor: colors.surfaceDeep,
                  border: `1.5px solid ${colors.borderSubtle}`,
                  borderRadius: '16px',
                  p: { xs: 2, sm: 2.5 },
                  mt: 1,
                  width: '100%',
                  boxSizing: 'border-box',
                  textAlign: { xs: 'center', sm: 'left' },
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: { xs: 'center', sm: 'flex-start' }, gap: 1, mb: 1, flexWrap: 'wrap' }}>
                  <LocalDrinkIcon sx={{ color: colors.gold, fontSize: 18, flexShrink: 0 }} />
                  <Typography variant="caption" sx={{ fontFamily: 'monospace', color: colors.gold, fontWeight: 700, fontSize: { xs: '0.72rem', sm: '0.8rem' }, wordBreak: 'break-word' }}>
                    ACTIVE FLOW: Glacial Mineral Spring
                  </Typography>
                </Box>
                <Typography variant="body2" sx={{ color: colors.textMuted, fontSize: { xs: '0.78rem', sm: '0.82rem' }, wordBreak: 'break-word' }}>
                  140L/min • 99.8% Alpine Geothermal Purity
                </Typography>
              </Box>
            </Box>
          </Grid>

          {/* COLUMN 2: CENTER FEATURE IMAGE & DETAILS */}
          <Grid item xs={12} lg={5} sx={{ px: 0, boxSizing: 'border-box', display: 'flex', justifyContent: 'center' }}>
            <Box
              sx={{
                borderRadius: { xs: '16px', sm: '28px' },
                backgroundColor: colors.surfaceDeep,
                border: `2px solid ${colors.border}`,
                p: { xs: 2.5, sm: 3.5 },
                boxShadow: '0 20px 50px rgba(0,0,0,0.8)',
                display: 'flex',
                flexDirection: 'column',
                gap: 2.5,
                height: '100%',
                width: '100%',
                boxSizing: 'border-box',
                textAlign: { xs: 'center', sm: 'left' },
              }}
            >
              {/* IMAGE WRAPPER */}
              <Box
                sx={{
                  position: 'relative',
                  width: '100%',
                  height: { xs: 220, sm: 280, md: 340 },
                  borderRadius: '14px',
                  overflow: 'hidden',
                  border: `1px solid ${colors.borderSubtle}`,
                }}
              >
                <Box
                  component="img"
                  src={selectedProtocol.image}
                  alt={selectedProtocol.title}
                  sx={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                  }}
                />
                
                {/* TOP TAGS */}
                <Box sx={{ position: 'absolute', top: 12, left: 12, right: 12, display: 'flex', justifyContent: 'space-between', gap: 1, pointerEvents: 'none' }}>
                  <Box sx={{ backgroundColor: 'rgba(11,10,15,0.85)', backdropFilter: 'blur(10px)', px: 1.2, py: 0.5, borderRadius: '8px', border: `1px solid ${colors.border}` }}>
                    <Typography variant="caption" sx={{ fontFamily: 'monospace', color: colors.gold, fontWeight: 700, fontSize: { xs: '0.6rem', sm: '0.72rem' } }}>
                      GEOTHERMAL HYDROTHERAPY
                    </Typography>
                  </Box>

                  <Box sx={{ backgroundColor: 'rgba(11,10,15,0.85)', backdropFilter: 'blur(10px)', px: 1.2, py: 0.5, borderRadius: '8px', border: `1px solid ${colors.border}` }}>
                    <Typography variant="caption" sx={{ fontFamily: 'monospace', color: colors.textPrimary, fontWeight: 700, fontSize: { xs: '0.6rem', sm: '0.72rem' } }}>
                      {selectedProtocol.duration}
                    </Typography>
                  </Box>
                </Box>
              </Box>

              {/* TITLE & DESCRIPTION */}
              <Box sx={{ width: '100%', boxSizing: 'border-box' }}>
                <Typography variant="caption" sx={{ fontFamily: 'monospace', color: colors.gold, fontWeight: 700, display: 'block', mb: 0.5, fontSize: { xs: '0.72rem', sm: '0.78rem' } }}>
                  Volcanic Quartz & Alpine Pine Extract
                </Typography>
                <Typography variant="h3" sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, fontSize: { xs: '1.4rem', sm: '1.7rem', md: '2rem' }, mb: 1.2, color: colors.textPrimary, wordBreak: 'break-word' }}>
                  {selectedProtocol.title}
                </Typography>
                <Typography variant="body2" sx={{ color: colors.textMuted, lineHeight: 1.65, fontSize: { xs: '0.85rem', sm: '0.94rem' }, wordBreak: 'break-word' }}>
                  {selectedProtocol.description}
                </Typography>
              </Box>

              {/* ELIXIR BANNER */}
              <Box
                sx={{
                  backgroundColor: colors.surfaceElevated,
                  border: `1.5px solid ${colors.borderSubtle}`,
                  borderRadius: '14px',
                  p: { xs: 1.6, sm: 2 },
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: { xs: 'center', sm: 'flex-start' },
                  textAlign: { xs: 'center', sm: 'left' },
                  gap: 1.5,
                  width: '100%',
                  boxSizing: 'border-box',
                }}
              >
                <LocalDrinkIcon sx={{ color: colors.gold, fontSize: 22, flexShrink: 0 }} />
                <Box sx={{ width: '100%', boxSizing: 'border-box' }}>
                  <Typography variant="caption" sx={{ fontFamily: 'monospace', color: colors.gold, fontWeight: 700, display: 'block', fontSize: { xs: '0.68rem', sm: '0.75rem' } }}>
                    INCLUDED POST-RITUAL ELIXIR:
                  </Typography>
                  <Typography variant="body2" sx={{ color: colors.textPrimary, fontSize: { xs: '0.78rem', sm: '0.86rem' }, wordBreak: 'break-word' }}>
                    {selectedProtocol.elixir}
                  </Typography>
                </Box>
              </Box>

            </Box>
          </Grid>

          {/* COLUMN 3: RIGHT APPOINTMENT BOOKING FORM */}
          <Grid item xs={12} lg={3.5} sx={{ px: 0, boxSizing: 'border-box', display: 'flex', justifyContent: 'center' }}>
            <Box
              sx={{
                borderRadius: { xs: '16px', sm: '28px' },
                backgroundColor: colors.surfaceDeep,
                border: `2px solid ${colors.border}`,
                p: { xs: 2.5, sm: 3.5 },
                boxShadow: '0 20px 50px rgba(0,0,0,0.8)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                height: '100%',
                width: '100%',
                boxSizing: 'border-box',
                textAlign: { xs: 'center', sm: 'left' },
              }}
            >
              <Box sx={{ width: '100%', boxSizing: 'border-box' }}>
                {/* APPOINTMENT HEADER */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2, flexWrap: 'wrap', gap: 1 }}>
                  <Typography variant="caption" sx={{ fontFamily: 'monospace', color: colors.gold, fontWeight: 800, letterSpacing: '0.12em', fontSize: { xs: '0.7rem', sm: '0.78rem' } }}>
                    SANCTUARY APPOINTMENT
                  </Typography>
                  <Typography variant="caption" sx={{ fontFamily: 'monospace', color: colors.sage, fontWeight: 700, fontSize: { xs: '0.7rem', sm: '0.78rem' } }}>
                    BILLED TO SUITE
                  </Typography>
                </Box>

                {/* PRICE DISPLAY */}
                <Typography variant="h3" sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, color: colors.textPrimary, fontSize: { xs: '1.8rem', sm: '2.4rem' }, mb: 0.5, wordBreak: 'break-word' }}>
                  ₹{(selectedProtocol.price * multiplier).toLocaleString('en-IN')}
                </Typography>
                <Typography variant="caption" sx={{ color: colors.textMuted, display: 'block', mb: 2.5, fontSize: { xs: '0.72rem', sm: '0.78rem' }, wordBreak: 'break-word' }}>
                  *Includes private thermal suite, heated stone slippers & cashmere robes.
                </Typography>

                {/* SELECT IMMERSION TYPE (Single / Couples) */}
                <Typography variant="caption" sx={{ fontFamily: 'monospace', color: colors.gold, fontWeight: 700, display: 'block', mb: 1.2, fontSize: { xs: '0.72rem', sm: '0.78rem' } }}>
                  1. SELECT IMMERSION:
                </Typography>

                <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1.2, mb: 2.5, width: '100%', boxSizing: 'border-box' }}>
                  <Box
                    onClick={() => handleSuiteChange('Single Guest', selectedProtocol.price, 1)}
                    sx={{
                      backgroundColor: suiteType === 'Single Guest' ? colors.surfaceElevated : colors.canvas,
                      border: `1.5px solid ${suiteType === 'Single Guest' ? colors.gold : colors.borderSubtle}`,
                      borderRadius: '12px',
                      p: { xs: 1.2, sm: 1.5 },
                      textAlign: 'center',
                      cursor: 'pointer',
                      transition: 'all 0.25s ease',
                      boxSizing: 'border-box',
                    }}
                  >
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, color: colors.textPrimary, fontSize: { xs: '0.78rem', sm: '0.85rem' } }}>
                      Single Guest
                    </Typography>
                    <Typography variant="caption" sx={{ fontFamily: 'monospace', color: colors.gold, fontWeight: 700, fontSize: { xs: '0.7rem', sm: '0.78rem' } }}>
                      ₹{selectedProtocol.price.toLocaleString('en-IN')}
                    </Typography>
                  </Box>

                  <Box
                    onClick={() => handleSuiteChange('Couples Suite', selectedProtocol.price * 1.85, 2)}
                    sx={{
                      backgroundColor: suiteType === 'Couples Suite' ? colors.surfaceElevated : colors.canvas,
                      border: `1.5px solid ${suiteType === 'Couples Suite' ? colors.gold : colors.borderSubtle}`,
                      borderRadius: '12px',
                      p: { xs: 1.2, sm: 1.5 },
                      textAlign: 'center',
                      cursor: 'pointer',
                      transition: 'all 0.25s ease',
                      boxSizing: 'border-box',
                    }}
                  >
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, color: colors.textPrimary, fontSize: { xs: '0.78rem', sm: '0.85rem' } }}>
                      Couples Suite
                    </Typography>
                    <Typography variant="caption" sx={{ fontFamily: 'monospace', color: colors.gold, fontWeight: 700, fontSize: { xs: '0.7rem', sm: '0.78rem' } }}>
                      ₹{(selectedProtocol.price * 1.85).toLocaleString('en-IN')}
                    </Typography>
                  </Box>
                </Box>

                {/* BOOKING FORM FIELDS */}
                <Box component="form" onSubmit={handleBookingSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2, width: '100%', boxSizing: 'border-box' }}>
                  <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 1.5, width: '100%', boxSizing: 'border-box' }}>
                    <TextField
                      label="Suite / Room No. *"
                      required
                      size="small"
                      fullWidth
                      value={roomNo}
                      onChange={(e) => setRoomNo(e.target.value)}
                      InputLabelProps={{ style: { color: colors.textMuted, fontSize: '0.8rem' } }}
                      sx={{
                        input: { color: colors.textPrimary, fontSize: '0.85rem', WebkitBoxShadow: '0 0 0 1000px #13111A inset', WebkitTextFillColor: '#FFFFFF' },
                        '& .MuiOutlinedInput-root': { backgroundColor: colors.canvas, borderRadius: '10px', '& fieldset': { borderColor: colors.border }, '&:hover fieldset': { borderColor: colors.gold }, '&.Mui-focused fieldset': { borderColor: colors.gold } },
                      }}
                    />

                    <TextField
                      label="Ritual Time *"
                      type="time"
                      required
                      size="small"
                      fullWidth
                      value={ritualTime}
                      onChange={(e) => setRitualTime(e.target.value)}
                      InputLabelProps={{ shrink: true, style: { color: colors.textMuted, fontSize: '0.8rem' } }}
                      sx={{
                        input: { color: colors.textPrimary, fontSize: '0.85rem', WebkitBoxShadow: '0 0 0 1000px #13111A inset', WebkitTextFillColor: '#FFFFFF' },
                        '& .MuiOutlinedInput-root': { backgroundColor: colors.canvas, borderRadius: '10px', '& fieldset': { borderColor: colors.border }, '&:hover fieldset': { borderColor: colors.gold }, '&.Mui-focused fieldset': { borderColor: colors.gold } },
                      }}
                    />
                  </Box>

                  <TextField
                    label="Lead Guest Name *"
                    required
                    size="small"
                    fullWidth
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    InputLabelProps={{ style: { color: colors.textMuted, fontSize: '0.8rem' } }}
                    sx={{
                      input: { color: colors.textPrimary, fontSize: '0.85rem', WebkitBoxShadow: '0 0 0 1000px #13111A inset', WebkitTextFillColor: '#FFFFFF' },
                      '& .MuiOutlinedInput-root': { backgroundColor: colors.canvas, borderRadius: '10px', '& fieldset': { borderColor: colors.border }, '&:hover fieldset': { borderColor: colors.gold }, '&.Mui-focused fieldset': { borderColor: colors.gold } },
                    }}
                  />

                  <Button
                    type="submit"
                    variant="contained"
                    fullWidth
                    endIcon={<ArrowForwardIcon />}
                    sx={{
                      backgroundColor: colors.gold,
                      color: '#0B0A0F',
                      fontWeight: 800,
                      fontFamily: 'monospace',
                      fontSize: { xs: '0.72rem', sm: '0.78rem' },
                      py: 1.3,
                      borderRadius: '12px',
                      textTransform: 'uppercase',
                      mt: 1,
                      boxShadow: `0 6px 20px ${colors.goldGlow}`,
                      '&:hover': { backgroundColor: colors.goldLight },
                    }}
                  >
                    Reserve Sanctuary Session
                  </Button>
                </Box>
              </Box>

            </Box>
          </Grid>

        </Grid>

      </Container>
    </Box>
  );
}