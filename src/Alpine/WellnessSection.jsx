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

import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';

// 5 SERVICES WITH TOTALLY UNIQUE CUSTOM QUESTIONS
const RESIDENCE_SERVICES = [
  {
    id: 'spa',
    code: '01',
    name: 'Luxury Spa & Body Massage',
    shortTitle: 'Spa & Massage',
    location: 'Ground Floor • Open 07:00 AM to 10:00 PM',
    tagline: 'Relax your body with natural warm oil massage, hot stone therapy, and private jacuzzi bath.',
    heroImage: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1600&q=85',
    whyLeaveSuite: 'Feeling tired from your journey? Come enjoy a warm herbal massage and hot jacuzzi bath to refresh your body.',

    questions: [
      {
        stepTitle: 'TREATMENT TYPE',
        question: 'Which body treatment do you want?',
        options: [
          { title: 'Full Body Deep Tissue Massage (60 Mins)', note: 'Relieves chronic muscle stiffness and stress', price: 2500 },
          { title: 'Volcanic Hot Stone Therapy (75 Mins)', note: 'Warm riverbed stones for deep spinal relaxation', price: 2800 },
          { title: 'Private Hot Jacuzzi Tub Bath (45 Mins)', note: 'Warm mineral hydrotherapy with private cabana', price: 3000 },
        ],
      },
      {
        stepTitle: 'MASSAGE OIL & HERBS',
        question: 'Which natural oil flavor do you prefer?',
        options: [
          { title: 'Alpine Pine & Arnica Oil', note: 'Earthy scent that deeply relaxes muscle pain' },
          { title: 'Soothing French Lavender Oil', note: 'Calming floral fragrance for peaceful sleep' },
          { title: 'Cool Eucalyptus & Mint Extract', note: 'Clears breathing and refreshes head tension' },
        ],
      },
      {
        stepTitle: 'MASSAGE PRESSURE',
        question: 'What level of hand pressure do you like?',
        options: [
          { title: 'Soft & Gentle Pressure', note: 'Smooth light strokes for mild relaxation' },
          { title: 'Medium Balanced Pressure', note: 'Standard comfortable tension release' },
          { title: 'Firm & Deep Acupressure', note: 'Strong focused pressure on knots and tightness' },
        ],
      },
      {
        stepTitle: 'POST-SPA RELAXATION',
        question: 'What complimentary perk would you like ready?',
        options: [
          { title: 'Warm Cashmere Bathrobe & Slippers', note: 'Kept heated and ready for your post-massage comfort' },
          { title: 'Hot Ginger Honey & Saffron Tea', note: 'Freshly brewed and served tableside after massage' },
          { title: 'Private Cedarwood Herbal Steam Room (15 Mins)', note: 'Warm steam session to open skin pores' },
        ],
      },
    ],
  },
  {
    id: 'work',
    code: '02',
    name: 'Work Hub & Meeting Space',
    shortTitle: 'Laptop Hub',
    location: 'Second Floor • Open 24/7 for Guests',
    tagline: 'Fast fiber Wi-Fi, private quiet calling cabins, and unlimited fresh coffee.',
    heroImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=85',
    whyLeaveSuite: 'Need to get work done? Work comfortably with fast internet, big monitors, and free hot coffee.',

    questions: [
      {
        stepTitle: 'DESK & SEATING TYPE',
        question: 'Where would you like to sit and work?',
        options: [
          { title: 'Solo Soundproof Calling Pod (Full Day Pass)', note: '22 dB whisper quiet glass pod for confidential calls', price: 800 },
          { title: 'Panoramic Mountain Window Desk (Full Day Pass)', note: 'Sunlit ergonomic desk with Herman Miller chair', price: 1000 },
          { title: 'Private 4-Seat Team Meeting Room (2 Hours)', note: 'Enclosed conference room with 4K display screen', price: 1500 },
        ],
      },
      {
        stepTitle: 'SCREEN & HARDWARE SETUP',
        question: 'What monitor setup do you need?',
        options: [
          { title: 'Dual 4K ProArt Monitors with 100W USB-C', note: 'Color-calibrated displays for multi-window focus' },
          { title: 'Single Ultrawide 34-Inch Curved Monitor', note: 'Seamless wide viewing with integrated dock' },
          { title: 'Laptop Stand with External Mechanical Keyboard & Mouse', note: 'Comfortable ergonomic wrist posture kit' },
        ],
      },
      {
        stepTitle: 'AUDIO & CALLING GEAR',
        question: 'Do you need calling equipment?',
        options: [
          { title: 'Active Noise-Canceling Wireless Studio Headphones', note: 'Blocks out room noise for deep concentration' },
          { title: 'Condenser Studio Microphone & Ring Light', note: 'Broadcast quality audio and video for important Zoom calls' },
          { title: 'Standard Silent Calling (No Extra Gear Needed)', note: 'Basic private audio environment' },
        ],
      },
      {
        stepTitle: 'BARISTA COFFEE PASS',
        question: 'Which coffee roast should we keep ready?',
        options: [
          { title: 'Fresh Single-Origin Pour-Over Coffee', note: 'Light roast Ethiopian coffee with floral notes' },
          { title: 'Double Shot Espresso with Warm Almond Cookie', note: 'Strong dark roast brew for high energy' },
          { title: 'Hot Ginger Cardamom Milk Chai & Cookies', note: 'Traditional spiced masala tea served hot' },
        ],
      },
    ],
  },
  {
    id: 'arcade',
    code: '03',
    name: 'Game Zone & VR Racing',
    shortTitle: 'Game Zone',
    location: 'Ground Floor • Open 09:00 AM to 01:00 AM',
    tagline: 'Moving car racing simulators, PS5 consoles, pool table, and arcade games.',
    heroImage: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1600&q=85',
    whyLeaveSuite: 'Have fun with friends and family on real moving racing seats, PS5 games, and pool tables.',

    questions: [
      {
        stepTitle: 'GAMING ARENA',
        question: 'What do you want to play?',
        options: [
          { title: 'Formula-1 Hydraulic Motion Racing Rig (45 Mins)', note: 'Real moving cockpit with active force feedback steering', price: 1500 },
          { title: 'Private 77" 4K OLED PS5 Couch Arena (1 Hour)', note: 'Latest console titles with surround sound audio', price: 1000 },
          { title: 'Italian Slate Championship Billiard Table (1 Hour)', note: 'Full-size 8-ball and snooker table with matched cues', price: 750 },
        ],
      },
      {
        stepTitle: 'GAME SELECTION',
        question: 'Which game or racing track do you prefer?',
        options: [
          { title: 'Monaco GP Street Circuit (F1 2026)', note: 'Tight street turns and high-speed simulation' },
          { title: 'EA Sports FC Football Cup Multiplayer', note: 'Exciting 1v1 or co-op multiplayer matches' },
          { title: 'Gran Turismo 7 Mountain Highway Tour', note: 'Supercar cruising through scenic mountain pass' },
        ],
      },
      {
        stepTitle: 'CONTROLLER & GEAR',
        question: 'What controller setup do you prefer?',
        options: [
          { title: 'Dual Wireless PS5 Controllers with Charging Dock', note: 'Haptic feedback controllers ready for 2 players' },
          { title: 'Pro Wheel & Pedals with VR Headset', note: 'Complete virtual reality driving immersion' },
          { title: 'Standard Ashwood Billiards Cues & Aramith Balls', note: 'Championship grade cues with custom chalk' },
        ],
      },
      {
        stepTitle: 'GAMER REFRESHMENTS',
        question: 'What snacks and drinks would you like?',
        options: [
          { title: 'Unlimited Craft Soda & Fountain Lemonade', note: 'Chilled refillable craft soda cup' },
          { title: 'Crunchy Seasoned Potato Crisps & Roasted Almonds', note: 'Fresh snack bowl served at your table' },
          { title: 'Chilled Nitro Cold Brew Coffee Can', note: 'Smooth energizing coffee over hand-carved ice' },
        ],
      },
    ],
  },
  {
    id: 'library',
    code: '04',
    name: 'Heritage Reading Library',
    shortTitle: 'Quiet Library',
    location: 'Third Floor • Open 07:00 AM to 12:00 Midnight',
    tagline: 'Peaceful reading room with real fireplace, bestselling books, and hot tea.',
    heroImage: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1600&q=85',
    whyLeaveSuite: 'Enjoy complete peace. Sit by a warm fireplace with a good book and freshly brewed tea.',

    questions: [
      {
        stepTitle: 'READING CORNER',
        question: 'Where would you like to sit and read?',
        options: [
          { title: 'Beside the Stone Wood-Burning Fireplace (2 Hours)', note: 'Deep leather wingback armchair right next to the cedar hearth', price: 600 },
          { title: 'Private Timber Partitioned Study Booth (Full Day)', note: 'Silent acoustic cubicle with focused warm reading lamp', price: 750 },
          { title: 'Borrow Curated Books Directly to Suite Bed', note: 'White-glove book delivery service to your room', price: 500 },
        ],
      },
      {
        stepTitle: 'BOOK GENRE',
        question: 'Which book collection interest you today?',
        options: [
          { title: 'Rare Architecture & World Art Folios', note: 'Large hardcover collector volumes and illustrations' },
          { title: 'Bestselling International Fiction & Mystery', note: 'Award-winning novels and captivating stories' },
          { title: 'Mountain History & Botanical Photography', note: 'Heritage alpine guides and natural history books' },
        ],
      },
      {
        stepTitle: 'READING COMFORT',
        question: 'What reading accessories would you like ready?',
        options: [
          { title: 'Pure Alpaca Wool Soft Lap Blanket', note: 'Warm cozy blanket placed on your chair' },
          { title: 'Wooden Hands-Free Book & Tablet Stand', note: 'Ergonomic neck relief reading stand' },
          { title: 'Vintage 1950s Mechanical Typewriter Kit', note: 'Restored typewriter with cotton rag paper for writing' },
        ],
      },
      {
        stepTitle: 'TABLESIDE TEA SERVICE',
        question: 'Which freshly brewed tea would you prefer?',
        options: [
          { title: 'Imperial First-Flush Darjeeling Leaf Tea', note: 'Delicate floral tea served with spiced butter cookies' },
          { title: 'Kashmiri Saffron & Slivered Almond Kahwa', note: 'Traditional comforting warm spiced green tea' },
          { title: 'Chamomile & Mountain Flower Calming Brew', note: 'Caffeine-free soothing infusion for peace' },
        ],
      },
    ],
  },
  {
    id: 'kids',
    code: '05',
    name: 'Kids Fun & Playing Area',
    shortTitle: 'Kids Park',
    location: 'First Floor • Open 08:00 AM to 08:30 PM',
    tagline: 'Safe soft play zone, wooden slides, ball pool, and fun clay painting classes.',
    heroImage: 'https://images.unsplash.com/photo-1566454544259-f4b94c3d758c?auto=format&fit=crop&w=1600&q=85',
    whyLeaveSuite: 'Let your kids have fun climbing, sliding, and painting under the care of our friendly trained staff.',

    questions: [
      {
        stepTitle: 'PLAY ACTIVITY',
        question: 'What activity would your child enjoy?',
        options: [
          { title: 'Indoor Cedar Obstacle Park & Ball Pit (2 Hours)', note: 'Safe foam play zone with rope bridges and slide towers', price: 650 },
          { title: 'Guided Ceramic Pottery & Painting Studio (1 Hour)', note: 'Hands-on pottery wheel class with take-home painted mug', price: 950 },
          { title: 'Dedicated 1-on-1 Certified Personal Babysitter (2 Hours)', note: 'Trained attendant with live video feed on your room TV', price: 1800 },
        ],
      },
      {
        stepTitle: 'AGE GROUP',
        question: 'What is your child’s age range?',
        options: [
          { title: 'Toddler (2 to 4 Years)', note: 'Gentle soft-floor play with sensory toys' },
          { title: 'Young Child (5 to 8 Years)', note: 'Active climbing obstacles, slides and puzzle games' },
          { title: 'Junior (9 to 12 Years)', note: 'Pottery wheel, board games and cinema screening' },
        ],
      },
      {
        stepTitle: 'SUPERVISION & MONITORING',
        question: 'What level of supervision do you prefer?',
        options: [
          { title: 'Encrypted Live Room TV Camera Stream', note: 'Watch your child playing safely from your bedroom TV' },
          { title: 'Small Group Attendant Supervision', note: 'Trained group leader guiding games and activities' },
          { title: 'Parents Accompanying Free Pass', note: 'Parents can sit and watch from the lounge area' },
        ],
      },
      {
        stepTitle: 'KIDS HEALTHY SNACKS',
        question: 'What healthy snack box should we serve?',
        options: [
          { title: 'Fresh Alpine Fruit Skewers with Wild Honey', note: 'Crisp apples, sweet bananas, and berries' },
          { title: 'Cold-Pressed Sweet Apple & Carrot Juice', note: '100% natural juice with no artificial sugar' },
          { title: 'Warm Chocolate Chip Oatmeal Cookie & Milk', note: 'Freshly baked soft cookies with warm milk' },
        ],
      },
    ],
  },
];

