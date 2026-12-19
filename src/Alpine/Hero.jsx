import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  TextField,
  MenuItem,
  Chip,
  Divider,
} from '@mui/material';

// Minimal Luxury Icons
import KingBedOutlinedIcon from '@mui/icons-material/KingBedOutlined';
import CelebrationOutlinedIcon from '@mui/icons-material/CelebrationOutlined';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import NorthEastIcon from '@mui/icons-material/NorthEast';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';

const SLIDES = [
  {
    id: 0,
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=2200&q=90',
    tag: 'ENGADIN VALLEY • SWISS ALPS',
    titlePrimary: 'WHERE SILENCE',
    titleAccent: 'BECOMES LUXURY',
    desc: 'Breathe in crystalline mountain air. Masterfully crafted suites designed for deep solitude, alpine skiing, and refined comfort.',
    meta: 'ALT 2,480M • -2°C FRESH POWDER',
  },
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1502784444187-359ac186c5bb?auto=format&fit=crop&w=2200&q=90',
    tag: 'ZERMATT RIDGE • HORIZON VISTA',
    titlePrimary: 'ELEVATED LIVING',
    titleAccent: 'ABOVE THE CLOUDS',
    desc: 'Experience monumental panoramic summits, private heated outdoor thermal spas, and round-the-clock bespoke concierge.',
    meta: 'ALT 3,100M • CRISP MOUNTAIN SUN',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=2200&q=90',
    tag: 'CHAMONIX CREST • SANCTUARY ESTATE',
    titlePrimary: 'TIMELESS HAVEN',
    titleAccent: 'PURE TRANQUILITY',
    desc: 'Grand banquet ballrooms, quiet high-speed business atelier, and Michelin-inspired curated alpine gastronomy under starlit skies.',
    meta: 'ALT 2,150M • CALM WINDS',
  },
];

const ROOM_TIERS = [
  'Classic Sanctuary',
  'Premium Vista Suite',
  'Deluxe Alpine Haven',
  'Presidential Summit Chalet',
  'Family Estate Villa',
];

const BANQUET_TYPES = [
  'Grand Wedding Gala',
  'Alpine Corporate Summit',
  'Anniversary Soirée',
  'Executive Board Conference',
];

