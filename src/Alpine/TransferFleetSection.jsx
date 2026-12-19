import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  TextField,
  Grid,
} from '@mui/material';

import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';

const FLEET_MODELS = [
  {
    id: '01',
    code: 'PRIVATE JET',
    title: 'Global 7500 Ultra-Long Range Jet',
    description: 'Experience non-stop transcontinental travel with custom master suites, private boardrooms, and dedicated flight concierge service.',
    topSpeed: 'M 0.925',
    maxAltitude: '51,000 FT',
    travelTime: '15 MINS (Heli-Transfer)',
    serviceType: 'PRIVATE VIP',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1200&q=80',
    price: 185000,
  },
  {
    id: '02',
    code: 'HELICOPTER',
    title: 'AgustaWestland AW139 Alpine Chopper',
    description: 'Direct tarmac-to-peak private helipad transfers. Dual-engine reliability equipped with luxury leather club seating and panoramic glass.',
    topSpeed: '310 KM/H',
    maxAltitude: '20,000 FT',
    travelTime: '8 MINS (Direct Peak)',
    serviceType: 'EXPRESS AIR',
    image: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=1200&q=80',
    price: 95000,
  },
  {
    id: '03',
    code: 'LUXURY CAR',
    title: 'Rolls-Royce Phantom Snow Limousine',
    description: 'Custom all-wheel-drive snow-anchored chassis paired with starlight headliners, champagne coolers, and personal chauffeur security.',
    topSpeed: '250 KM/H',
    maxAltitude: 'GROUND LEVEL',
    travelTime: '20 MINS (Estate)',
    serviceType: 'CHAUFFEUR',
    image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=80',
    price: 45000,
  },
];