export default function WellnessSection({ isDarkMode = true }) {
  const [activeServiceId, setActiveServiceId] = useState(null);
  const [hoveredIndex, setHoveredIndex] = useState(0);

  // Sub-Step: 1 to 4 (The 4 Custom Questions) & 5 (Confirmation Pass)
  const [subStep, setSubStep] = useState(1);

  // Array storing chosen answers for questions [0, 1, 2, 3]
  const [answers, setAnswers] = useState([null, null, null, null]);

  // Form Inputs
  const [suiteNo, setSuiteNo] = useState('');
  const [guestName, setGuestName] = useState('');
  const [slotTime, setSlotTime] = useState('16:00');
  const [confirmedPass, setConfirmedPass] = useState(null);

  // Exact Luxury Palette matching your 2nd image across the full website
  const colors = {
    // Canvas: Exact Deep Charcoal Plum Slate from Image 2
    canvas: isDarkMode ? '#0B0A0F' : '#1C1A24', // 👈 2nd image no dark slate color

    // Surface Deep: Cards & Panels Surface
    surfaceDeep: isDarkMode ? '#13111A' : '#252230',

    // Surface Elevated: Active/Hover Blocks & Pills
    surfaceElevated: isDarkMode ? '#1D1A26' : '#2F2B3D',

    // Card Hover State
    cardHover: isDarkMode ? '#242030' : '#373247',

    // Border: Muted Champagne Gold
    border: isDarkMode ? 'rgba(200, 176, 132, 0.22)' : 'rgba(200, 176, 132, 0.32)',

    // Primary Accents
    gold: '#C8B084',
    sage: '#A1B79E',

    // Typography: Bright Ivory / Clean White
    textPrimary: '#F6F4F8',
    textMuted: '#A6A0AD',

    // Inputs Background (Never White)
    inputBg: isDarkMode ? '#08070B' : '#14121B',

    // Runway Backdrop Pills & Bottom Strip
    pillBg: 'rgba(28, 26, 36, 0.85)',
    stripBg: 'rgba(28, 26, 36, 0.92)',
    shadow: '0 25px 70px rgba(0, 0, 0, 0.65)',
  };

  const currentService = RESIDENCE_SERVICES.find((s) => s.id === activeServiceId);

  const handleOpenService = (service) => {
    setActiveServiceId(service.id);
    setAnswers([
      service.questions[0].options[0],
      service.questions[1].options[0],
      service.questions[2].options[0],
      service.questions[3].options[0],
    ]);
    setSubStep(1);
  };

  const handleSelectOption = (questionIndex, option) => {
    const updated = [...answers];
    updated[questionIndex] = option;
    setAnswers(updated);
    setSubStep((prev) => prev + 1);
  };

  const handleBooking = (e) => {
    e.preventDefault();
    if (!suiteNo.trim() || !guestName.trim()) {
      alert('Please enter your Room Number and Name.');
      return;
    }

    setConfirmedPass({
      token: `PASS-${Math.floor(1000 + Math.random() * 9000)}-APX`,
      serviceName: currentService.name,
      answers: currentService.questions.map((q, idx) => ({
        questionTitle: q.stepTitle,
        answerTitle: answers[idx]?.title || '',
      })),
      price: `₹${(answers[0]?.price || 0).toLocaleString('en-IN')}`,
      suiteNo,
      guestName,
      time: slotTime,
    });
  };

  const resetToHome = () => {
    setActiveServiceId(null);
    setSubStep(1);
    setConfirmedPass(null);
  };

  return (
    <Box
      component="section"
      id="hotel-amenities-section"
      sx={{
        backgroundColor: colors.canvas,
        color: colors.textPrimary,
        py: { xs: 6, sm: 8, md: 14 },
        position: 'relative',
        transition: 'all 0.35s ease',
        minHeight: '88vh',
      }}
    >
      <Container maxWidth="xl" sx={{ px: { xs: 2, sm: 3, md: 4 } }}>

        {/* =========================================================================
            STAGE 1: THE CLEAN BRIGHT IMAGE RUNWAY (HERO SECTION)
           ========================================================================= */}
        {!activeServiceId ? (
          <Box sx={{ animation: 'fadeIn 0.45s ease', '@keyframes fadeIn': { from: { opacity: 0 }, to: { opacity: 1 } } }}>

            <Box
              sx={{
                textAlign: { xs: 'center', md: 'left' },
                mb: { xs: 4, md: 6 },
                pb: 3,
                borderBottom: `1px solid ${colors.border}`,
                display: 'flex',
                flexDirection: { xs: 'column', md: 'row' },
                justifyContent: 'space-between',
                alignItems: { xs: 'center', md: 'flex-end' },
                gap: 2,
              }}
            >
              <Box sx={{ maxWidth: 780 }}>
                <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, mb: 1.2 }}>
                  <AutoAwesomeIcon sx={{ fontSize: 16, color: colors.gold }} />
                  <Typography variant="caption" sx={{ fontFamily: 'monospace', color: colors.gold, letterSpacing: { xs: '0.12em', sm: '0.2em' }, fontWeight: 700 }}>
                    HOTEL GUEST SERVICES & AMENITIES
                  </Typography>
                </Box>

                <Typography
                  variant="h2"
                  sx={{
                    fontFamily: '"Playfair Display", serif',
                    fontWeight: 700,
                    fontSize: { xs: '1.9rem', sm: '2.6rem', md: '3.5rem' },
                    lineHeight: 1.15,
                  }}
                >
                  Enjoy Outside Your Room
                </Typography>

                <Typography variant="body1" sx={{ color: colors.sage, mt: 1, fontSize: { xs: '0.85rem', sm: '0.94rem' } }}>
                  • Hover on any service to see the preview. Click to customize your specific questions and book.
                </Typography>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2, p: '8px 18px', borderRadius: '40px', border: `1px solid ${colors.border}`, backgroundColor: colors.surfaceDeep }}>
                <Box sx={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: colors.sage, boxShadow: `0 0 8px ${colors.sage}` }} />
                <Typography variant="caption" sx={{ fontFamily: 'monospace', fontWeight: 700, color: colors.gold }}>
                  5 POPULAR SERVICES OPEN TODAY
                </Typography>
              </Box>
            </Box>

            {/* FULL-WIDTH INTERACTIVE HORIZONTAL RUNWAY */}
            <Box
              sx={{
                position: 'relative',
                borderRadius: { xs: '18px', md: '24px' },
                overflow: 'hidden',
                border: `1.5px solid ${colors.border}`,
                minHeight: { xs: 460, sm: 500, md: 560 },
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: colors.shadow,
              }}
            >
              <Box
                component="img"
                key={RESIDENCE_SERVICES[hoveredIndex].id}
                src={RESIDENCE_SERVICES[hoveredIndex].heroImage}
                alt={RESIDENCE_SERVICES[hoveredIndex].name}
                sx={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  filter: isDarkMode ? 'brightness(0.9) contrast(1.04)' : 'brightness(0.96) contrast(1.02)',
                  transition: 'opacity 0.4s ease',
                  animation: 'zoomIn 0.6s ease',
                  '@keyframes zoomIn': { from: { opacity: 0.6, transform: 'scale(1.02)' }, to: { opacity: 1, transform: 'scale(1)' } },
                }}
              />
              <Box sx={{ position: 'absolute', inset: 0, background: isDarkMode ? 'linear-gradient(180deg, rgba(11,10,15,0.3) 0%, rgba(11,10,15,0.05) 50%, rgba(11,10,15,0.85) 95%)' : 'linear-gradient(180deg, rgba(249,248,246,0.3) 0%, rgba(249,248,246,0.02) 45%, rgba(43,37,32,0.88) 95%)' }} />

              <Box sx={{ position: 'relative', zIndex: 2, p: { xs: 2.5, sm: 3.5, md: 4.5 } }}>
                <Box sx={{ display: 'inline-block', p: '6px 14px', borderRadius: '8px', backgroundColor: colors.pillBg, backdropFilter: 'blur(8px)', border: `1px solid ${colors.border}`, mb: 1.5 }}>
                  <Typography variant="caption" sx={{ fontFamily: 'monospace', color: colors.gold, fontWeight: 700, letterSpacing: '0.1em' }}>
                    {RESIDENCE_SERVICES[hoveredIndex].location.toUpperCase()}
                  </Typography>
                </Box>

                <Typography variant="h3" sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, fontSize: { xs: '1.6rem', sm: '2.1rem', md: '2.6rem' }, color: '#FFFFFF', textShadow: '0 2px 14px rgba(0,0,0,0.85)', mb: 1 }}>
                  {RESIDENCE_SERVICES[hoveredIndex].name}
                </Typography>
                <Typography variant="body2" sx={{ color: '#F0EDF5', maxWidth: 740, fontSize: { xs: '0.84rem', sm: '0.94rem' }, textShadow: '0 1px 8px rgba(0,0,0,0.9)' }}>
                  "{RESIDENCE_SERVICES[hoveredIndex].whyLeaveSuite}"
                </Typography>
              </Box>

              {/* Bottom Responsive Runway (Desktop: Strip, Mobile: 2-Col Grid) */}
              <Box
                sx={{
                  position: 'relative',
                  zIndex: 2,
                  borderTop: `1px solid ${colors.border}`,
                  backgroundColor: colors.stripBg,
                  backdropFilter: 'blur(16px)',
                  display: 'grid',
                  gridTemplateColumns: {
                    xs: 'repeat(2, 1fr)',
                    md: 'repeat(5, 1fr)',
                  },
                }}
              >
                {RESIDENCE_SERVICES.map((item, idx) => {
                  const isHovered = hoveredIndex === idx;
                  const isLastOddOnMobile = idx === RESIDENCE_SERVICES.length - 1;

                  return (
                    <Box
                      key={item.id}
                      onMouseEnter={() => setHoveredIndex(idx)}
                      onClick={() => handleOpenService(item)}
                      sx={{
                        py: { xs: 2, sm: 2.4, md: 2.8 },
                        px: { xs: 2, sm: 2.4, md: 2.8 },
                        cursor: 'pointer',
                        gridColumn: {
                          xs: isLastOddOnMobile ? 'span 2' : 'span 1',
                          md: 'auto',
                        },
                        borderRight: {
                          xs: idx % 2 === 0 ? `1px solid ${colors.border}` : 'none',
                          md: idx !== RESIDENCE_SERVICES.length - 1 ? `1px solid ${colors.border}` : 'none',
                        },
                        borderBottom: {
                          xs: idx < 4 ? `1px solid ${colors.border}` : 'none',
                          md: 'none',
                        },
                        borderTop: isHovered ? `3.5px solid ${colors.gold}` : '3.5px solid transparent',
                        backgroundColor: isHovered
                          ? (isDarkMode ? 'rgba(200, 176, 132, 0.12)' : 'rgba(166, 138, 86, 0.12)')
                          : 'transparent',
                        transition: 'all 0.25s ease',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        gap: 1.2,
                        '&:hover': {
                          '& .runway-arrow': { transform: 'translateX(4px)', color: colors.gold },
                        },
                      }}
                    >
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Typography sx={{ fontFamily: 'monospace', fontSize: { xs: '0.8rem', md: '0.85rem' }, fontWeight: 700, color: isHovered ? colors.gold : colors.textMuted }}>
                          /{item.code}
                        </Typography>
                        <ArrowForwardIcon className="runway-arrow" sx={{ fontSize: 16, color: colors.textMuted, transition: 'transform 0.2s ease' }} />
                      </Box>

                      <Box>
                        <Typography variant="subtitle1" sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, fontSize: { xs: '0.92rem', sm: '1rem', md: '1.05rem' }, color: isHovered ? colors.textPrimary : colors.textMuted, lineHeight: 1.3 }}>
                          {item.shortTitle}
                        </Typography>
                        <Typography variant="caption" sx={{ fontFamily: 'monospace', color: colors.sage, fontSize: { xs: '0.62rem', sm: '0.66rem' }, display: 'block', mt: 0.3 }}>
                          TAP TO CUSTOMIZE &rarr;
                        </Typography>
                      </Box>
                    </Box>
                  );
                })}
              </Box>
            </Box>

          </Box>
        ) : (
          /* =========================================================================
              STAGE 2: UNIQUE SERVICE-SPECIFIC 4-QUESTION WIZARD
             ========================================================================= */
          <Box sx={{ animation: 'fadeIn 0.35s ease', maxWidth: 900, mx: 'auto', '@keyframes fadeIn': { from: { opacity: 0 }, to: { opacity: 1 } } }}>

            {/* Top Navigation Strip */}
            {/* Top Navigation Strip (100% Responsive Single Line) */}
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'nowrap',
                gap: 1,
                mb: 3,
              }}
            >
              {/* Left: Back / Previous Button */}
              <Button
                startIcon={<ArrowBackIcon sx={{ fontSize: { xs: 15, sm: 18 } }} />}
                onClick={() => {
                  if (subStep > 1) {
                    setSubStep((prev) => prev - 1);
                  } else {
                    setActiveServiceId(null);
                  }
                }}
                sx={{
                  color: colors.gold,
                  fontWeight: 700,
                  fontSize: { xs: '0.68rem', sm: '0.8rem' },
                  fontFamily: 'monospace',
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase',
                  whiteSpace: 'nowrap',
                  minWidth: 'auto',
                  p: 0,
                  '&:hover': { color: colors.sage, backgroundColor: 'transparent' },
                }}
              >
                {subStep === 1 ? 'All Services' : 'Previous Question'}
              </Button>

              {/* Right: Step Indicator */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 0.8, sm: 1.5 }, flexShrink: 0 }}>
                <Typography
                  variant="caption"
                  sx={{
                    fontFamily: 'monospace',
                    color: colors.gold,
                    fontWeight: 700,
                    fontSize: { xs: '0.68rem', sm: '0.8rem' },
                    whiteSpace: 'nowrap',
                  }}
                >
                  QUESTION {subStep} OF 5
                </Typography>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 0.5, sm: 0.8 } }}>
                  {[1, 2, 3, 4, 5].map((sNum) => (
                    <Box
                      key={sNum}
                      sx={{
                        width: subStep === sNum ? { xs: 14, sm: 20 } : 5,
                        height: 5,
                        borderRadius: '10px',
                        backgroundColor: subStep >= sNum ? colors.gold : (isDarkMode ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.15)'),
                        transition: 'all 0.25s ease',
                      }}
                    />
                  ))}
                </Box>
              </Box>
            </Box>

            {/* Service Banner */}
            <Box
              sx={{
                position: 'relative',
                borderRadius: '20px',
                overflow: 'hidden',
                border: `1.5px solid ${colors.border}`,
                height: { xs: 150, sm: 180 },
                display: 'flex',
                alignItems: 'flex-end',
                p: { xs: 2, sm: 3 },
                mb: 3.5,
              }}
            >
              <Box
                component="img"
                src={currentService.heroImage}
                alt={currentService.name}
                sx={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  filter: isDarkMode ? 'brightness(0.9) contrast(1.05)' : 'brightness(0.96) contrast(1.02)',
                }}
              />
              <Box sx={{ position: 'absolute', inset: 0, background: isDarkMode ? 'linear-gradient(180deg, rgba(14,13,18,0.1) 0%, rgba(14,13,18,0.85) 100%)' : 'linear-gradient(180deg, rgba(249,248,246,0.1) 0%, rgba(43,37,32,0.85) 100%)' }} />

              <Box sx={{ position: 'relative', zIndex: 2 }}>
                <Typography variant="caption" sx={{ fontFamily: 'monospace', color: colors.gold, fontWeight: 700, letterSpacing: '0.1em', fontSize: { xs: '0.65rem', sm: '0.74rem' } }}>
                  {currentService.location}
                </Typography>
                <Typography variant="h4" sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, color: '#FFFFFF', fontSize: { xs: '1.25rem', sm: '1.65rem' } }}>
                  {currentService.name}
                </Typography>
              </Box>
            </Box>

            {/* DYNAMIC QUESTIONS (1 TO 4 SPECIFIC TO CURRENT SERVICE) */}
            {subStep >= 1 && subStep <= 4 && (
              <Box sx={{ animation: 'fadeIn 0.3s ease' }}>
                {(() => {
                  const qIdx = subStep - 1;
                  const qData = currentService.questions[qIdx];
                  const currentAnswer = answers[qIdx];

                  return (
                    <>
                      <Typography variant="caption" sx={{ fontFamily: 'monospace', color: colors.gold, fontWeight: 700, letterSpacing: '0.12em', display: 'block', mb: 0.8 }}>
                        QUESTION {subStep} OF 4 • {qData.stepTitle}
                      </Typography>
                      <Typography variant="h4" sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, fontSize: { xs: '1.25rem', sm: '1.7rem' }, mb: 2.5 }}>
                        {qData.question}
                      </Typography>

                      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.8 }}>
                        {qData.options.map((opt, oIdx) => {
                          const isSelected = currentAnswer?.title === opt.title;

                          return (
                            <Box
                              key={oIdx}
                              onClick={() => handleSelectOption(qIdx, opt)}
                              sx={{
                                p: { xs: 2.2, sm: 2.8 },
                                borderRadius: '16px',
                                cursor: 'pointer',
                                backgroundColor: isSelected ? colors.surfaceElevated : colors.surfaceDeep,
                                border: `2px solid ${isSelected ? colors.gold : colors.border}`,
                                display: 'flex',
                                flexDirection: { xs: 'column', sm: 'row' },
                                justifyContent: 'space-between',
                                alignItems: { xs: 'flex-start', sm: 'center' },
                                gap: 1.5,
                                transition: 'all 0.2s ease',
                                boxShadow: colors.shadow,
                                '&:hover': {
                                  borderColor: colors.gold,
                                  backgroundColor: colors.cardHover,
                                  transform: 'translateX(4px)',
                                },
                              }}
                            >
                              <Box sx={{ pr: 1, maxWidth: 640 }}>
                                <Typography variant="h5" sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, fontSize: { xs: '1.05rem', sm: '1.2rem' }, color: colors.textPrimary, mb: 0.3 }}>
                                  {opt.title}
                                </Typography>
                                <Typography variant="body2" sx={{ color: colors.textMuted, fontSize: { xs: '0.78rem', sm: '0.86rem' } }}>
                                  {opt.note}
                                </Typography>
                              </Box>

                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, alignSelf: { xs: 'flex-end', sm: 'center' } }}>
                                {opt.price && (
                                  <Typography sx={{ fontFamily: 'monospace', fontWeight: 700, fontSize: { xs: '1.1rem', sm: '1.25rem' }, color: colors.gold }}>
                                    ₹{opt.price.toLocaleString('en-IN')}
                                  </Typography>
                                )}
                                <ArrowForwardIcon sx={{ fontSize: 20, color: colors.gold, flexShrink: 0 }} />
                              </Box>
                            </Box>
                          );
                        })}
                      </Box>
                    </>
                  );
                })()}
              </Box>
            )}

            {/* STEP 5: FINAL SUMMARY & ROOM PASS DISPATCH */}
            {subStep === 5 && (
              <Box sx={{ animation: 'fadeIn 0.3s ease' }}>
                <Box
                  sx={{
                    p: { xs: 2.5, sm: 3.5, md: 4.5 },
                    borderRadius: '20px',
                    backgroundColor: colors.surfaceDeep,
                    border: `1.5px solid ${colors.border}`,
                    boxShadow: colors.shadow,
                  }}
                >
                  <Typography variant="caption" sx={{ fontFamily: 'monospace', color: colors.gold, fontWeight: 700, letterSpacing: '0.12em', display: 'block', mb: 1 }}>
                    FINAL STEP • CONFIRM YOUR PREFERENCES
                  </Typography>

                  <Typography variant="h4" sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, fontSize: { xs: '1.3rem', sm: '1.75rem' }, mb: 2 }}>
                    Your Custom Booking Summary
                  </Typography>

                  {/* Summary of Service Specific Questions */}
                  <Box sx={{ p: { xs: 2, sm: 2.5 }, borderRadius: '14px', backgroundColor: colors.surfaceElevated, border: `1px solid ${colors.border}`, mb: 3 }}>
                    <Typography variant="body2" sx={{ mb: 0.8, color: colors.textPrimary, fontSize: { xs: '0.82rem', sm: '0.88rem' } }}>
                      <strong>Service:</strong> {currentService.name}
                    </Typography>

                    {currentService.questions.map((q, idx) => (
                      <Typography key={idx} variant="body2" sx={{ mb: 0.6, color: colors.textPrimary, fontSize: { xs: '0.82rem', sm: '0.88rem' } }}>
                        <strong>{idx + 1}. {q.stepTitle}:</strong> {answers[idx]?.title}
                      </Typography>
                    ))}

                    <Divider sx={{ borderColor: colors.border, my: 1.5 }} />
                    <Typography variant="body1" sx={{ color: colors.gold, fontWeight: 700, fontFamily: 'monospace', fontSize: { xs: '0.95rem', sm: '1.05rem' } }}>
                      Total Bill to Room: ₹{(answers[0]?.price || 0).toLocaleString('en-IN')}
                    </Typography>
                  </Box>

                  {/* Room Details Form with Clean Border Fix */}
                  <Typography
                    variant="subtitle1"
                    sx={{
                      fontFamily: '"Playfair Display", serif',
                      fontWeight: 700,
                      fontSize: { xs: '1.05rem', sm: '1.15rem' }, // 👈 Moto ane clear font size
                      color: colors.textPrimary,
                      whiteSpace: 'nowrap', // 👈 Single line guarantee
                      mb: 1.8,
                    }}
                  >
                    Enter Room Details For Pass:
                  </Typography>

                  <Box component="form" onSubmit={handleBooking} sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                    <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2.5 }}>

                      {/* 1. ROOM / SUITE NO */}
                      <TextField
                        required
                        label="Room / Suite No."
                        
                        value={suiteNo}
                        onChange={(e) => setSuiteNo(e.target.value)}
                        InputLabelProps={{
                          shrink: true,
                          sx: {
                            color: `${colors.gold} !important`,
                            fontWeight: 700,
                            fontSize: '0.9rem',
                            backgroundColor: colors.surfaceDeep,
                            px: 0.8,
                          },
                        }}
                        sx={{
                          width: { xs: '100%', sm: 170 },
                          '& .MuiOutlinedInput-root': {
                            backgroundColor: `${colors.inputBg} !important`,
                            borderRadius: '12px',
                            '& fieldset': {
                              borderColor: colors.border,
                              borderWidth: '1.5px',
                            },
                            '&:hover fieldset': { borderColor: colors.gold },
                            '&.Mui-focused fieldset': { borderColor: `${colors.gold} !important` },
                          },
                          '& .MuiInputBase-input': {
                            color: `${colors.textPrimary} !important`,
                            fontSize: '0.9rem',
                            '&:-webkit-autofill': {
                              WebkitBoxShadow: `0 0 0 100px ${colors.inputBg} inset !important`,
                              WebkitTextFillColor: `${colors.textPrimary} !important`,
                            },
                          },
                        }}
                      />

                      {/* 2. YOUR FULL NAME */}
                      <TextField
                        required
                        fullWidth
                        label="Your Full Name"
                      
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        InputLabelProps={{
                          shrink: true,
                          sx: {
                            color: `${colors.gold} !important`,
                            fontWeight: 700,
                            fontSize: '0.9rem',
                            backgroundColor: colors.surfaceDeep,
                            px: 0.8,
                          },
                        }}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            backgroundColor: `${colors.inputBg} !important`,
                            borderRadius: '12px',
                            '& fieldset': {
                              borderColor: colors.border,
                              borderWidth: '1.5px',
                            },
                            '&:hover fieldset': { borderColor: colors.gold },
                            '&.Mui-focused fieldset': { borderColor: `${colors.gold} !important` },
                          },
                          '& .MuiInputBase-input': {
                            color: `${colors.textPrimary} !important`,
                            fontSize: '0.9rem',
                            '&:-webkit-autofill': {
                              WebkitBoxShadow: `0 0 0 100px ${colors.inputBg} inset !important`,
                              WebkitTextFillColor: `${colors.textPrimary} !important`,
                            },
                          },
                        }}
                      />

                      {/* 3. PREFERRED TIME */}
                      <TextField
                        type="time"
                        label="Preferred Time"
                        value={slotTime}
                        onChange={(e) => setSlotTime(e.target.value)}
                        InputLabelProps={{
                          shrink: true,
                          sx: {
                            color: `${colors.gold} !important`,
                            fontWeight: 700,
                            fontSize: '0.9rem',
                            backgroundColor: colors.surfaceDeep,
                            px: 0.8,
                          },
                        }}
                        sx={{
                          width: { xs: '100%', sm: 160 },
                          '& .MuiOutlinedInput-root': {
                            backgroundColor: `${colors.inputBg} !important`,
                            borderRadius: '12px',
                            '& fieldset': {
                              borderColor: colors.border,
                              borderWidth: '1.5px',
                            },
                            '&:hover fieldset': { borderColor: colors.gold },
                            '&.Mui-focused fieldset': { borderColor: `${colors.gold} !important` },
                          },
                          '& .MuiInputBase-input': {
                            color: `${colors.textPrimary} !important`,
                            colorScheme: isDarkMode ? 'dark' : 'light',
                            fontSize: '0.9rem',
                          },
                        }}
                      />
                    </Box>

                    <Button
                      type="submit"
                      variant="contained"
                      endIcon={<ArrowForwardIcon sx={{ fontSize: { xs: 16, sm: 18 } }} />}
                      sx={{
                        backgroundColor: colors.gold,
                        color: isDarkMode ? '#0B0A0F' : '#FFFFFF',
                        fontWeight: 700,
                        // Mobile par text nano thase jethi kadi 2 line ma na tuute:
                        fontSize: { xs: '0.68rem', sm: '0.78rem', md: '0.86rem' },
                        letterSpacing: { xs: '0.04em', sm: '0.08em' },
                        textTransform: 'uppercase',
                        fontFamily: 'monospace',
                        whiteSpace: 'nowrap', // 👈 Line kadi break nahi thaay
                        py: { xs: 1.3, sm: 1.5 },
                        px: { xs: 1.5, sm: 3 },
                        borderRadius: '12px',
                        mt: 1,
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 0.5,
                        '&:hover': { backgroundColor: colors.sage },
                      }}
                    >
                      Confirm Booking & Get Room Pass
                    </Button>
                  </Box>
                </Box>
              </Box>
            )}

          </Box>
        )}

      </Container>

      {/* =========================================================================
          DIGITAL CONFIRMATION PASS RECEIPT
         ========================================================================= */}
      <Dialog
        open={Boolean(confirmedPass)}
        onClose={resetToHome}
        BackdropProps={{ sx: { backgroundColor: 'rgba(0, 0, 0, 0.9)', backdropFilter: 'blur(10px)' } }}
        PaperProps={{
          sx: {
            backgroundColor: colors.surfaceDeep,
            color: colors.textPrimary,
            border: `1.5px solid ${colors.border}`,
            borderRadius: '18px',
            maxWidth: 460,
            width: '100%',
            p: { xs: 2.5, sm: 3.5 },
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
              backgroundColor: isDarkMode ? 'rgba(200, 176, 132, 0.15)' : 'rgba(166, 138, 86, 0.15)',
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

        <Typography variant="h5" sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, mb: 1, fontSize: { xs: '1.25rem', sm: '1.5rem' } }}>
          Booking Confirmed
        </Typography>

        <Typography variant="body2" sx={{ color: colors.textMuted, fontSize: '0.84rem', mb: 2.5 }}>
          Your customized service has been registered. Simply show this pass or your room key upon arrival.
        </Typography>

        {confirmedPass && (
          <Box sx={{ p: 2, borderRadius: '10px', backgroundColor: colors.inputBg, border: `1px solid ${colors.border}`, mb: 3, textAlign: 'left' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="caption" sx={{ color: colors.textMuted }}>PASS CODE</Typography>
              <Typography variant="caption" sx={{ fontFamily: 'monospace', fontWeight: 700, color: colors.gold }}>
                {confirmedPass.token}
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ fontSize: '0.85rem', mb: 0.3 }}>
              <strong>Service:</strong> {confirmedPass.serviceName}
            </Typography>

            {confirmedPass.answers.map((ans, idx) => (
              <Typography key={idx} variant="body2" sx={{ fontSize: '0.82rem', mb: 0.3 }}>
                <strong>{ans.questionTitle}:</strong> {ans.answerTitle}
              </Typography>
            ))}

            <Typography variant="body2" sx={{ fontSize: '0.85rem', mb: 1, mt: 0.5 }}>
              <strong>Guest:</strong> Suite {confirmedPass.suiteNo} ({confirmedPass.guestName}) at {confirmedPass.time}
            </Typography>

            <Divider sx={{ borderColor: colors.border, my: 1 }} />
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="caption" sx={{ fontWeight: 700 }}>Total Amount</Typography>
              <Typography variant="subtitle1" sx={{ fontFamily: 'monospace', fontWeight: 700, color: colors.gold }}>
                {confirmedPass.price}
              </Typography>
            </Box>
          </Box>
        )}

        <Button
          fullWidth
          variant="contained"
          onClick={resetToHome}
          sx={{
            backgroundColor: colors.gold,
            color: isDarkMode ? '#0B0A0F' : '#FFFFFF',
            fontWeight: 700,
            py: 1.2,
            borderRadius: '8px',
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