export default function Hero({ isDarkMode = true, onSearch = () => {} }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeTab, setActiveTab] = useState('stays');

  // Form State
  const [location, setLocation] = useState('Engadin Valley, Swiss Alps');
  const [checkIn, setCheckIn] = useState('2026-10-01');
  const [checkOut, setCheckOut] = useState('2026-10-06');
  const [roomType, setRoomType] = useState('Deluxe Alpine Haven');
  const [guests, setGuests] = useState(2);

  // Banquet State
  const [eventDate, setEventDate] = useState('2026-11-20');
  const [eventType, setEventType] = useState('Grand Wedding Gala');
  const [attendees, setAttendees] = useState(150);

  // Harmonized Slate Palette
  const currentColors = {
    canvas: isDarkMode ? '#121116' : '#201D26',
    card: isDarkMode ? 'rgba(35, 32, 39, 0.92)' : 'rgba(44, 40, 52, 0.94)',
    border: isDarkMode ? 'rgba(139, 122, 158, 0.22)' : 'rgba(139, 122, 158, 0.35)',
    textPrimary: '#F5F3F7',
    textMuted: isDarkMode ? '#AAA3AD' : '#C2BCC7',
    primaryAccent: '#8B7A9E',
    sageAccent: '#9DAF9A',
    inputFieldBg: isDarkMode ? 'rgba(18, 17, 22, 0.85)' : 'rgba(25, 22, 30, 0.88)',
    shieldBg: isDarkMode ? 'rgba(18, 17, 22, 0.55)' : 'rgba(28, 25, 34, 0.65)',
    shieldBorder: isDarkMode ? 'rgba(139, 122, 158, 0.22)' : 'rgba(139, 122, 158, 0.35)',
    shadow: 'rgba(0, 0, 0, 0.75)',
  };

  // Continuous Auto Loop (3.5 Seconds)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prevIndex) => (prevIndex + 1) % SLIDES.length);
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  const handleSearchExecute = (e) => {
    e.preventDefault();
    if (activeTab === 'stays') {
      onSearch({ type: 'STAY', location, checkIn, checkOut, roomType, guests });
    } else {
      onSearch({ type: 'BANQUET', eventDate, eventType, attendees });
    }
  };

  return (
    <Box
      component="section"
      sx={{
        position: 'relative',
        minHeight: { xs: 'auto', lg: '100vh' },
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        backgroundColor: currentColors.canvas,
        color: currentColors.textPrimary,
        pt: { xs: 5, sm: 7, md: 9 },
        pb: { xs: 8, md: 10 },
        overflow: 'hidden',
        transition: 'background-color 0.4s ease, color 0.4s ease',
      }}
    >
      {/* 1. CINEMATIC BACKGROUND SLIDES */}
      {SLIDES.map((slide, index) => {
        const isActive = index === currentSlide;
        return (
          <Box
            key={slide.id}
            sx={{
              position: 'absolute',
              inset: 0,
              backgroundImage: `linear-gradient(180deg, ${isDarkMode ? 'rgba(18, 17, 22, 0.55)' : 'rgba(32, 29, 38, 0.55)'} 0%, ${isDarkMode ? 'rgba(18, 17, 22, 0.8)' : 'rgba(32, 29, 38, 0.8)'} 60%, ${currentColors.canvas} 100%), url('${slide.image}')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center 40%',
              opacity: isActive ? 1 : 0,
              transform: isActive ? 'scale(1.04)' : 'scale(1)',
              transition: 'opacity 1s cubic-bezier(0.4, 0, 0.2, 1), transform 4s ease-out',
              filter: 'brightness(0.9) contrast(1.1)',
              zIndex: 0,
            }}
          />
        );
      })}

      <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
        
        {/* 2. FROSTED SLATE EDITORIAL SHIELD */}
        <Box
          sx={{
            textAlign: 'center',
            maxWidth: 880,
            mx: 'auto',
            mb: { xs: 4, md: 6 },
            p: { xs: 2, sm: 3.5, md: 4.5 },
            borderRadius: '24px',
            backgroundColor: currentColors.shieldBg,
            backdropFilter: 'blur(24px) saturate(160%)',
            border: `1px solid ${currentColors.shieldBorder}`,
            boxShadow: `0 20px 50px ${currentColors.shadow}`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            transition: 'all 0.3s ease',
            boxSizing: 'border-box',
          }}
        >
          {/* Tag & Metric */}
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 2, flexWrap: 'wrap', mb: 2.5, width: '100%' }}>
            <Chip
              icon={<AutoAwesomeIcon sx={{ fontSize: '14px !important', color: `${currentColors.sageAccent} !important`, ml: '8px !important' }} />}
              label={SLIDES[currentSlide].tag}
              sx={{
                backgroundColor: isDarkMode ? 'rgba(157, 175, 154, 0.12)' : 'rgba(77, 107, 78, 0.08)',
                border: `1px solid ${currentColors.sageAccent}50`,
                color: currentColors.sageAccent,
                fontSize: { xs: '0.55rem', sm: '0.68rem' },
                fontWeight: 700,
                letterSpacing: '0.12em',
                height: 'auto',
                minHeight: '34px',
                borderRadius: '100px',
                backdropFilter: 'blur(8px)',
                maxWidth: '100%',
                '& .MuiChip-label': {
                  px: { xs: 1.5, sm: 2 },
                  py: 0.5,
                  whiteSpace: 'normal',
                  textAlign: 'center',
                  wordBreak: 'break-word',
                },
              }}
            />

            <Typography
              variant="caption"
              sx={{
                fontFamily: 'monospace',
                color: currentColors.primaryAccent,
                letterSpacing: '0.15em',
                fontSize: '0.75rem',
                fontWeight: 700,
              }}
            >
              {SLIDES[currentSlide].meta}
            </Typography>
          </Box>

          {/* Headline */}
          <Box sx={{ minHeight: { xs: 110, sm: 140, md: 160 }, display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%' }}>
            <Typography
              key={`title-${currentSlide}`}
              variant="h1"
              sx={{
                fontFamily: '"Cinzel", "Playfair Display", serif',
                fontSize: { xs: '2rem', sm: '3.6rem', md: '4.8rem' },
                fontWeight: 800,
                letterSpacing: '0.04em',
                lineHeight: 1.08,
                textTransform: 'uppercase',
                color: currentColors.textPrimary,
                textAlign: 'center',
                wordBreak: 'break-word',
                animation: 'fadeSlideUp 0.7s cubic-bezier(0.16, 1, 0.3, 1)',
                '@keyframes fadeSlideUp': {
                  '0%': { opacity: 0, transform: 'translateY(12px)' },
                  '100%': { opacity: 1, transform: 'translateY(0)' },
                },
              }}
            >
              {SLIDES[currentSlide].titlePrimary} <br />
              <Box
                component="span"
                sx={{
                  color: currentColors.primaryAccent,
                  fontFamily: '"Playfair Display", serif',
                  fontStyle: 'italic',
                  fontWeight: 600,
                  textTransform: 'none',
                }}
              >
                {SLIDES[currentSlide].titleAccent}
              </Box>
            </Typography>
          </Box>

          {/* Subtitle Description */}
          <Typography
            key={`desc-${currentSlide}`}
            variant="body1"
            sx={{
              maxWidth: 640,
              mx: 'auto',
              color: currentColors.textMuted,
              fontSize: { xs: '0.88rem', md: '1.02rem' },
              lineHeight: 1.7,
              letterSpacing: '0.015em',
              textAlign: 'center',
              fontWeight: 400,
              mt: 1,
              wordBreak: 'break-word',
            }}
          >
            {SLIDES[currentSlide].desc}
          </Typography>

          {/* Centered Progress Indicator */}
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1.5, mt: 3 }}>
            {SLIDES.map((slide, idx) => (
              <Box
                key={slide.id}
                sx={{
                  width: idx === currentSlide ? 36 : 10,
                  height: 3,
                  borderRadius: '2px',
                  backgroundColor: idx === currentSlide ? currentColors.sageAccent : currentColors.border,
                  boxShadow: idx === currentSlide ? `0 0 8px ${currentColors.sageAccent}` : 'none',
                  transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                }}
              />
            ))}
            <Typography variant="caption" sx={{ fontFamily: 'monospace', color: currentColors.textMuted, ml: 1, fontSize: '0.72rem', fontWeight: 600 }}>
              0{currentSlide + 1} / 0{SLIDES.length}
            </Typography>
          </Box>
        </Box>

        {/* 3. SLATE RESERVATION CONSOLE */}
        <Box
          component="form"
          onSubmit={handleSearchExecute}
          sx={{
            maxWidth: 1140,
            mx: 'auto',
            backgroundColor: currentColors.card,
            backdropFilter: 'blur(28px)',
            border: `1.5px solid ${currentColors.border}`,
            borderRadius: { xs: '16px', md: '20px' },
            boxShadow: `0 24px 60px -10px ${currentColors.shadow}`,
            p: { xs: 2.2, sm: 3, md: 3.5 },
            transition: 'all 0.35s ease',
            boxSizing: 'border-box',
          }}
        >
          {/* Segment Switcher */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 2 }}>
            <Box
              sx={{
                display: 'inline-flex',
                p: '4px',
                borderRadius: '12px',
                backgroundColor: currentColors.inputFieldBg,
                border: `1px solid ${currentColors.border}`,
              }}
            >
              <Button
                disableRipple
                onClick={() => setActiveTab('stays')}
                startIcon={<KingBedOutlinedIcon sx={{ fontSize: '18px !important' }} />}
                sx={{
                  px: { xs: 1.5, sm: 2.4 },
                  py: 0.7,
                  borderRadius: '8px',
                  textTransform: 'none',
                  fontSize: '0.82rem',
                  fontWeight: activeTab === 'stays' ? 700 : 500,
                  backgroundColor: activeTab === 'stays' ? currentColors.card : 'transparent',
                  color: activeTab === 'stays' ? currentColors.primaryAccent : currentColors.textMuted,
                  border: activeTab === 'stays' ? `1px solid ${currentColors.border}` : '1px solid transparent',
                  boxShadow: activeTab === 'stays' ? '0 2px 8px rgba(0,0,0,0.2)' : 'none',
                }}
              >
                Suites & Stays
              </Button>

              <Button
                disableRipple
                onClick={() => setActiveTab('banquets')}
                startIcon={<CelebrationOutlinedIcon sx={{ fontSize: '18px !important' }} />}
                sx={{
                  px: { xs: 1.5, sm: 2.4 },
                  py: 0.7,
                  borderRadius: '8px',
                  textTransform: 'none',
                  fontSize: '0.82rem',
                  fontWeight: activeTab === 'banquets' ? 700 : 500,
                  backgroundColor: activeTab === 'banquets' ? currentColors.card : 'transparent',
                  color: activeTab === 'banquets' ? currentColors.sageAccent : currentColors.textMuted,
                  border: activeTab === 'banquets' ? `1px solid ${currentColors.border}` : '1px solid transparent',
                  boxShadow: activeTab === 'banquets' ? '0 2px 8px rgba(0,0,0,0.2)' : 'none',
                }}
              >
                Banquets & Galas
              </Button>
            </Box>

            <Typography
              variant="caption"
              sx={{
                display: { xs: 'none', md: 'block' },
                fontFamily: 'monospace',
                color: currentColors.sageAccent,
                letterSpacing: '0.12em',
                fontSize: '0.72rem',
                fontWeight: 700,
              }}
            >
              DIRECT RESERVATION &bull; VIP RESIDENCE ACCESS
            </Typography>
          </Box>

          <Divider sx={{ borderColor: currentColors.border, mb: 3 }} />

          {/* Form Fields: Stays */}
          {activeTab === 'stays' ? (
            <Grid container spacing={2} alignItems="center">
              
              {/* Destination */}
              <Grid item xs={12} sm={6} md={3}>
                <Typography variant="caption" sx={{ color: currentColors.textMuted, fontWeight: 700, fontSize: '0.7rem', letterSpacing: '0.08em', display: 'block', mb: 0.5 }}>
                  LOCATION / RESIDENCE
                </Typography>
                <TextField
                  fullWidth
                  size="small"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  InputProps={{
                    startAdornment: <LocationOnOutlinedIcon sx={{ color: currentColors.sageAccent, fontSize: 18, mr: 1 }} />,
                  }}
                  sx={{
                    backgroundColor: currentColors.inputFieldBg,
                    borderRadius: '10px',
                    '& .MuiOutlinedInput-notchedOutline': { borderColor: currentColors.border },
                    '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: currentColors.primaryAccent },
                    '& .MuiInputBase-input': { fontSize: '0.85rem', color: currentColors.textPrimary, fontWeight: 500 },
                  }}
                />
              </Grid>

              {/* Check-In */}
              <Grid item xs={6} sm={6} md={2}>
                <Typography variant="caption" sx={{ color: currentColors.textMuted, fontWeight: 700, fontSize: '0.7rem', letterSpacing: '0.08em', display: 'block', mb: 0.5 }}>
                  CHECK-IN
                </Typography>
                <TextField
                  fullWidth
                  type="date"
                  size="small"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  sx={{
                    backgroundColor: currentColors.inputFieldBg,
                    borderRadius: '10px',
                    '& .MuiOutlinedInput-notchedOutline': { borderColor: currentColors.border },
                    '& .MuiInputBase-input': { fontSize: { xs: '0.75rem', sm: '0.85rem' }, color: currentColors.textPrimary, fontWeight: 500 },
                  }}
                />
              </Grid>

              {/* Check-Out */}
              <Grid item xs={6} sm={6} md={2}>
                <Typography variant="caption" sx={{ color: currentColors.textMuted, fontWeight: 700, fontSize: '0.7rem', letterSpacing: '0.08em', display: 'block', mb: 0.5 }}>
                  CHECK-OUT
                </Typography>
                <TextField
                  fullWidth
                  type="date"
                  size="small"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  sx={{
                    backgroundColor: currentColors.inputFieldBg,
                    borderRadius: '10px',
                    '& .MuiOutlinedInput-notchedOutline': { borderColor: currentColors.border },
                    '& .MuiInputBase-input': { fontSize: { xs: '0.75rem', sm: '0.85rem' }, color: currentColors.textPrimary, fontWeight: 500 },
                  }}
                />
              </Grid>

              {/* Suite Selection */}
              <Grid item xs={12} sm={8} md={2.5}>
                <Typography variant="caption" sx={{ color: currentColors.textMuted, fontWeight: 700, fontSize: '0.7rem', letterSpacing: '0.08em', display: 'block', mb: 0.5 }}>
                  SUITE CATEGORY
                </Typography>
                <TextField
                  select
                  fullWidth
                  size="small"
                  value={roomType}
                  onChange={(e) => setRoomType(e.target.value)}
                  sx={{
                    backgroundColor: currentColors.inputFieldBg,
                    borderRadius: '10px',
                    '& .MuiOutlinedInput-notchedOutline': { borderColor: currentColors.border },
                    '& .MuiInputBase-input': { fontSize: '0.82rem', color: currentColors.textPrimary, fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis' },
                  }}
                >
                  {ROOM_TIERS.map((tier) => (
                    <MenuItem key={tier} value={tier} sx={{ fontSize: '0.85rem' }}>
                      {tier}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>

              {/* Guests Count & Search Button Container (Side by Side inside a nested Grid container) */}
              <Grid item xs={12} sm={4} md={2.5}>
                <Grid container spacing={1} alignItems="flex-end">
                  <Grid item xs={6}>
                    <Typography variant="caption" sx={{ color: currentColors.textMuted, fontWeight: 700, fontSize: '0.7rem', letterSpacing: '0.08em', display: 'block', mb: 0.5 }}>
                      GUESTS
                    </Typography>
                    <TextField
                      type="number"
                      fullWidth
                      size="small"
                      value={guests}
                      inputProps={{ min: 1, max: 10 }}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      sx={{
                        backgroundColor: currentColors.inputFieldBg,
                        borderRadius: '10px',
                        '& .MuiOutlinedInput-notchedOutline': { borderColor: currentColors.border },
                        '& .MuiInputBase-input': { fontSize: '0.85rem', color: currentColors.textPrimary, fontWeight: 500 },
                      }}
                    />
                  </Grid>

                  <Grid item xs={6}>
                    <Typography variant="caption" sx={{ opacity: 0, display: { xs: 'none', md: 'block' }, mb: 0.5 }}>
                      SUBMIT
                    </Typography>
                    <Button
                      type="submit"
                      fullWidth
                      variant="contained"
                      endIcon={<NorthEastIcon sx={{ fontSize: '15px !important' }} />}
                      sx={{
                        height: 40,
                        backgroundColor: currentColors.primaryAccent,
                        color: '#121116',
                        fontWeight: 700,
                        fontSize: '0.75rem',
                        letterSpacing: '0.05em',
                        textTransform: 'uppercase',
                        borderRadius: '10px',
                        boxShadow: 'none',
                        transition: 'all 0.25s ease',
                        '&:hover': {
                          backgroundColor: currentColors.sageAccent,
                          boxShadow: '0 6px 20px rgba(157, 175, 154, 0.3)',
                          transform: 'translateY(-2px)',
                        },
                      }}
                    >
                      Search
                    </Button>
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          ) : (
            /* Form Fields: Banquets */
            <Grid container spacing={2} alignItems="center">
              
              <Grid item xs={12} sm={4} md={3.5}>
                <Typography variant="caption" sx={{ color: currentColors.textMuted, fontWeight: 700, fontSize: '0.7rem', letterSpacing: '0.08em', display: 'block', mb: 0.5 }}>
                  OCCASION / GALA TYPE
                </Typography>
                <TextField
                  select
                  fullWidth
                  size="small"
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  sx={{
                    backgroundColor: currentColors.inputFieldBg,
                    borderRadius: '10px',
                    '& .MuiOutlinedInput-notchedOutline': { borderColor: currentColors.border },
                    '& .MuiInputBase-input': { fontSize: '0.85rem', color: currentColors.textPrimary, fontWeight: 500 },
                  }}
                >
                  {BANQUET_TYPES.map((item) => (
                    <MenuItem key={item} value={item} sx={{ fontSize: '0.85rem' }}>
                      {item}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>

              <Grid item xs={6} sm={4} md={3}>
                <Typography variant="caption" sx={{ color: currentColors.textMuted, fontWeight: 700, fontSize: '0.7rem', letterSpacing: '0.08em', display: 'block', mb: 0.5 }}>
                  EVENT DATE
                </Typography>
                <TextField
                  fullWidth
                  type="date"
                  size="small"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  sx={{
                    backgroundColor: currentColors.inputFieldBg,
                    borderRadius: '10px',
                    '& .MuiOutlinedInput-notchedOutline': { borderColor: currentColors.border },
                    '& .MuiInputBase-input': { fontSize: { xs: '0.75rem', sm: '0.85rem' }, color: currentColors.textPrimary, fontWeight: 500 },
                  }}
                />
              </Grid>

              <Grid item xs={6} sm={4} md={3}>
                <Typography variant="caption" sx={{ color: currentColors.textMuted, fontWeight: 700, fontSize: '0.7rem', letterSpacing: '0.08em', display: 'block', mb: 0.5 }}>
                  ATTENDEES COUNT
                </Typography>
                <TextField
                  type="number"
                  fullWidth
                  size="small"
                  value={attendees}
                  inputProps={{ min: 20, max: 1000 }}
                  onChange={(e) => setAttendees(Number(e.target.value))}
                  sx={{
                    backgroundColor: currentColors.inputFieldBg,
                    borderRadius: '10px',
                    '& .MuiOutlinedInput-notchedOutline': { borderColor: currentColors.border },
                    '& .MuiInputBase-input': { fontSize: '0.85rem', color: currentColors.textPrimary, fontWeight: 500 },
                  }}
                />
              </Grid>

              <Grid item xs={12} md={2.5}>
                <Typography variant="caption" sx={{ opacity: 0, display: { xs: 'none', md: 'block' }, mb: 0.5 }}>
                  SUBMIT
                </Typography>
                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  endIcon={<NorthEastIcon sx={{ fontSize: '15px !important' }} />}
                  sx={{
                    height: 40,
                    backgroundColor: currentColors.sageAccent,
                    color: '#121116',
                    fontWeight: 700,
                    fontSize: '0.8rem',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    borderRadius: '10px',
                    boxShadow: 'none',
                    transition: 'all 0.25s ease',
                    '&:hover': {
                      backgroundColor: currentColors.primaryAccent,
                      transform: 'translateY(-2px)',
                    },
                  }}
                >
                  Verify Halls
                </Button>
              </Grid>
            </Grid>
          )}
        </Box>
      </Container>
    </Box>
  );
}