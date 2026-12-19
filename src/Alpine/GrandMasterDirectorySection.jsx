import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Dialog,
  Divider,
} from '@mui/material';

import PetsIcon from '@mui/icons-material/Pets';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
import RoomServiceIcon from '@mui/icons-material/RoomService';
import TerrainIcon from '@mui/icons-material/Terrain';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import StarIcon from '@mui/icons-material/Star';
import TouchAppIcon from '@mui/icons-material/TouchApp';

// 3 PET SECTORS (FOODS, SERVICE, WALKING PLACES)
const PET_SECTORS = [
  {
    id: '01',
    code: 'PET-FOODS-01',
    badge: 'SPECIAL PET FOODS',
    title: 'Fresh Gourmet Food For Your Pet',
    subtitle: 'Healthy chicken soup, organic beef & goat milk',
    info: 'Cooked fresh daily by hotel chef. Delivered hot to your room.',
    visual: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=1600&q=85',
    actionText: 'Order Pet Food Now',
  },
  {
    id: '02',
    code: 'PET-SERVICE-02',
    badge: 'ROOM PET SERVICE',
    title: 'Luxury Pet Spa & Grooming Service',
    subtitle: 'Warm bath, soft massage & hair brush care',
    info: 'Professional pet helper will visit your room for full body care.',
    visual: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=1600&q=85',
    actionText: 'Book Room Pet Spa',
  },
  {
    id: '03',
    code: 'PET-WALK-03',
    badge: 'WALKING PLACES',
    title: 'Safe Pine Forest Pet Walking Paths',
    subtitle: 'Guided green walking tracks & warm winter jacket',
    info: 'Safe outdoor walking path with resort trainer for your dog.',
    visual: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=1600&q=85',
    actionText: 'Find Walking Place',
  },
];

