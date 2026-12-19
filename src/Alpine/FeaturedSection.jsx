import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Button,
  Chip,
  TextField,
  MenuItem,
  Dialog,
  IconButton,
  Divider,
} from '@mui/material';

// Minimal Luxury Icons
import KingBedOutlinedIcon from '@mui/icons-material/KingBedOutlined';
import AccessTimeOutlinedIcon from '@mui/icons-material/AccessTimeOutlined';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import CloseIcon from '@mui/icons-material/Close';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import ConfirmationNumberOutlinedIcon from '@mui/icons-material/ConfirmationNumberOutlined';
import SquareFootOutlinedIcon from '@mui/icons-material/SquareFootOutlined';
import PeopleOutlineOutlinedIcon from '@mui/icons-material/PeopleOutlineOutlined';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ShieldOutlinedIcon from '@mui/icons-material/ShieldOutlined';
import RemoveIcon from '@mui/icons-material/Remove';
import AddIcon from '@mui/icons-material/Add';

const SUITE_CATALOG = [
  {
    id: 'room-classic',
    name: 'Classic Alpine Sanctuary',
    category: 'CLASSIC',
    tag: 'SOLITUDE HAVEN',
    nightRate: 18000,
    hourlyRate: 2200,
    area: '95 SQ.M',
    maxGuests: 2,
    bed: '1 Master King',
    visual: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=85',
    features: ['Granite Hearth', 'Heated Oak Flooring', 'Valley Mist Balcony'],
  },
  {
    id: 'room-premium',
    name: 'Premium Vista Sky Loft',
    category: 'PREMIUM',
    tag: 'ELEVATED PANORAMA',
    nightRate: 32000,
    hourlyRate: 3800,
    area: '145 SQ.M',
    maxGuests: 3,
    bed: '1 Grand King Bed',
    visual: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=85',
    features: ['38°C Cedar Plunge Spa', 'Acoustic Soundproofing', 'Private Wine Bar'],
  },
  {
    id: 'room-deluxe',
    name: 'Deluxe Alpine Haven',
    category: 'DELUXE',
    tag: 'REFINED LUXURY',
    nightRate: 46000,
    hourlyRate: 5200,
    area: '210 SQ.M',
    maxGuests: 4,
    bed: '1 King + 1 Daybed',
    visual: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=85',
    features: ['Double-Height Glazing', 'Bio-Ethanol Hearth', 'Dedicated Butler'],
  },
  {
    id: 'room-family',
    name: 'Estate Family Chalet Villa',
    category: 'FAMILY',
    tag: 'MULTI-ROOM ESTATE',
    nightRate: 72000,
    hourlyRate: 8500,
    area: '340 SQ.M',
    maxGuests: 6,
    bed: '3 Suite Bedrooms',
    visual: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=85',
    features: ['Chef Tasting Kitchen', 'Kids Bunk Atelier', 'Direct Snow Access'],
  },
  {
    id: 'room-presidential',
    name: 'Presidential Summit Horizon Chalet',
    category: 'PRESIDENTIAL',
    tag: 'APEX MAGNIFICENCE',
    nightRate: 115000,
    hourlyRate: 14000,
    area: '520 SQ.M',
    maxGuests: 8,
    bed: '4 Master En-suites',
    visual: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=85',
    features: ['Direct Helipad Transfer', 'Private Heated Pool', 'Sommelier Cellar Vault'],
  },
];

