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

import DiamondIcon from '@mui/icons-material/Diamond';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import CelebrationIcon from '@mui/icons-material/Celebration';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';

// 3 REALISTIC & ELEGANT PALATIAL BALLROOMS
const BALLROOMS = [
  {
    id: 'grand-regal',
    code: '01',
    name: 'The Grand Kohinoor Ballroom',
    capacityRange: 'Up to 500 Guests',
    area: '10,000 Sq. Ft. • Crystal Chandeliers',
    tagline: 'Grand Italian marble floor with private entrance, perfect for weddings and big receptions.',
    heroImage: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1600&q=85',
    baseRate: 65000, // Affordable base hall rent
    perGuestRate: 1500, // Balanced per plate catering
    specs: ['Private VIP Entry Gate', '40ft Stage with LED Screen', 'Separate Food & Buffet Hall', 'Full Acoustic Surround Sound'],
  },
  {
    id: 'alpine-terrace',
    code: '02',
    name: 'The Sovereign Open Terrace',
    capacityRange: 'Up to 300 Guests',
    area: '6,500 Sq. Ft. • Open Sky Deck',
    tagline: 'Open-air starlit garden deck with live fire pits and scenic mountain view.',
    heroImage: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1600&q=85',
    baseRate: 45000,
    perGuestRate: 1350,
    specs: ['Outdoor Fire Pit Seating', 'Live BBQ Counter Space', 'Open Sky Sunset Atmosphere', 'Soft Fairy Light Ambiance'],
  },
  {
    id: 'heritage-hall',
    code: '03',
    name: 'The Imperial Crown Chamber',
    capacityRange: 'Up to 120 Guests',
    area: '3,200 Sq. Ft. • Teakwood & Velvet',
    tagline: 'Intimate royal hall for family engagements, private cocktails, and corporate meetings.',
    heroImage: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1600&q=85',
    baseRate: 30000,
    perGuestRate: 1200,
    specs: ['Central Teak Dining Table', 'Built-in Audio & 4K Projector', 'Private Restroom & Lounge', 'Dedicated Butler Service'],
  },
];

// 4 DIRECT GUEST TIERS (NO SLIDER)
const GUEST_TIERS = [
  { label: 'Intimate Gathering', count: 50, note: 'Close family & friends' },
  { label: 'Classic Event', count: 150, note: 'Standard party & engagement' },
  { label: 'Grand Celebration', count: 300, note: 'Wedding or corporate gala' },
  { label: 'Mega Royal Reception', count: 500, note: 'Full hall festive banquet' },
];

// EVENT STYLING TYPES
const SEATING_ARRANGEMENTS = [
  { id: 'royal-banquet', title: 'Royal Maharaja Feast', desc: 'Long traditional dining setup with elegant table runners' },
  { id: 'round-cluster', title: 'Grand Gala Round-Tables', desc: 'Classic 8-seater circular tables with floral centerpieces' },
  { id: 'cocktail-lounge', title: 'Standing Cocktail & High-Tops', desc: 'High cocktail tables, comfy lounge sofas, and open dance floor' },
  { id: 'summit-theater', title: 'Theater Stage Seating', desc: 'Straight row seating facing the central presentation stage' },
];