export default function GrandMasterDirectorySection({ isDarkMode = true }) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [showModal, setShowModal] = useState(null);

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
    textPrimary: '#F6F4F8',
    textMuted: '#9690A0',
  };

  const currentPet = PET_SECTORS[selectedIdx];

  const handleOpenModal = () => {
    setShowModal({
      code: `PET-REQ-${Math.floor(100 + Math.random() * 900)}`,
      title: currentPet.title,
    });
  };

  return (
    <Box
      component="section"
      id="grand-master-directory-section"
      sx={{
        backgroundColor: colors.canvas,
        color: colors.textPrimary,
        mt: { xs: '-40px', md: '-70px' },
        pt: 0,
        pb: { xs: 8, md: 14 },
        position: 'relative',
        zIndex: 2,
        transition: 'background-color 0.4s ease',
      }}
    >
      <Container maxWidth="xl" sx={{ px: { xs: 2, sm: 3, md: 5 } }}>
        <Box sx={{ width: '100%', height: '1.5px', backgroundColor: colors.border, mb: { xs: 3, md: 4.5 } }} />

        {/* 1. HEAVY LUXURY HEADER */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            justifyContent: 'space-between',
            alignItems: { xs: 'center', md: 'flex-end' },
            textAlign: { xs: 'center', md: 'left' },
            pb: 2.5,
            mb: { xs: 3.5, md: 4.5 },
            borderBottom: `1.5px solid ${colors.border}`,
            gap: 2,
          }}
        >
          <Box sx={{ maxWidth: 840, mx: { xs: 'auto', md: 0 } }}>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: { xs: 'center', md: 'flex-start' },
                gap: 1.2,
                mb: 1,
              }}
            >
              <PetsIcon sx={{ fontSize: 20, color: colors.gold }} />
              <Typography
                variant="caption"
                sx={{
                  fontFamily: 'monospace',
                  color: colors.gold,
                  letterSpacing: '0.24em',
                  fontWeight: 800,
                  fontSize: '0.76rem',
                }}
              >
                VIP PET CARE • FOODS, ROOM SERVICE & WALKING PLACES
              </Typography>
            </Box>

            <Typography
              variant="h3"
              sx={{
                fontFamily: '"Playfair Display", serif',
                fontWeight: 700,
                fontSize: { xs: '1.9rem', sm: '2.6rem', md: '3.3rem' },
                lineHeight: 1.12,
              }}
            >
              Pet Foods, Services & Walking Places
            </Typography>

            <Typography variant="body2" sx={{ color: colors.sage, mt: 0.8, fontSize: { xs: '0.88rem', sm: '0.96rem' }, fontWeight: 500 }}>
              • Give best luxury care to your pet with healthy food, room spa, and safe forest walking places.
            </Typography>
          </Box>

          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 1.2,
              py: 1,
              px: 2.5,
              borderRadius: '35px',
              border: `1.5px solid ${colors.gold}`,
              backgroundColor: colors.surfaceDeep,
              boxShadow: `0 0 20px ${colors.goldGlow}`,
              mx: { xs: 'auto', md: 0 },
            }}
          >
            <StarIcon sx={{ fontSize: 16, color: colors.gold }} />
            <Typography variant="caption" sx={{ fontFamily: 'monospace', fontWeight: 800, color: colors.gold, fontSize: '0.75rem' }}>
              FIVE STAR PET PALACE
            </Typography>
          </Box>
        </Box>

        {/* 2. INTERACTIVE SELECTOR PILLS WITH CLEAR HINT */}
        <Box sx={{ mb: { xs: 3.5, md: 4.5 }, textAlign: 'center' }}>
          <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.8, mb: 1.5, px: 2, py: 0.5, borderRadius: '20px', backgroundColor: 'rgba(200, 176, 132, 0.08)', border: `1px solid ${colors.borderSubtle}` }}>
            <TouchAppIcon sx={{ fontSize: 14, color: colors.gold }} />
            <Typography variant="caption" sx={{ fontFamily: 'monospace', color: colors.gold, fontWeight: 700, fontSize: '0.7rem' }}>
              CLICK ANY BUTTON BELOW TO VIEW LIVE PHOTO & DETAILS
            </Typography>
          </Box>

          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: { xs: 1.5, sm: 3 },
              flexWrap: 'wrap',
            }}
          >
            {PET_SECTORS.map((pet, idx) => {
              const isPicked = selectedIdx === idx;

              return (
                <Button
                  key={pet.id}
                  onClick={() => setSelectedIdx(idx)}
                  sx={{
                    py: 1.6,
                    px: { xs: 3, sm: 4.5 },
                    borderRadius: '30px',
                    backgroundColor: isPicked ? colors.gold : colors.surfaceDeep,
                    color: isPicked ? '#0B0A0F' : colors.textPrimary,
                    border: `2px solid ${isPicked ? colors.gold : colors.border}`,
                    fontFamily: 'monospace',
                    fontWeight: 800,
                    fontSize: { xs: '0.78rem', sm: '0.86rem' },
                    letterSpacing: '0.1em',
                    boxShadow: isPicked ? `0 12px 40px ${colors.goldGlow}` : '0 4px 15px rgba(0,0,0,0.5)',
                    transition: 'all 0.35s ease',
                    '&:hover': {
                      backgroundColor: isPicked ? colors.goldLight : colors.surfaceElevated,
                      borderColor: colors.gold,
                      transform: 'translateY(-2px)',
                    },
                  }}
                >
                  {pet.badge}
                </Button>
              );
            })}
          </Box>
        </Box>

        {/* 3. HEAVY LUXURY COMMAND DISPLAY BOX */}
        <Box
          sx={{
            borderRadius: '30px',
            backgroundColor: colors.surfaceDeep,
            border: `2px solid ${colors.border}`,
            overflow: 'hidden',
            position: 'relative',
            boxShadow: '0 35px 100px rgba(0,0,0,0.9)',
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', lg: '1.25fr 1fr' },
          }}
        >
          {/* Left Large Photo Panel */}
          <Box
            sx={{
              position: 'relative',
              minHeight: { xs: 280, sm: 360, lg: 'auto' },
              overflow: 'hidden',
            }}
          >
            <Box
              component="img"
              src={currentPet.visual}
              alt={currentPet.title}
              sx={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                filter: 'brightness(0.8) contrast(1.15)',
                transition: 'opacity 0.4s ease',
              }}
            />
            <Box
              sx={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(90deg, rgba(19,17,26,0.1) 0%, rgba(19,17,26,0.92) 100%)',
                display: { xs: 'block', lg: 'none' },
              }}
            />
            <Box
              sx={{
                position: 'absolute',
                top: 24,
                left: 24,
                px: 2.2,
                py: 0.8,
                borderRadius: '20px',
                backgroundColor: 'rgba(11, 10, 15, 0.9)',
                backdropFilter: 'blur(12px)',
                border: `1.5px solid ${colors.gold}`,
                boxShadow: `0 0 15px ${colors.goldGlow}`,
              }}
            >
              <Typography variant="caption" sx={{ fontFamily: 'monospace', color: colors.gold, fontWeight: 900, fontSize: '0.76rem' }}>
                /{currentPet.code}
              </Typography>
            </Box>
          </Box>

          {/* Right Heavy Action Terminal */}
          <Box
            sx={{
              p: { xs: 3, sm: 4, md: 5 },
              backgroundColor: colors.surfaceElevated,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 3.5,
              borderLeft: { lg: `1.5px solid ${colors.border}` },
            }}
          >
            <Box>
              <Typography variant="caption" sx={{ fontFamily: 'monospace', color: colors.gold, fontWeight: 800, letterSpacing: '0.12em', display: 'block', mb: 1 }}>
                ACTIVE PET SERVICE:
              </Typography>

              <Typography
                variant="h4"
                sx={{
                  fontFamily: '"Playfair Display", serif',
                  fontWeight: 700,
                  color: '#FFFFFF',
                  fontSize: { xs: '1.45rem', sm: '1.8rem', md: '2.1rem' },
                  lineHeight: 1.2,
                  mb: 1.5,
                }}
              >
                {currentPet.title}
              </Typography>

              <Typography variant="body2" sx={{ color: colors.textMuted, fontSize: '0.92rem', lineHeight: 1.6, mb: 3 }}>
                {currentPet.subtitle}. {currentPet.info}
              </Typography>

              {/* Heavy Feature Badges Grid */}
              <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1.5, mb: 3 }}>
                <Box sx={{ p: 1.5, borderRadius: '14px', backgroundColor: 'rgba(200, 176, 132, 0.06)', border: `1px solid ${colors.border}`, textAlign: 'center' }}>
                  <RestaurantMenuIcon sx={{ color: colors.gold, fontSize: 24, mb: 0.5 }} />
                  <Typography variant="caption" sx={{ fontFamily: 'monospace', color: colors.textPrimary, fontWeight: 800, display: 'block', fontSize: '0.7rem' }}>
                    FOODS
                  </Typography>
                </Box>
                <Box sx={{ p: 1.5, borderRadius: '14px', backgroundColor: 'rgba(200, 176, 132, 0.06)', border: `1px solid ${colors.border}`, textAlign: 'center' }}>
                  <RoomServiceIcon sx={{ color: colors.gold, fontSize: 24, mb: 0.5 }} />
                  <Typography variant="caption" sx={{ fontFamily: 'monospace', color: colors.textPrimary, fontWeight: 800, display: 'block', fontSize: '0.7rem' }}>
                    SERVICE
                  </Typography>
                </Box>
                <Box sx={{ p: 1.5, borderRadius: '14px', backgroundColor: 'rgba(200, 176, 132, 0.06)', border: `1px solid ${colors.border}`, textAlign: 'center' }}>
                  <TerrainIcon sx={{ color: colors.gold, fontSize: 24, mb: 0.5 }} />
                  <Typography variant="caption" sx={{ fontFamily: 'monospace', color: colors.textPrimary, fontWeight: 800, display: 'block', fontSize: '0.7rem' }}>
                    WALKING
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ p: 1.8, borderRadius: '14px', backgroundColor: 'rgba(200, 176, 132, 0.1)', border: `1.5px solid ${colors.border}` }}>
                <Typography variant="caption" sx={{ fontFamily: 'monospace', color: colors.gold, fontWeight: 800, fontSize: '0.78rem' }}>
                  ✦ Available 24 Hours • Free Room Delivery for Guests
                </Typography>
              </Box>
            </Box>

            {/* Heavy Bottom Button */}
            <Box
              sx={{
                borderTop: `1.5px solid ${colors.borderSubtle}`,
                pt: 3,
              }}
            >
              <Button
                variant="contained"
                onClick={handleOpenModal}
                endIcon={<ArrowForwardIcon sx={{ fontSize: 18 }} />}
                sx={{
                  backgroundColor: colors.gold,
                  color: '#0B0A0F',
                  fontWeight: 800,
                  fontFamily: 'monospace',
                  fontSize: { xs: '0.84rem', sm: '0.92rem' },
                  py: { xs: 1.4, sm: 1.6 },
                  px: { xs: 3, sm: 4 },
                  width: '100%',
                  borderRadius: '14px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  boxShadow: `0 10px 35px ${colors.goldGlow}`,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    backgroundColor: colors.goldLight,
                    boxShadow: '0 16px 50px rgba(200, 176, 132, 0.6)',
                    transform: 'translateY(-2px)',
                  },
                }}
              >
                {currentPet.actionText}
              </Button>
            </Box>
          </Box>
        </Box>

      </Container>

      {/* Confirmation Modal */}
      <Dialog
        open={Boolean(showModal)}
        onClose={() => setShowModal(null)}
        BackdropProps={{ sx: { backgroundColor: 'rgba(0, 0, 0, 0.95)', backdropFilter: 'blur(14px)' } }}
        PaperProps={{
          sx: {
            backgroundColor: colors.surfaceDeep,
            color: colors.textPrimary,
            border: `2px solid ${colors.gold}`,
            borderRadius: '26px',
            maxWidth: 460,
            width: '90%',
            p: { xs: 3, sm: 4.5 },
            textAlign: 'center',
            boxShadow: `0 0 50px ${colors.goldGlow}`,
          },
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2.5 }}>
          <Box
            sx={{
              width: 64,
              height: 64,
              borderRadius: '50%',
              backgroundColor: 'rgba(200, 176, 132, 0.18)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: colors.gold,
              border: `2px solid ${colors.gold}`,
            }}
          >
            <CheckCircleOutlineIcon sx={{ fontSize: 36 }} />
          </Box>
        </Box>

        <Typography variant="h5" sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, mb: 1, fontSize: { xs: '1.35rem', sm: '1.6rem' } }}>
          Pet Request Sent Successfully!
        </Typography>

        <Typography variant="body2" sx={{ color: colors.textMuted, fontSize: '0.88rem', mb: 3 }}>
          Our pet team has received your order. We will reach your room in 5 minutes.
        </Typography>

        {showModal && (
          <Box sx={{ p: 2.2, borderRadius: '16px', backgroundColor: colors.surfaceElevated, border: `1.5px solid ${colors.border}`, mb: 3, textAlign: 'left' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="caption" sx={{ color: colors.textMuted, fontFamily: 'monospace' }}>REQUEST CODE</Typography>
              <Typography variant="caption" sx={{ fontFamily: 'monospace', fontWeight: 800, color: colors.gold }}>
                {showModal.code}
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ fontSize: '0.88rem', fontWeight: 600 }}>
              <strong>Service:</strong> {showModal.title}
            </Typography>

            <Divider sx={{ borderColor: colors.borderSubtle, my: 1.5 }} />
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="caption" sx={{ fontWeight: 800, fontFamily: 'monospace' }}>Status</Typography>
              <Typography variant="subtitle1" sx={{ fontFamily: 'monospace', fontWeight: 800, color: colors.gold }}>
                STAFF ON THE WAY
              </Typography>
            </Box>
          </Box>
        )}

        <Button
          fullWidth
          variant="contained"
          onClick={() => setShowModal(null)}
          sx={{
            backgroundColor: colors.gold,
            color: '#0B0A0F',
            fontWeight: 800,
            py: 1.4,
            borderRadius: '12px',
            textTransform: 'uppercase',
            fontFamily: 'monospace',
            '&:hover': { backgroundColor: colors.sage },
          }}
        >
          OK / Close
        </Button>
      </Dialog>
    </Box>
  );
}