export default function FeaturedSection({ isDarkMode = true }) {
  const [selectedSuite, setSelectedSuite] = useState(SUITE_CATALOG[1]);
  const [bookingType, setBookingType] = useState('nightly');
  const [hoursCount, setHoursCount] = useState(2);
  const [guestCount, setGuestCount] = useState(1);
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [bookingDate, setBookingDate] = useState('2026-10-05');

  // Confirmation States
  const [confirmedBooking, setConfirmedBooking] = useState(null);
  const [openSuccessModal, setOpenSuccessModal] = useState(false);
  const [openDetailsModal, setOpenDetailsModal] = useState(false);

  // High-Density Solid Slate Themes (No See-Through / Zero Transparency Artifacts)
  const currentColors = {
    canvas: isDarkMode ? '#121116' : '#201D26',
    surfaceCard: isDarkMode ? '#1A1820' : '#27232E',
    surfaceElevated: isDarkMode ? '#23202B' : '#2F2A38',
    modalSurface: isDarkMode ? '#16141B' : '#221E2A',
    border: isDarkMode ? 'rgba(139, 122, 158, 0.22)' : 'rgba(139, 122, 158, 0.35)',
    borderActive: '#8B7A9E',
    textPrimary: '#F5F3F7',
    textMuted: isDarkMode ? '#AAA3AD' : '#C2BCC7',
    primaryAccent: '#8B7A9E',
    sageAccent: '#9DAF9A',
    inputBg: isDarkMode ? '#100F14' : '#1C1922',
  };

  const isFamilyVilla = selectedSuite.category === 'FAMILY';

  const calculatedTotal =
    bookingType === 'nightly'
      ? selectedSuite.nightRate
      : selectedSuite.hourlyRate * hoursCount;

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    if (!guestName.trim() || !guestPhone.trim()) {
      alert('કૃપા કરીને અતિથિનું નામ અને મોબાઈલ નંબર દાખલ કરો.');
      return;
    }

    const newBooking = {
      bookingId: `ALP-${Math.floor(100000 + Math.random() * 900000)}`,
      suiteName: selectedSuite.name,
      category: selectedSuite.category,
      guestName,
      guestPhone,
      guestCount: isFamilyVilla ? 'Full Family Allocation (Up to 6)' : `${guestCount} ${guestCount === 1 ? 'Person' : 'Persons'}`,
      bookingDate,
      bookingType,
      duration: bookingType === 'nightly' ? '1 Overnight Sanctuary Stay' : `${hoursCount} Hours Atelier Access`,
      totalAmount: `₹${calculatedTotal.toLocaleString('en-IN')}`,
      timestamp: new Date().toLocaleTimeString(),
    };

    setConfirmedBooking(newBooking);
    setOpenSuccessModal(true);
  };

  return (
    <Box
      component="section"
      sx={{
        backgroundColor: currentColors.canvas,
        color: currentColors.textPrimary,
        py: { xs: 8, md: 14 },
        position: 'relative',
        transition: 'background-color 0.4s ease',
      }}
    >
      <Container maxWidth="xl">

        {/* 1. ARCHITECTURAL HEADER & STATUS MONOLITH */}
        {/* 1. ARCHITECTURAL HEADER & STATUS MONOLITH */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            justifyContent: 'space-between',
            alignItems: { xs: 'center', md: 'flex-end' },       // 👈 નાની સ્ક્રીનમાં બંને બોક્સ સેન્ટર થશે
            textAlign: { xs: 'center', md: 'left' },           // 👈 નાની સ્ક્રીનમાં બધું લખાણ સેન્ટર થશે
            mb: { xs: 5, md: 8 },
            pb: 3,
            borderBottom: `1px solid ${currentColors.border}`,
            gap: { xs: 3, md: 2 },
          }}
        >
          <Box sx={{ maxWidth: 680, width: '100%' }}>
            {/* Tag with Icon */}
            {/* Tag with Icon - Fully Centered & Aligned */}
            <Box
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: { xs: 'center', md: 'flex-start' },
                gap: 1,
                mb: 1.5,
                width: '100%',
              }}
            >
              <AutoAwesomeIcon
                sx={{
                  fontSize: { xs: 13, sm: 15 },
                  color: currentColors.sageAccent,
                  flexShrink: 0, // આઈકન ક્યારેય દબાશે કે ખેંચાશે નહીં
                }}
              />
              <Typography
                variant="caption"
                sx={{
                  fontFamily: 'monospace',
                  color: currentColors.sageAccent,
                  letterSpacing: { xs: '0.12em', sm: '0.22em' }, // મોબાઈલમાં સ્પેસિંગ સેટ કર્યું જેથી 2 લાઈન ન થાય
                  fontWeight: 700,
                  fontSize: { xs: '0.64rem', sm: '0.72rem' },
                  lineHeight: 1,
                  textAlign: { xs: 'center', md: 'left' },
                  whiteSpace: 'nowrap', // 👈 ક્યારેય 2 લાઈનમાં નહીં તૂટે, હંમેશા આઈકનની સાથે 1 લાઈનમાં રહેશે
                }}
              >
                THE LIVING SUITE CATALOGUE & CONCIERGE
              </Typography>
            </Box>

            {/* Main Headline */}
            <Typography
              variant="h2"
              sx={{
                fontFamily: '"Cinzel", "Playfair Display", serif',
                fontSize: { xs: '2.1rem', sm: '2.9rem', md: '3.5rem' },
                fontWeight: 700,
                letterSpacing: '0.03em',
                lineHeight: 1.1,
                textTransform: 'uppercase',
              }}
            >
              Curated Habitats <br />
              <Box
                component="span"
                sx={{
                  color: currentColors.primaryAccent,
                  fontFamily: '"Playfair Display", serif',
                  fontStyle: 'italic',
                  fontWeight: 400,
                }}
              >
                By Night & Micro-Hour Allocation
              </Box>
            </Typography>
          </Box>

          {/* VIP Residence Badge Box */}
          {/* VIP Residence Badge Box - Perfectly Centered on Mobile */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 1.8,
              px: { xs: 2.5, sm: 3 },
              py: 1.4,
              borderRadius: '14px',
              backgroundColor: currentColors.surfaceElevated,
              border: `1px solid ${currentColors.border}`,
              width: { xs: 'fit-content', sm: 'auto' }, // 👈 100% પહોળાઈ લેવાને બદલે કન્ટેન્ટ જેટલી જ સાઇઝ લેશે
              mx: { xs: 'auto', md: 0 },                 // 👈 નાની સ્ક્રીનમાં બોક્સ આપોઆપ સેન્ટર થશે
            }}
          >
            <ShieldOutlinedIcon
              sx={{
                color: currentColors.sageAccent,
                fontSize: { xs: 22, sm: 24 },
                flexShrink: 0,
              }}
            />
            <Box sx={{ textAlign: 'left' }}>
              <Typography
                variant="caption"
                sx={{
                  display: 'block',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  fontSize: { xs: '0.74rem', sm: '0.78rem' },
                  lineHeight: 1.2,
                }}
              >
                DIRECT VIP RESIDENCE
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  color: currentColors.textMuted,
                  fontSize: { xs: '0.68rem', sm: '0.72rem' },
                  lineHeight: 1.2,
                }}
              >
                No Platform Fees &bull; Instant Confirmation Pass
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* 2. THE BESPOKE RESERVATION WORKBENCH */}
        <Grid container spacing={{ xs: 4, lg: 5 }} alignItems="stretch">

          {/* LEFT: SUITE SELECTOR SLATE */}
          <Grid item xs={12} lg={7}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {SUITE_CATALOG.map((suite) => {
                const isSelected = selectedSuite.id === suite.id;

                return (
                  <Box
                    key={suite.id}
                    onClick={() => {
                      setSelectedSuite(suite);
                      // Reset guest count within allowed limit
                      if (guestCount > suite.maxGuests) setGuestCount(suite.maxGuests);
                    }}
                    sx={{
                      p: { xs: 2.2, sm: 2.6 },
                      borderRadius: '18px',
                      cursor: 'pointer',
                      backgroundColor: isSelected ? currentColors.surfaceElevated : currentColors.surfaceCard,
                      border: `1.5px solid ${isSelected ? currentColors.borderActive : currentColors.border}`,
                      boxShadow: isSelected ? '0 16px 36px rgba(0,0,0,0.45)' : 'none',
                      transition: 'all 0.28s cubic-bezier(0.16, 1, 0.3, 1)',
                      position: 'relative',
                      overflow: 'hidden',
                      '&:hover': {
                        borderColor: currentColors.borderActive,
                        transform: 'translateX(4px)',
                      },
                    }}
                  >
                    {/* Active Accent Beacon */}
                    {isSelected && (
                      <Box
                        sx={{
                          position: 'absolute',
                          left: 0,
                          top: 0,
                          bottom: 0,
                          width: 4,
                          backgroundColor: currentColors.sageAccent,
                        }}
                      />
                    )}

                    <Grid container spacing={2} alignItems="center">

                      {/* Architectural Visual Frame */}
                      <Grid item xs={12} sm={3.6}>
                        <Box
                          sx={{
                            width: '100%',
                            height: 120,
                            borderRadius: '12px',
                            overflow: 'hidden',
                            position: 'relative',
                            border: `1px solid ${currentColors.border}`,
                          }}
                        >
                          <Box
                            component="img"
                            src={suite.visual}
                            alt={suite.name}
                            sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
                          />
                          <Chip
                            label={suite.category}
                            size="small"
                            sx={{
                              position: 'absolute',
                              top: 8,
                              left: 8,
                              backgroundColor: '#121116',
                              color: currentColors.sageAccent,
                              fontSize: '0.62rem',
                              fontWeight: 700,
                              height: 20,
                              border: `1px solid ${currentColors.border}`,
                            }}
                          />
                        </Box>
                      </Grid>

                      {/* Suite Information Deck */}
                      <Grid item xs={12} sm={4.8}>
                        <Typography
                          variant="h5"
                          sx={{
                            fontFamily: '"Cinzel", serif',
                            fontWeight: 700,
                            fontSize: '1.08rem',
                            color: isSelected ? currentColors.textPrimary : currentColors.textMuted,
                            mb: 0.5,
                          }}
                        >
                          {suite.name}
                        </Typography>

                        <Box sx={{ display: 'flex', gap: 1.5, mb: 1 }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                            <SquareFootOutlinedIcon sx={{ fontSize: 14, color: currentColors.sageAccent }} />
                            <Typography variant="caption" sx={{ fontFamily: 'monospace', fontSize: '0.72rem' }}>
                              {suite.area}
                            </Typography>
                          </Box>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                            <PeopleOutlineOutlinedIcon sx={{ fontSize: 14, color: currentColors.sageAccent }} />
                            <Typography variant="caption" sx={{ fontFamily: 'monospace', fontSize: '0.72rem' }}>
                              Up to {suite.maxGuests} Guests
                            </Typography>
                          </Box>
                        </Box>

                        <Typography variant="caption" sx={{ color: currentColors.textMuted, fontSize: '0.73rem', display: 'block', lineHeight: 1.4 }}>
                          {suite.features.join(' • ')}
                        </Typography>
                      </Grid>

                      {/* Dual Rate Ledger */}
                      <Grid item xs={12} sm={3.6} sx={{ textAlign: { xs: 'left', sm: 'right' } }}>
                        <Box sx={{ mb: 1 }}>
                          <Typography variant="caption" sx={{ color: currentColors.textMuted, fontSize: '0.66rem', display: 'block', letterSpacing: '0.06em' }}>
                            OVERNIGHT STAY
                          </Typography>
                          <Typography variant="subtitle1" sx={{ fontFamily: 'monospace', fontWeight: 700, color: currentColors.primaryAccent }}>
                            ₹{suite.nightRate.toLocaleString('en-IN')}
                            <Typography component="span" variant="caption" sx={{ color: currentColors.textMuted, fontSize: '0.68rem', ml: 0.5 }}>
                              / night
                            </Typography>
                          </Typography>
                        </Box>

                        <Box
                          sx={{
                            display: 'inline-block',
                            px: 1.4,
                            py: 0.4,
                            borderRadius: '8px',
                            backgroundColor: currentColors.inputBg,
                            border: `1px solid ${currentColors.border}`,
                          }}
                        >
                          <Typography variant="caption" sx={{ color: currentColors.sageAccent, fontWeight: 700, fontFamily: 'monospace', fontSize: '0.72rem' }}>
                            1-HR ACCESS: ₹{suite.hourlyRate.toLocaleString('en-IN')}
                          </Typography>
                        </Box>
                      </Grid>
                    </Grid>
                  </Box>
                );
              })}
            </Box>
          </Grid>

          {/* RIGHT: BESPOKE RESERVATION CONFIGURATOR */}
          <Grid item xs={12} lg={5}>
            <Box
              component="form"
              onSubmit={handleBookingSubmit}
              sx={{
                p: { xs: 3, sm: 4 },
                borderRadius: '24px',
                backgroundColor: currentColors.surfaceCard,
                border: `1.5px solid ${currentColors.border}`,
                boxShadow: '0 24px 60px rgba(0, 0, 0, 0.65)',
                position: { lg: 'sticky' },
                top: 90,
              }}
            >
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography
                  variant="caption"
                  sx={{
                    fontFamily: 'monospace',
                    color: currentColors.sageAccent,
                    letterSpacing: '0.16em',
                    fontWeight: 700,
                  }}
                >
                  BESPOKE ATELIER TERMINAL
                </Typography>
                <Chip
                  label={selectedSuite.category}
                  size="small"
                  sx={{
                    backgroundColor: currentColors.surfaceElevated,
                    color: currentColors.primaryAccent,
                    border: `1px solid ${currentColors.border}`,
                    fontWeight: 700,
                    fontSize: '0.65rem',
                  }}
                />
              </Box>

              <Typography variant="h4" sx={{ fontFamily: '"Cinzel", serif', fontWeight: 700, fontSize: '1.45rem', mb: 2 }}>
                {selectedSuite.name}
              </Typography>

              {/* Mode Switcher: Full Night vs Hourly */}
              <Box
                sx={{
                  display: 'flex',
                  p: '4px',
                  borderRadius: '12px',
                  backgroundColor: currentColors.inputBg,
                  border: `1px solid ${currentColors.border}`,
                  mb: 3,
                }}
              >
                <Button
                  fullWidth
                  onClick={() => setBookingType('nightly')}
                  startIcon={<KingBedOutlinedIcon sx={{ fontSize: 17 }} />}
                  sx={{
                    py: 0.8,
                    borderRadius: '8px',
                    fontSize: '0.78rem',
                    textTransform: 'none',
                    fontWeight: bookingType === 'nightly' ? 700 : 500,
                    backgroundColor: bookingType === 'nightly' ? currentColors.surfaceElevated : 'transparent',
                    color: bookingType === 'nightly' ? currentColors.primaryAccent : currentColors.textMuted,
                    boxShadow: bookingType === 'nightly' ? '0 2px 8px rgba(0,0,0,0.3)' : 'none',
                  }}
                >
                  Overnight Stay
                </Button>

                <Button
                  fullWidth
                  onClick={() => setBookingType('hourly')}
                  startIcon={<AccessTimeOutlinedIcon sx={{ fontSize: 17 }} />}
                  sx={{
                    py: 0.8,
                    borderRadius: '8px',
                    fontSize: '0.78rem',
                    textTransform: 'none',
                    fontWeight: bookingType === 'hourly' ? 700 : 500,
                    backgroundColor: bookingType === 'hourly' ? currentColors.surfaceElevated : 'transparent',
                    color: bookingType === 'hourly' ? currentColors.sageAccent : currentColors.textMuted,
                    boxShadow: bookingType === 'hourly' ? '0 2px 8px rgba(0,0,0,0.3)' : 'none',
                  }}
                >
                  Hourly Access
                </Button>
              </Box>

              {/* Dynamic Reservation Fields */}
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mb: 3 }}>
                <TextField
                  label="Guest Primary Name"
                  size="small"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      backgroundColor: currentColors.inputBg,
                      borderRadius: '10px',
                      '& fieldset': { borderColor: currentColors.border },
                      '&:hover fieldset': { borderColor: currentColors.borderActive },
                      '&.Mui-focused fieldset': { borderColor: currentColors.primaryAccent },
                    },
                    '& .MuiInputBase-input': {
                      color: `${currentColors.textPrimary} !important`,
                      fontSize: '0.85rem',
                      // 👇 આ લાઇન બ્રાઉઝરના સફેદ Autofill બેકગ્રાઉન્ડને દૂર કરશે:
                      '&:-webkit-autofill': {
                        WebkitBoxShadow: `0 0 0 100px ${currentColors.inputBg} inset !important`,
                        WebkitTextFillColor: `${currentColors.textPrimary} !important`,
                      },
                    },
                    '& .MuiInputLabel-root': {
                      color: currentColors.textMuted,
                      fontSize: '0.85rem',
                      '&.Mui-focused': { color: currentColors.primaryAccent },
                    },
                  }}
                />

                <TextField
                  label="Direct Phone / WhatsApp"
                  size="small"
                  required
                  value={guestPhone}
                  onChange={(e) => setGuestPhone(e.target.value)}
                  sx={{
                    backgroundColor: currentColors.inputBg,
                    borderRadius: '10px',
                    '& .MuiOutlinedInput-notchedOutline': { borderColor: currentColors.border },
                    '& .MuiInputBase-input': { color: currentColors.textPrimary, fontSize: '0.85rem' },
                    '& .MuiInputLabel-root': { color: currentColors.textMuted, fontSize: '0.85rem' },
                  }}
                />

                <Grid container spacing={2}>
                  {/* Date Selection */}
                  <Grid item xs={12} sm={isFamilyVilla ? 12 : 6}>
                    <TextField
                      fullWidth
                      label="Arrival Date"
                      type="date"
                      size="small"
                      value={bookingDate}
                      onChange={(e) => setBookingDate(e.target.value)}
                      InputLabelProps={{ shrink: true }}
                      sx={{
                        backgroundColor: currentColors.inputBg,
                        borderRadius: '10px',
                        '& .MuiOutlinedInput-notchedOutline': { borderColor: currentColors.border },
                        '& .MuiInputBase-input': { color: currentColors.textPrimary, fontSize: '0.85rem' },
                        '& .MuiInputLabel-root': { color: currentColors.textMuted, fontSize: '0.85rem' },
                      }}
                    />
                  </Grid>



                  {/* USER MANUAL GUEST INPUT (કોઈ ફિક્સ લિમિટ વગર યુઝર જાતે ટાઈપ કરી શકે) */}
                  {!isFamilyVilla && (
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        type="number"
                        label="Total Persons"
                        size="small"
                        value={guestCount}
                        inputProps={{ min: 1 }} // ઓછામાં ઓછો 1, ઉપર જેટલા લખવા હોય તેટલા
                        onChange={(e) => setGuestCount(Math.max(1, Number(e.target.value)))}
                        sx={{
                          backgroundColor: currentColors.inputBg,
                          borderRadius: '10px',
                          '& .MuiOutlinedInput-notchedOutline': { borderColor: currentColors.border },
                          '& .MuiInputBase-input': { color: currentColors.textPrimary, fontSize: '0.85rem' },
                          '& .MuiInputLabel-root': { color: currentColors.textMuted, fontSize: '0.85rem' },
                        }}
                      />
                    </Grid>
                  )}
                </Grid>

                {/* Hourly Duration Selector */}
                {bookingType === 'hourly' && (
                  <TextField
                    select
                    label="Allocation Duration"
                    size="small"
                    value={hoursCount}
                    onChange={(e) => setHoursCount(Number(e.target.value))}
                    sx={{
                      backgroundColor: currentColors.inputBg,
                      borderRadius: '10px',
                      '& .MuiOutlinedInput-notchedOutline': { borderColor: currentColors.border },
                      '& .MuiInputBase-input': { color: currentColors.textPrimary, fontSize: '0.85rem' },
                      '& .MuiInputLabel-root': { color: currentColors.textMuted, fontSize: '0.85rem' },
                    }}
                  >
                    {[1, 2, 3, 4, 6, 8].map((h) => (
                      <MenuItem key={h} value={h} sx={{ fontSize: '0.85rem' }}>
                        {h} {h === 1 ? 'Hour Atelier Access' : 'Hours Atelier Access'} (₹{(selectedSuite.hourlyRate * h).toLocaleString('en-IN')})
                      </MenuItem>
                    ))}
                  </TextField>
                )}
              </Box>

              {/* Net Tariff Breakdown Card */}
              <Box
                sx={{
                  p: 2.2,
                  borderRadius: '14px',
                  backgroundColor: currentColors.inputBg,
                  border: `1px solid ${currentColors.border}`,
                  mb: 3,
                }}
              >
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                  <Typography variant="caption" sx={{ color: currentColors.textMuted }}>
                    {bookingType === 'nightly' ? 'Base Overnight Tariff' : `Bespoke Hourly Tariff (${hoursCount} hrs)`}
                  </Typography>
                  <Typography variant="caption" sx={{ fontFamily: 'monospace', color: currentColors.textPrimary, fontWeight: 600 }}>
                    ₹{calculatedTotal.toLocaleString('en-IN')}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="caption" sx={{ color: currentColors.textMuted }}>
                    Butler Valet & Hydrothermal Access
                  </Typography>
                  <Typography variant="caption" sx={{ fontFamily: 'monospace', color: currentColors.sageAccent, fontWeight: 600 }}>
                    INCLUDED
                  </Typography>
                </Box>
                <Divider sx={{ borderColor: currentColors.border, my: 1 }} />
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                    Final Net Allocation
                  </Typography>
                  <Typography variant="h6" sx={{ fontFamily: 'monospace', fontWeight: 700, color: currentColors.primaryAccent }}>
                    ₹{calculatedTotal.toLocaleString('en-IN')}
                  </Typography>
                </Box>
              </Box>

              {/* Confirmation CTA */}
              <Button
                type="submit"
                fullWidth
                variant="contained"
                endIcon={<ArrowForwardIcon sx={{ fontSize: '16px !important' }} />}
                sx={{
                  backgroundColor: currentColors.primaryAccent,
                  color: '#121116',
                  fontWeight: 700,
                  fontSize: '0.82rem',
                  letterSpacing: '0.08em',
                  py: 1.3,
                  borderRadius: '10px',
                  textTransform: 'uppercase',
                  boxShadow: 'none',
                  transition: 'all 0.25s ease',
                  '&:hover': {
                    backgroundColor: currentColors.sageAccent,
                    transform: 'translateY(-2px)',
                  },
                }}
              >
                Confirm Sanctuary Booking
              </Button>
            </Box>
          </Grid>
        </Grid>

      </Container>

      {/* 3. CONFIRMATION SUCCESS MODAL (SOLID BACKGROUND, NO TRANSPARENCY BUG) */}
      <Dialog
        open={openSuccessModal}
        onClose={() => setOpenSuccessModal(false)}
        BackdropProps={{
          sx: { backgroundColor: 'rgba(0, 0, 0, 0.85)', backdropFilter: 'blur(10px)' },
        }}
        PaperProps={{
          sx: {
            backgroundColor: currentColors.modalSurface, // 👈 100% Solid Opaque
            color: currentColors.textPrimary,
            border: `1.5px solid ${currentColors.border}`,
            borderRadius: '24px',
            maxWidth: 440,
            width: '100%',
            p: 3.5,
            textAlign: 'center',
            boxShadow: '0 30px 80px rgba(0,0,0,0.95)',
          },
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
          <Box
            sx={{
              width: 58,
              height: 58,
              borderRadius: '50%',
              backgroundColor: 'rgba(157, 175, 154, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: currentColors.sageAccent,
              border: `1px solid ${currentColors.sageAccent}50`,
            }}
          >
            <CheckCircleOutlineIcon sx={{ fontSize: 36 }} />
          </Box>
        </Box>

        <Typography variant="h5" sx={{ fontFamily: '"Cinzel", serif', fontWeight: 700, mb: 1 }}>
          Sanctuary Confirmed
        </Typography>

        <Typography variant="body2" sx={{ color: currentColors.textMuted, fontSize: '0.84rem', mb: 2.5, lineHeight: 1.6 }}>

        </Typography>

        {confirmedBooking && (
          <Box
            sx={{
              p: 2.2,
              borderRadius: '14px',
              backgroundColor: currentColors.inputBg,
              border: `1px solid ${currentColors.border}`,
              mb: 3,
              textAlign: 'left',
            }}
          >
            <Typography variant="caption" sx={{ color: currentColors.textMuted, display: 'block', letterSpacing: '0.1em' }}>
              RESERVATION REFERENCE
            </Typography>
            <Typography variant="h6" sx={{ fontFamily: 'monospace', fontWeight: 700, color: currentColors.primaryAccent, mb: 1 }}>
              {confirmedBooking.bookingId}
            </Typography>
            <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 0.3 }}>
              <strong>Suite:</strong> {confirmedBooking.suiteName}
            </Typography>
            <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 0.3 }}>
              <strong>Guest:</strong> {confirmedBooking.guestName} ({confirmedBooking.guestCount})
            </Typography>
            <Typography variant="body2" sx={{ fontSize: '0.82rem' }}>
              <strong>Format:</strong> {confirmedBooking.duration}
            </Typography>
          </Box>
        )}

        {/* Action Button: Opens Details Pass */}
        {/* FULLY RESPONSIVE CONFIRMATION PASS BUTTON */}
        {/* Action Button: Opens Details Pass */}
        <Button
          fullWidth
          variant="contained"
          startIcon={<ConfirmationNumberOutlinedIcon sx={{ fontSize: { xs: 18, sm: 20 } }} />}
          onClick={() => {
            setOpenSuccessModal(false);
            setOpenDetailsModal(true);
          }}
          sx={{
            backgroundColor: currentColors.primaryAccent,
            color: '#121116',
            fontWeight: 700,
            py: { xs: 1.2, sm: 1.3 },
            px: 2,
            borderRadius: '12px',
            textTransform: 'uppercase',
            fontSize: { xs: '0.74rem', sm: '0.8rem' },
            whiteSpace: 'nowrap',
            mb: 2, // 👈 1.2 થી વધારીને 2 કર્યું જેથી નીચે પરફેક્ટ ગેપ મળે
            boxShadow: 'none',
            '&:hover': { backgroundColor: currentColors.sageAccent },
          }}
        >
          View Confirmation Pass Details
        </Button>

        {/* Dismiss Button */}
        <Button
          fullWidth
          onClick={() => setOpenSuccessModal(false)}
          sx={{
            color: currentColors.textMuted,
            fontSize: '0.82rem',
            py: 1,
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
            '&:hover': {
              color: currentColors.textPrimary,
              backgroundColor: 'rgba(255, 255, 255, 0.04)',
            },
          }}
        >
          Dismiss Terminal
        </Button>  
      </Dialog>

      {/* 4. SOLID PASS MODAL (BOARDING PASS STYLE, ZERO TRANSPARENCY) */}
      <Dialog
        open={openDetailsModal}
        onClose={() => setOpenDetailsModal(false)}
        BackdropProps={{
          sx: { backgroundColor: 'rgba(0, 0, 0, 0.88)', backdropFilter: 'blur(10px)' },
        }}
        PaperProps={{
          sx: {
            backgroundColor: currentColors.modalSurface, // 👈 Solid Surface
            color: currentColors.textPrimary,
            border: `1.5px solid ${currentColors.border}`,
            borderRadius: '24px',
            maxWidth: 520,
            width: '100%',
            p: 3.5,
            boxShadow: '0 30px 90px rgba(0,0,0,0.98)',
          },
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Box>
            <Typography variant="caption" sx={{ fontFamily: 'monospace', color: currentColors.sageAccent, letterSpacing: '0.15em' }}>
              DIGITAL RESIDENCE VERIFICATION
            </Typography>
            <Typography variant="h6" sx={{ fontFamily: '"Cinzel", serif', fontWeight: 700 }}>
              Sanctuary Access Pass
            </Typography>
          </Box>
          <IconButton onClick={() => setOpenDetailsModal(false)} sx={{ color: currentColors.textMuted }}>
            <CloseIcon fontSize="small" />
          </IconButton>
        </Box>

        <Divider sx={{ borderColor: currentColors.border, mb: 2.5 }} />

        {confirmedBooking && (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="caption" sx={{ color: currentColors.textMuted }}>BOOKING REFERENCE</Typography>
              <Typography variant="caption" sx={{ fontFamily: 'monospace', fontWeight: 700, color: currentColors.sageAccent }}>
                {confirmedBooking.bookingId}
              </Typography>
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="caption" sx={{ color: currentColors.textMuted }}>SUITE SELECTION</Typography>
              <Typography variant="caption" sx={{ fontWeight: 700 }}>
                {confirmedBooking.suiteName}
              </Typography>
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="caption" sx={{ color: currentColors.textMuted }}>CATEGORY</Typography>
              <Chip
                label={confirmedBooking.category}
                size="small"
                sx={{
                  height: 22,
                  fontSize: '0.68rem',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  color: currentColors.sageAccent,
                  backgroundColor: 'rgba(157, 175, 154, 0.15)',
                  border: `1px solid ${currentColors.sageAccent}60`,
                }}
              />
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="caption" sx={{ color: currentColors.textMuted }}>GUEST ALLOCATION</Typography>
              <Typography variant="caption" sx={{ fontWeight: 700 }}>
                {confirmedBooking.guestName} ({confirmedBooking.guestCount})
              </Typography>
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="caption" sx={{ color: currentColors.textMuted }}>PHONE / WHATSAPP</Typography>
              <Typography variant="caption" sx={{ fontFamily: 'monospace' }}>
                {confirmedBooking.guestPhone}
              </Typography>
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="caption" sx={{ color: currentColors.textMuted }}>CHECK-IN DATE</Typography>
              <Typography variant="caption" sx={{ fontWeight: 700 }}>
                {confirmedBooking.bookingDate}
              </Typography>
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="caption" sx={{ color: currentColors.textMuted }}>ACCESS DURATION</Typography>
              <Typography variant="caption" sx={{ color: currentColors.primaryAccent, fontWeight: 700 }}>
                {confirmedBooking.duration}
              </Typography>
            </Box>

            <Divider sx={{ borderColor: currentColors.border, my: 1 }} />

            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                Total Paid / Net Amount
              </Typography>
              <Typography variant="h5" sx={{ fontFamily: 'monospace', fontWeight: 700, color: currentColors.sageAccent }}>
                {confirmedBooking.totalAmount}
              </Typography>
            </Box>

            <Box sx={{ p: 2, borderRadius: '10px', backgroundColor: currentColors.inputBg, textAlign: 'center', mt: 1 }}>
              <Typography variant="caption" sx={{ color: currentColors.textMuted, fontSize: '0.72rem', letterSpacing: '0.04em' }}>
                STATUS: VERIFIED RESIDENCE PASS &bull; PRESENT AT CHECK-IN
              </Typography>
            </Box>
          </Box>
        )}
      </Dialog>

    </Box>
  );
}