export default function RoyalBanquetsSection({ isDarkMode = true }) {
  const [selectedBallroom, setSelectedBallroom] = useState(BALLROOMS[0]);
  const [selectedGuestTier, setSelectedGuestTier] = useState(GUEST_TIERS[1]); // Default 150 guests
  const [seatingStyle, setSeatingStyle] = useState(SEATING_ARRANGEMENTS[0]);
  const [eventType, setEventType] = useState('Royal Wedding / Reception');
  
  // Inquiry Form
  const [hostName, setHostName] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [eventDate, setEventDate] = useState('2026-11-20');
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  // Exact 2nd Image Slate Dark Palette (#1C1A24)
  const colors = {
    canvas: isDarkMode ? '#0B0A0F' : '#1C1A24',
    surfaceDeep: isDarkMode ? '#13111A' : '#252230',
    surfaceElevated: isDarkMode ? '#1D1A26' : '#2F2B3D',
    cardHover: isDarkMode ? '#242030' : '#373247',
    border: isDarkMode ? 'rgba(200, 176, 132, 0.22)' : 'rgba(200, 176, 132, 0.32)',
    gold: '#C8B084',
    sage: '#A1B79E',
    textPrimary: '#F6F4F8',
    textMuted: '#A6A0AD',
    inputBg: isDarkMode ? '#08070B' : '#14121B',
  };

  // Realistic Limited Price Calculation: Hall Rent + (Per Plate x Guest Count)
  const estimatedCost = selectedBallroom.baseRate + (selectedGuestTier.count * selectedBallroom.perGuestRate);

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    if (!hostName.trim() || !contactNumber.trim()) {
      alert('Please enter your Name and Contact details.');
      return;
    }

    setConfirmedBooking({
      refId: `BANQ-${Math.floor(10000 + Math.random() * 90000)}`,
      ballroom: selectedBallroom.name,
      guests: selectedGuestTier.count,
      style: seatingStyle.title,
      date: eventDate,
      cost: `₹${estimatedCost.toLocaleString('en-IN')}`,
      hostName,
      contact: contactNumber,
      eventType,
    });
  };

  return (
    <Box
      component="section"
      id="royal-banquets-section"
      sx={{
        backgroundColor: colors.canvas,
        color: colors.textPrimary,
        py: { xs: 8, md: 14 },
        position: 'relative',
        transition: 'background-color 0.4s ease',
      }}
    >
      <Container maxWidth="xl" sx={{ px: { xs: 2, sm: 3, md: 4 } }}>
        
        {/* =========================================================================
            HEADER TITLE & SUBTITLE
           ========================================================================= */}
        <Box
          sx={{
            textAlign: { xs: 'center', md: 'left' },
            mb: { xs: 5, md: 7 },
            pb: 3,
            borderBottom: `1px solid ${colors.border}`,
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            justifyContent: 'space-between',
            alignItems: { xs: 'center', md: 'flex-end' },
            gap: 2,
          }}
        >
          <Box sx={{ maxWidth: 820 }}>
            <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, mb: 1.2 }}>
              <DiamondIcon sx={{ fontSize: 16, color: colors.gold }} />
              <Typography variant="caption" sx={{ fontFamily: 'monospace', color: colors.gold, letterSpacing: '0.18em', fontWeight: 700 }}>
                IMPERIAL BANQUETS & OCCASIONS
              </Typography>
            </Box>

            <Typography
              variant="h2"
              sx={{
                fontFamily: '"Playfair Display", serif',
                fontWeight: 700,
                fontSize: { xs: '2.1rem', sm: '2.9rem', md: '3.6rem' },
                lineHeight: 1.15,
              }}
            >
              The Grand Ballrooms
            </Typography>

            <Typography variant="body1" sx={{ color: colors.sage, mt: 1, fontSize: '0.95rem' }}>
              • Choose a venue, pick your guest count, and plan your celebration with an upfront cost estimate.
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2, p: '8px 20px', borderRadius: '40px', border: `1px solid ${colors.border}`, backgroundColor: colors.surfaceDeep }}>
            <CelebrationIcon sx={{ fontSize: 16, color: colors.gold }} />
            <Typography variant="caption" sx={{ fontFamily: 'monospace', fontWeight: 700, color: colors.gold }}>
              RECEPTIONS • ENGAGEMENTS • GALAS
            </Typography>
          </Box>
        </Box>

        {/* =========================================================================
            PART 1: 3 VENUES SELECTION CARDS
           ========================================================================= */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
            gap: 3,
            mb: 6,
          }}
        >
          {BALLROOMS.map((hall) => {
            const isSelected = selectedBallroom.id === hall.id;

            return (
              <Box
                key={hall.id}
                onClick={() => setSelectedBallroom(hall)}
                sx={{
                  position: 'relative',
                  borderRadius: '22px',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  backgroundColor: colors.surfaceDeep,
                  border: `2px solid ${isSelected ? colors.gold : colors.border}`,
                  transition: 'all 0.3s ease',
                  boxShadow: isSelected ? '0 15px 45px rgba(200, 176, 132, 0.25)' : 'none',
                  transform: isSelected ? 'scale(1.02)' : 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  '&:hover': {
                    borderColor: colors.gold,
                    backgroundColor: colors.surfaceElevated,
                  },
                }}
              >
                {/* Photo */}
                <Box sx={{ position: 'relative', height: 210, overflow: 'hidden' }}>
                  <Box
                    component="img"
                    src={hall.heroImage}
                    alt={hall.name}
                    sx={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      filter: 'brightness(0.92)',
                    }}
                  />
                  <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(11,10,15,0.1) 0%, rgba(20,18,26,0.85) 100%)' }} />

                  <Box sx={{ position: 'absolute', top: 14, left: 14, p: '4px 12px', borderRadius: '6px', backgroundColor: 'rgba(11, 10, 15, 0.78)', backdropFilter: 'blur(6px)', border: `1px solid ${colors.border}` }}>
                    <Typography variant="caption" sx={{ fontFamily: 'monospace', color: colors.gold, fontWeight: 700 }}>
                      /{hall.code} • {hall.area}
                    </Typography>
                  </Box>
                </Box>

                {/* Details */}
                <Box sx={{ p: 3, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <Box>
                    <Typography variant="h5" sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, fontSize: '1.3rem', mb: 0.6, color: isSelected ? colors.gold : colors.textPrimary }}>
                      {hall.name}
                    </Typography>
                    <Typography variant="body2" sx={{ color: colors.textMuted, fontSize: '0.84rem', mb: 2 }}>
                      {hall.tagline}
                    </Typography>

                    {/* Features List */}
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.6, mb: 2 }}>
                      {hall.specs.map((spec, i) => (
                        <Box key={i} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Box sx={{ width: 5, height: 5, borderRadius: '50%', backgroundColor: colors.gold }} />
                          <Typography variant="caption" sx={{ color: colors.textPrimary, fontSize: '0.78rem' }}>
                            {spec}
                          </Typography>
                        </Box>
                      ))}
                    </Box>
                  </Box>

                  <Box sx={{ pt: 2, borderTop: `1px solid ${colors.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Box>
                      <Typography variant="caption" sx={{ color: colors.textMuted, display: 'block', fontSize: '0.7rem' }}>HALL RENT FROM</Typography>
                      <Typography sx={{ fontFamily: 'monospace', fontWeight: 700, color: colors.gold, fontSize: '0.95rem' }}>
                        ₹{hall.baseRate.toLocaleString('en-IN')}
                      </Typography>
                    </Box>

                    <Button
                      size="small"
                      sx={{
                        backgroundColor: isSelected ? colors.gold : 'transparent',
                        color: isSelected ? '#0B0A0F' : colors.gold,
                        border: `1px solid ${colors.gold}`,
                        fontWeight: 700,
                        fontSize: '0.72rem',
                        fontFamily: 'monospace',
                        borderRadius: '8px',
                        px: 1.6,
                        '&:hover': { backgroundColor: colors.gold, color: '#0B0A0F' },
                      }}
                    >
                      {isSelected ? 'SELECTED' : 'SELECT'}
                    </Button>
                  </Box>
                </Box>
              </Box>
            );
          })}
        </Box>

        {/* =========================================================================
            PART 2: GUEST SELECTOR CARDS & EVENT CONFIGURATOR (NO SLIDER)
           ========================================================================= */}
        <Box
          sx={{
            borderRadius: '24px',
            backgroundColor: colors.surfaceDeep,
            border: `1.5px solid ${colors.border}`,
            p: { xs: 3, sm: 4.5, md: 5.5 },
            boxShadow: '0 25px 80px rgba(0,0,0,0.6)',
          }}
        >
          <Box sx={{ mb: 4, textAlign: { xs: 'center', md: 'left' } }}>
            <Typography variant="caption" sx={{ fontFamily: 'monospace', color: colors.gold, fontWeight: 700, letterSpacing: '0.14em' }}>
              EVENT PLANNER // {selectedBallroom.name.toUpperCase()}
            </Typography>
            <Typography variant="h4" sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, fontSize: { xs: '1.5rem', md: '2.1rem' }, mt: 0.5 }}>
              Choose Guest Size & Get Estimate
            </Typography>
          </Box>

          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '1.2fr 1fr' }, gap: 4.5 }}>
            
            {/* Left Column: Guest Tiers & Seating Style */}
            <Box>
              
              {/* STEP 1: GUEST SIZE TIERS (BUTTON CARDS, NO LINE/SLIDER) */}
              <Typography variant="subtitle2" sx={{ fontFamily: 'monospace', color: colors.gold, fontWeight: 700, mb: 1.2 }}>
                1. SELECT EXPECTED GUESTS:
              </Typography>

              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', sm: 'repeat(4, 1fr)' }, gap: 1.5, mb: 4 }}>
                {GUEST_TIERS.map((tier) => {
                  const isPicked = selectedGuestTier.count === tier.count;

                  return (
                    <Box
                      key={tier.count}
                      onClick={() => setSelectedGuestTier(tier)}
                      sx={{
                        p: 1.8,
                        borderRadius: '14px',
                        cursor: 'pointer',
                        textAlign: 'center',
                        backgroundColor: isPicked ? colors.surfaceElevated : colors.inputBg,
                        border: `2px solid ${isPicked ? colors.gold : colors.border}`,
                        transition: 'all 0.2s ease',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        gap: 0.4,
                        '&:hover': { borderColor: colors.gold },
                      }}
                    >
                      <PeopleAltIcon sx={{ fontSize: 20, color: isPicked ? colors.gold : colors.textMuted, mx: 'auto' }} />
                      <Typography sx={{ fontFamily: 'monospace', fontWeight: 700, fontSize: '1.1rem', color: isPicked ? colors.gold : colors.textPrimary }}>
                        {tier.count}
                      </Typography>
                      <Typography variant="caption" sx={{ color: isPicked ? colors.textPrimary : colors.textMuted, fontSize: '0.72rem', lineHeight: 1.1 }}>
                        {tier.label}
                      </Typography>
                    </Box>
                  );
                })}
              </Box>

              {/* STEP 2: EVENT OCCASION */}
              <Typography variant="subtitle2" sx={{ fontFamily: 'monospace', color: colors.gold, fontWeight: 700, mb: 1 }}>
                2. SELECT OCCASION TYPE:
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 4 }}>
                {['Royal Wedding / Reception', 'Family Engagement / Sangeet', 'Corporate Annual Gala', 'Private Birthday Soirée'].map((type) => (
                  <Box
                    key={type}
                    onClick={() => setEventType(type)}
                    sx={{
                      py: 0.9,
                      px: 1.8,
                      borderRadius: '10px',
                      cursor: 'pointer',
                      backgroundColor: eventType === type ? colors.surfaceElevated : colors.inputBg,
                      border: `1.5px solid ${eventType === type ? colors.gold : colors.border}`,
                      color: eventType === type ? colors.gold : colors.textPrimary,
                      fontSize: '0.82rem',
                      fontWeight: 600,
                      transition: 'all 0.2s ease',
                      '&:hover': { borderColor: colors.gold },
                    }}
                  >
                    {type}
                  </Box>
                ))}
              </Box>

              {/* STEP 3: SEATING STYLE */}
              <Typography variant="subtitle2" sx={{ fontFamily: 'monospace', color: colors.gold, fontWeight: 700, mb: 1.2 }}>
                3. SEATING ARRANGEMENT:
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.2 }}>
                {SEATING_ARRANGEMENTS.map((style) => (
                  <Box
                    key={style.id}
                    onClick={() => setSeatingStyle(style)}
                    sx={{
                      p: 1.6,
                      borderRadius: '12px',
                      cursor: 'pointer',
                      backgroundColor: seatingStyle.id === style.id ? colors.surfaceElevated : colors.inputBg,
                      border: `1.5px solid ${seatingStyle.id === style.id ? colors.gold : colors.border}`,
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      transition: 'all 0.2s ease',
                      '&:hover': { borderColor: colors.gold },
                    }}
                  >
                    <Box>
                      <Typography variant="subtitle2" sx={{ fontWeight: 700, color: colors.textPrimary, fontSize: '0.9rem' }}>
                        {style.title}
                      </Typography>
                      <Typography variant="body2" sx={{ color: colors.textMuted, fontSize: '0.78rem' }}>
                        {style.desc}
                      </Typography>
                    </Box>
                    <ArrowForwardIcon sx={{ fontSize: 18, color: seatingStyle.id === style.id ? colors.gold : colors.textMuted }} />
                  </Box>
                ))}
              </Box>
            </Box>

            {/* Right Column: Controlled Realistic Quotation & Inquiry */}
            <Box
              sx={{
                p: { xs: 2.8, sm: 3.5 },
                borderRadius: '18px',
                backgroundColor: colors.surfaceElevated,
                border: `1.5px solid ${colors.border}`,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}>
                  <Typography variant="caption" sx={{ fontFamily: 'monospace', color: colors.gold, fontWeight: 700 }}>
                    ESTIMATED BUDGET
                  </Typography>
                  <Typography variant="caption" sx={{ color: colors.sage, fontWeight: 700 }}>
                    INCLUDES FOOD & VENUE
                  </Typography>
                </Box>

                {/* Clear, realistic total estimate */}
                <Typography variant="h3" sx={{ fontFamily: 'monospace', fontWeight: 700, color: colors.gold, mb: 0.5, fontSize: { xs: '1.9rem', sm: '2.4rem' } }}>
                  ₹{estimatedCost.toLocaleString('en-IN')}
                </Typography>
                <Typography variant="caption" sx={{ color: colors.textMuted, display: 'block', mb: 2.5 }}>
                  (Includes Hall Rent: ₹{selectedBallroom.baseRate.toLocaleString('en-IN')} + Food Catering for {selectedGuestTier.count} Guests @ ₹{selectedBallroom.perGuestRate}/plate)
                </Typography>

                <Divider sx={{ borderColor: colors.border, mb: 2.5 }} />

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.8, mb: 3 }}>
                  <Typography variant="body2" sx={{ fontSize: '0.84rem' }}>
                    <strong>Venue:</strong> {selectedBallroom.name}
                  </Typography>
                  <Typography variant="body2" sx={{ fontSize: '0.84rem' }}>
                    <strong>Guest Count:</strong> {selectedGuestTier.count} Persons ({selectedGuestTier.label})
                  </Typography>
                  <Typography variant="body2" sx={{ fontSize: '0.84rem' }}>
                    <strong>Style:</strong> {seatingStyle.title}
                  </Typography>
                  <Typography variant="body2" sx={{ fontSize: '0.84rem' }}>
                    <strong>Occasion:</strong> {eventType}
                  </Typography>
                </Box>
              </Box>

              {/* Inquiry Form */}
              <Box component="form" onSubmit={handleInquirySubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <TextField
                  required
                  fullWidth
                  label="Host / Family Name"

                  value={hostName}
                  onChange={(e) => setHostName(e.target.value)}
                  InputLabelProps={{
                    shrink: true,
                    sx: { color: `${colors.gold} !important`, fontWeight: 700, fontSize: '0.85rem' },
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      backgroundColor: colors.inputBg,
                      borderRadius: '10px',
                      '& fieldset': { borderColor: colors.border },
                      '&:hover fieldset': { borderColor: colors.gold },
                      '&.Mui-focused fieldset': { borderColor: colors.gold },
                    },
                    '& .MuiInputBase-input': { color: `${colors.textPrimary} !important`, fontSize: '0.88rem' },
                  }}
                />

                <Box sx={{ display: 'flex', gap: 1.5, flexDirection: { xs: 'column', sm: 'row' } }}>
                  <TextField
                    required
                    fullWidth
                    label="Phone Number"
                    value={contactNumber}
                    onChange={(e) => setContactNumber(e.target.value)}
                    InputLabelProps={{
                      shrink: true,
                      sx: { color: `${colors.gold} !important`, fontWeight: 700, fontSize: '0.85rem' },
                    }}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        backgroundColor: colors.inputBg,
                        borderRadius: '10px',
                        '& fieldset': { borderColor: colors.border },
                        '&:hover fieldset': { borderColor: colors.gold },
                        '&.Mui-focused fieldset': { borderColor: colors.gold },
                      },
                      '& .MuiInputBase-input': { color: `${colors.textPrimary} !important`, fontSize: '0.88rem' },
                    }}
                  />

                  <TextField
                    type="date"
                    label="Planned Date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    InputLabelProps={{
                      shrink: true,
                      sx: { color: `${colors.gold} !important`, fontWeight: 700, fontSize: '0.85rem' },
                    }}
                    sx={{
                      width: { xs: '100%', sm: 170 },
                      '& .MuiOutlinedInput-root': {
                        backgroundColor: colors.inputBg,
                        borderRadius: '10px',
                        '& fieldset': { borderColor: colors.border },
                        '&:hover fieldset': { borderColor: colors.gold },
                        '&.Mui-focused fieldset': { borderColor: colors.gold },
                      },
                      '& .MuiInputBase-input': { color: `${colors.textPrimary} !important`, colorScheme: 'dark', fontSize: '0.88rem' },
                    }}
                  />
                </Box>

                <Button
                  type="submit"
                  variant="contained"
                  endIcon={<ArrowForwardIcon />}
                  sx={{
                    backgroundColor: colors.gold,
                    color: '#0B0A0F',
                    fontWeight: 700,
                    fontFamily: 'monospace',
                    fontSize: '0.84rem',
                    py: 1.3,
                    borderRadius: '10px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    mt: 0.5,
                    '&:hover': { backgroundColor: colors.sage },
                  }}
                >
                  Request Royal Banquet Booking
                </Button>
              </Box>

            </Box>

          </Box>
        </Box>

      </Container>

      {/* =========================================================================
          CONFIRMATION DIGITAL RESERVATION PASS
         ========================================================================= */}
      <Dialog
        open={Boolean(confirmedBooking)}
        onClose={() => setConfirmedBooking(null)}
        BackdropProps={{ sx: { backgroundColor: 'rgba(0, 0, 0, 0.9)', backdropFilter: 'blur(10px)' } }}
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
          Banquet Inquiry Received
        </Typography>

        <Typography variant="body2" sx={{ color: colors.textMuted, fontSize: '0.85rem', mb: 3 }}>
          Our Banquet Manager will contact you shortly to finalize your date and menu tasting.
        </Typography>

        {confirmedBooking && (
          <Box sx={{ p: 2, borderRadius: '12px', backgroundColor: colors.inputBg, border: `1px solid ${colors.border}`, mb: 3, textAlign: 'left' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="caption" sx={{ color: colors.textMuted }}>INQUIRY REF</Typography>
              <Typography variant="caption" sx={{ fontFamily: 'monospace', fontWeight: 700, color: colors.gold }}>
                {confirmedBooking.refId}
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ fontSize: '0.85rem', mb: 0.3 }}>
              <strong>Venue:</strong> {confirmedBooking.ballroom}
            </Typography>
            <Typography variant="body2" sx={{ fontSize: '0.85rem', mb: 0.3 }}>
              <strong>Occasion:</strong> {confirmedBooking.eventType}
            </Typography>
            <Typography variant="body2" sx={{ fontSize: '0.85rem', mb: 0.3 }}>
              <strong>Guests:</strong> {confirmedBooking.guests} Persons ({confirmedBooking.style})
            </Typography>
            <Typography variant="body2" sx={{ fontSize: '0.85rem', mb: 0.3 }}>
              <strong>Date:</strong> {confirmedBooking.date}
            </Typography>
            <Typography variant="body2" sx={{ fontSize: '0.85rem', mb: 1 }}>
              <strong>Host:</strong> {confirmedBooking.hostName} ({confirmedBooking.contact})
            </Typography>

            <Divider sx={{ borderColor: colors.border, my: 1 }} />
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="caption" sx={{ fontWeight: 700 }}>Estimated Package</Typography>
              <Typography variant="subtitle1" sx={{ fontFamily: 'monospace', fontWeight: 700, color: colors.gold }}>
                {confirmedBooking.cost}
              </Typography>
            </Box>
          </Box>
        )}

        <Button
          fullWidth
          variant="contained"
          onClick={() => setConfirmedBooking(null)}
          sx={{
            backgroundColor: colors.gold,
            color: '#0B0A0F',
            fontWeight: 700,
            py: 1.2,
            borderRadius: '8px',
            textTransform: 'uppercase',
            fontFamily: 'monospace',
            '&:hover': { backgroundColor: colors.sage },
          }}
        >
          Close & Return
        </Button>
      </Dialog>

    </Box>
  );
}