export default function TransferFleetSection({ isDarkMode = true }) {
  const [selectedFleet, setSelectedFleet] = useState(FLEET_MODELS[0]);
  const [passengerName, setPassengerName] = useState('');
  const [contactPhone, setContactPhone] = useState('');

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

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    if (!passengerName || !contactPhone) {
      alert('Krupa kari Passenger Name ane Contact Phone bhro.');
      return;
    }
    alert(`Fleet Dispatched for ${passengerName} (${selectedFleet.code})!`);
    setPassengerName('');
    setContactPhone('');
  };

  return (
    <Box
      component="section"
      sx={{
        backgroundColor: colors.canvas,
        color: colors.textPrimary,
        pt: { xs: 1, md: 2 },
        pb: { xs: 12, md: 18 }, // Ahiya niche vadhare space (padding-bottom) aapi didhi che jethi fitness section sathe proper gap malishe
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
            alignItems: { xs: 'flex-start', md: 'flex-end' },
            pt: 3,
            pb: 3,
            mb: { xs: 4, md: 6 },
            borderBottom: `1.5px solid ${colors.border}`,
            gap: 2,
            width: '100%',
            boxSizing: 'border-box',
          }}
        >
          <Box sx={{ width: '100%', boxSizing: 'border-box' }}>
            <Typography
              variant="caption"
              sx={{ fontFamily: 'monospace', color: colors.gold, letterSpacing: '0.2em', fontWeight: 800, display: 'block', mb: 1 }}
            >
              • THE ALPINE AVIATION CLUB • HELIPAD & ROLLS-ROYCE FLEET
            </Typography>
            <Typography
              variant="h2"
              sx={{
                fontFamily: '"Playfair Display", serif',
                fontWeight: 700,
                fontSize: { xs: '1.8rem', sm: '2.5rem', md: '3.4rem' },
                lineHeight: 1.15,
                color: colors.textPrimary,
                wordBreak: 'break-word',
              }}
            >
              Private Aviation & Chauffeur Fleet
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: colors.sage,
                mt: 1,
                fontSize: { xs: '0.85rem', sm: '1rem' },
                fontWeight: 500,
                wordBreak: 'break-word',
              }}
            >
              • Dedicated Rolls-Royce snow limousines, direct glacier helipad shuttles, and VIP private jet airport tarmac handling.
            </Typography>
          </Box>

          <Box
            sx={{
              backgroundColor: colors.surfaceElevated,
              border: `1px solid ${colors.border}`,
              borderRadius: '20px',
              px: 2.5,
              py: 1.2,
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              whiteSpace: 'nowrap',
            }}
          >
            <FlightTakeoffIcon sx={{ color: colors.gold, fontSize: 18 }} />
            <Typography variant="caption" sx={{ fontFamily: 'monospace', color: colors.gold, fontWeight: 700, fontSize: { xs: '0.7rem', sm: '0.78rem' } }}>
              TARMAC RADAR STANDBY // 24/7 ACTIVE
            </Typography>
          </Box>
        </Box>

        {/* MAIN 2-COLUMN RESPONSIVE GRID */}
        <Grid container spacing={3} sx={{ width: '100%', m: 0, boxSizing: 'border-box' }}>
          
          {/* LEFT COLUMN: FLEET IMAGE SHOWCASE */}
          <Grid item xs={12} lg={7} sx={{ px: { xs: 0, sm: 1 }, boxSizing: 'border-box' }}>
            <Box
              sx={{
                borderRadius: { xs: '20px', sm: '28px' },
                backgroundColor: colors.surfaceDeep,
                border: `2px solid ${colors.border}`,
                p: { xs: 2.5, sm: 3.5 },
                boxShadow: '0 25px 60px rgba(0,0,0,0.8)',
                display: 'flex',
                flexDirection: 'column',
                gap: 2.5,
                height: '100%',
                boxSizing: 'border-box',
              }}
            >
              {/* IMAGE WRAPPER */}
              <Box
                sx={{
                  position: 'relative',
                  width: '100%',
                  height: { xs: 240, sm: 340, md: 400 },
                  borderRadius: '20px',
                  overflow: 'hidden',
                  border: `1px solid ${colors.borderSubtle}`,
                }}
              >
                <Box
                  component="img"
                  src={selectedFleet.image}
                  alt={selectedFleet.title}
                  sx={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                  }}
                />
                
                {/* TOP TAG */}
                <Box sx={{ position: 'absolute', top: 16, left: 16, backgroundColor: 'rgba(11,10,15,0.8)', backdropFilter: 'blur(10px)', px: 2, py: 0.8, borderRadius: '12px', border: `1px solid ${colors.border}` }}>
                  <Typography variant="caption" sx={{ fontFamily: 'monospace', color: colors.gold, fontWeight: 700, fontSize: '0.72rem' }}>
                    /{selectedFleet.id} • {selectedFleet.code}
                  </Typography>
                </Box>
              </Box>

              {/* TITLE & DESCRIPTION */}
              <Box>
                <Typography variant="h3" sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, fontSize: { xs: '1.5rem', sm: '2rem' }, mb: 1.5, color: colors.textPrimary, wordBreak: 'break-word' }}>
                  {selectedFleet.title}
                </Typography>
                <Typography variant="body2" sx={{ color: colors.textMuted, lineHeight: 1.7, fontSize: { xs: '0.88rem', sm: '0.96rem' }, wordBreak: 'break-word' }}>
                  {selectedFleet.description}
                </Typography>
              </Box>
            </Box>
          </Grid>

          {/* RIGHT COLUMN: DISPATCH CONSOLE & BOOKING */}
          <Grid item xs={12} lg={5} sx={{ px: { xs: 0, sm: 1 }, boxSizing: 'border-box' }}>
            <Box
              sx={{
                borderRadius: { xs: '20px', sm: '28px' },
                backgroundColor: colors.surfaceDeep,
                border: `2px solid ${colors.border}`,
                p: { xs: 2.5, sm: 3.5 },
                boxShadow: '0 25px 60px rgba(0,0,0,0.8)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                height: '100%',
                boxSizing: 'border-box',
              }}
            >
              <Box>
                {/* CONSOLE HEADER */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                  <Typography variant="caption" sx={{ fontFamily: 'monospace', color: colors.gold, fontWeight: 800, letterSpacing: '0.15em' }}>
                    FLEET DISPATCH CONSOLE
                  </Typography>
                  <Box sx={{ backgroundColor: 'rgba(161, 183, 158, 0.15)', px: 1.5, py: 0.5, borderRadius: '8px', border: `1px solid ${colors.sage}` }}>
                    <Typography variant="caption" sx={{ fontFamily: 'monospace', color: colors.sage, fontWeight: 700, fontSize: '0.7rem' }}>
                      ● ACTIVE
                    </Typography>
                  </Box>
                </Box>

                {/* FLEET SELECTOR TABS */}
                <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 1, mb: 3 }}>
                  {FLEET_MODELS.map((fleet) => {
                    const isSelected = selectedFleet.id === fleet.id;
                    return (
                      <Box
                        key={fleet.id}
                        onClick={() => setSelectedFleet(fleet)}
                        sx={{
                          backgroundColor: isSelected ? colors.surfaceElevated : colors.canvas,
                          border: `1.5px solid ${isSelected ? colors.gold : colors.borderSubtle}`,
                          borderRadius: '12px',
                          p: 1.2,
                          textAlign: 'center',
                          cursor: 'pointer',
                          transition: 'all 0.25s ease',
                        }}
                      >
                        <Typography variant="caption" sx={{ fontFamily: 'monospace', color: isSelected ? colors.gold : colors.textMuted, display: 'block', fontWeight: 700, fontSize: '0.65rem' }}>
                          /{fleet.id}
                        </Typography>
                        <Typography variant="subtitle2" sx={{ fontWeight: 700, color: colors.textPrimary, fontSize: '0.75rem', mt: 0.5 }}>
                          {fleet.code}
                        </Typography>
                      </Box>
                    );
                  })}
                </Box>

                {/* SPECS GRID */}
                <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1.5, mb: 3 }}>
                  <Box sx={{ backgroundColor: colors.canvas, border: `1px solid ${colors.borderSubtle}`, borderRadius: '12px', p: 1.5 }}>
                    <Typography variant="caption" sx={{ fontFamily: 'monospace', color: colors.textMuted, display: 'block', fontSize: '0.7rem' }}>
                      TOP SPEED
                    </Typography>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, color: colors.gold, fontFamily: 'monospace', mt: 0.5 }}>
                      {selectedFleet.topSpeed}
                    </Typography>
                  </Box>

                  <Box sx={{ backgroundColor: colors.canvas, border: `1px solid ${colors.borderSubtle}`, borderRadius: '12px', p: 1.5 }}>
                    <Typography variant="caption" sx={{ fontFamily: 'monospace', color: colors.textMuted, display: 'block', fontSize: '0.7rem' }}>
                      MAX ALTITUDE
                    </Typography>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, color: colors.gold, fontFamily: 'monospace', mt: 0.5 }}>
                      {selectedFleet.maxAltitude}
                    </Typography>
                  </Box>

                  <Box sx={{ backgroundColor: colors.canvas, border: `1px solid ${colors.borderSubtle}`, borderRadius: '12px', p: 1.5 }}>
                    <Typography variant="caption" sx={{ fontFamily: 'monospace', color: colors.textMuted, display: 'block', fontSize: '0.7rem' }}>
                      TRAVEL TIME
                    </Typography>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, color: colors.gold, fontFamily: 'monospace', mt: 0.5 }}>
                      {selectedFleet.travelTime}
                    </Typography>
                  </Box>

                  <Box sx={{ backgroundColor: colors.canvas, border: `1px solid ${colors.borderSubtle}`, borderRadius: '12px', p: 1.5 }}>
                    <Typography variant="caption" sx={{ fontFamily: 'monospace', color: colors.textMuted, display: 'block', fontSize: '0.7rem' }}>
                      SERVICE TYPE
                    </Typography>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, color: colors.gold, fontFamily: 'monospace', mt: 0.5 }}>
                      {selectedFleet.serviceType}
                    </Typography>
                  </Box>
                </Box>

                {/* BOOKING FORM */}
                <Box component="form" onSubmit={handleBookingSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <Typography variant="caption" sx={{ fontFamily: 'monospace', color: colors.gold, fontWeight: 700 }}>
                    PASSENGER DISPATCH MANIFEST:
                  </Typography>

                  <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 1.5 }}>
                    <TextField
                      label="Passenger Name *"
                      required
                      size="small"
                      value={passengerName}
                      onChange={(e) => setPassengerName(e.target.value)}
                      InputLabelProps={{ style: { color: colors.textMuted, fontSize: '0.8rem' } }}
                      sx={{
                        input: { color: colors.textPrimary, fontSize: '0.85rem', WebkitBoxShadow: '0 0 0 1000px #13111A inset', WebkitTextFillColor: '#FFFFFF' },
                        '& .MuiOutlinedInput-root': { backgroundColor: colors.canvas, borderRadius: '10px', '& fieldset': { borderColor: colors.border }, '&:hover fieldset': { borderColor: colors.gold }, '&.Mui-focused fieldset': { borderColor: colors.gold } },
                      }}
                    />

                    <TextField
                      label="Contact Phone *"
                      required
                      size="small"
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      InputLabelProps={{ style: { color: colors.textMuted, fontSize: '0.8rem' } }}
                      sx={{
                        input: { color: colors.textPrimary, fontSize: '0.85rem', WebkitBoxShadow: '0 0 0 1000px #13111A inset', WebkitTextFillColor: '#FFFFFF' },
                        '& .MuiOutlinedInput-root': { backgroundColor: colors.canvas, borderRadius: '10px', '& fieldset': { borderColor: colors.border }, '&:hover fieldset': { borderColor: colors.gold }, '&.Mui-focused fieldset': { borderColor: colors.gold } },
                      }}
                    />
                  </Box>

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
                      fontSize: '0.78rem',
                      py: 1.3,
                      borderRadius: '12px',
                      textTransform: 'uppercase',
                      mt: 1,
                      boxShadow: `0 6px 20px ${colors.goldGlow}`,
                      '&:hover': { backgroundColor: colors.goldLight },
                    }}
                  >
                    Dispatch {selectedFleet.code} Now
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