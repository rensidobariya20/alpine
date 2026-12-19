import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Dialog,
  Divider,
} from '@mui/material';

import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import FireTruckIcon from '@mui/icons-material/FireTruck';
import LocalPoliceIcon from '@mui/icons-material/LocalPolice';
import PhoneInTalkIcon from '@mui/icons-material/PhoneInTalk';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';
import SecurityIcon from '@mui/icons-material/Security';
import FlashOnIcon from '@mui/icons-material/FlashOn';

// 3 HOTEL EMERGENCY UNITS
const HOTEL_EMERGENCY_UNITS = [
  {
    id: '01',
    code: 'MEDICAL DOCTOR',
    badge: 'AVAILABLE DOCTOR',
    title: 'Available Doctor & First Aid',
    subtitle: 'Immediate room visit by on-call physician',
    timing: 'Available 24 Hours • 3 Mins Response',
    desc: 'If you or your family member feels unwell, our qualified resident doctor will visit your room immediately with complete medical care.',
    visual: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1600&q=85',
    hotline: '+41 81 837 2401',
    actionText: 'Dispatch On-Call Doctor',
  },
  {
    id: '02',
    code: 'FIRE RESCUE',
    badge: 'FIRE BRIGADE',
    title: 'Resort Fire Brigade & Safety',
    subtitle: 'Instant fire rescue & safety bridge',
    timing: 'Automated Sensors • 24/7 Active',
    desc: 'Fully equipped resort fire rescue unit with modern safety equipment and trained personnel on standby.',
    visual: 'https://static.vecteezy.com/system/resources/thumbnails/071/506/581/small/fire-truck-driving-through-city-street-in-autumn-free-photo.jpg',
    hotline: '+41 81 837 2402',
    actionText: 'Trigger Fire Rescue Unit',
  },
  {
    id: '03',
    code: 'SECURITY POLICE',
    badge: 'POLICE & SECURITY',
    title: 'Resort Security & Police Post',
    subtitle: 'Absolute protection & quick help',
    timing: 'Patrol Active • 24/7 Guard Detail',
    desc: 'On-site security and police liaison post to ensure total peace of mind and safety throughout your stay.',
    visual: 'https://media.istockphoto.com/id/1618446911/photo/radio-man-and-a-security-guard-or-safety-officer-outdoor-on-a-city-road-for-communication.jpg?s=612x612&w=0&k=20&c=kEQBzw8KmJG4JRWlEWi04dwR651olCzW4k1MKsQaxyg=',
    hotline: '+41 81 837 2403',
    actionText: 'Deploy Security Detail',
  },
];

export default function HorlogerieVaultSection({ isDarkMode = true }) {
  const [activeTabIdx, setActiveTabIdx] = useState(0);
  const [successModal, setSuccessModal] = useState(null);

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
  };

  const currentService = HOTEL_EMERGENCY_UNITS[activeTabIdx];

  const handleInstantDispatch = () => {
    setSuccessModal({
      code: `EMER-${Math.floor(100 + Math.random() * 900)}`,
      title: currentService.title,
      hotline: currentService.hotline,
    });
  };

  return (
    <Box
      component="section"
      id="horlogerie-vault-section"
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
        <Box sx={{ width: '100%', height: '1px', backgroundColor: colors.borderSubtle, mb: { xs: 3, md: 4.5 } }} />

        {/* 1. HEADER */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            justifyContent: 'space-between',
            alignItems: { xs: 'center', md: 'flex-end' },
            textAlign: { xs: 'center', md: 'left' },
            pb: 2,
            mb: { xs: 3.5, md: 4.5 },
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
              <MedicalServicesIcon sx={{ fontSize: 18, color: colors.gold, flexShrink: 0 }} />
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
                GUEST EMERGENCY ASSISTANCE • DOCTOR, FIRE & POLICE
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
              Available Doctor, Fire Brigade & Police
            </Typography>

            <Typography variant="body2" sx={{ color: colors.sage, mt: 0.5, fontSize: { xs: '0.85rem', sm: '0.94rem' } }}>
              • Instant emergency help for medical doctor visits, fire brigade rescue, and security protection.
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
            <SecurityIcon sx={{ fontSize: 16, color: colors.gold }} />
            <Typography variant="caption" sx={{ fontFamily: 'monospace', fontWeight: 700, color: colors.gold, fontSize: '0.72rem' }}>
              24/7 EMERGENCY DESK ACTIVE
            </Typography>
          </Box>
        </Box>

        {/* 2. THREE SELECTABLE IMAGE BOX CARDS */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
            gap: 2.5,
            mb: { xs: 3.5, md: 4.5 },
          }}
        >
          {HOTEL_EMERGENCY_UNITS.map((srv, idx) => {
            const isSelected = activeTabIdx === idx;

            return (
              <Box
                key={srv.id}
                onClick={() => setActiveTabIdx(idx)}
                sx={{
                  position: 'relative',
                  borderRadius: '24px',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  border: `2px solid ${isSelected ? colors.gold : colors.borderSubtle}`,
                  backgroundColor: colors.surfaceDeep,
                  transition: 'all 0.35s ease',
                  boxShadow: isSelected ? `0 15px 45px ${colors.goldGlow}` : 'none',
                  p: { xs: 2.5, sm: 3 },
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  minHeight: 240,
                  '&:hover': { borderColor: colors.gold },
                }}
              >
                <Box
                  component="img"
                  src={srv.visual}
                  alt={srv.title}
                  sx={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    filter: isSelected ? 'brightness(0.7) contrast(1.1)' : 'brightness(0.35) grayscale(30%)',
                    transition: 'all 0.4s ease',
                  }}
                />
                <Box
                  sx={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(180deg, rgba(11,10,15,0.2) 0%, rgba(11,10,15,0.7) 50%, rgba(11,10,15,0.95) 100%)',
                  }}
                />

                <Box sx={{ position: 'relative', zIndex: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Box
                    sx={{
                      px: 1.5,
                      py: 0.5,
                      borderRadius: '20px',
                      backgroundColor: isSelected ? colors.gold : 'rgba(11, 10, 15, 0.85)',
                      border: `1px solid ${isSelected ? colors.gold : colors.borderSubtle}`,
                    }}
                  >
                    <Typography
                      variant="caption"
                      sx={{
                        fontFamily: 'monospace',
                        color: isSelected ? '#0B0A0F' : colors.gold,
                        fontWeight: 800,
                        fontSize: '0.7rem',
                      }}
                    >
                      /{srv.id} • {srv.code}
                    </Typography>
                  </Box>

                  <Box
                    sx={{
                      width: 32,
                      height: 32,
                      borderRadius: '50%',
                      backgroundColor: 'rgba(11, 10, 15, 0.85)',
                      border: `1px solid ${isSelected ? colors.gold : colors.borderSubtle}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: isSelected ? colors.gold : colors.textMuted,
                    }}
                  >
                    {idx === 0 && <LocalHospitalIcon sx={{ fontSize: 16 }} />}
                    {idx === 1 && <FireTruckIcon sx={{ fontSize: 16 }} />}
                    {idx === 2 && <LocalPoliceIcon sx={{ fontSize: 16 }} />}
                  </Box>
                </Box>

                <Box sx={{ position: 'relative', zIndex: 2, mt: 6 }}>
                  <Typography
                    variant="h5"
                    sx={{
                      fontFamily: '"Playfair Display", serif',
                      fontWeight: 600,
                      color: '#FFFFFF',
                      fontSize: { xs: '1.2rem', sm: '1.35rem' },
                      mb: 0.4,
                    }}
                  >
                    {srv.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: colors.goldLight, fontSize: '0.8rem', fontWeight: 500 }}>
                    {srv.timing}
                  </Typography>
                </Box>
              </Box>
            );
          })}
        </Box>

        {/* 3. COMMAND STATUS & PERFECTLY ALIGNED DISPATCH PANEL */}
        <Box
          sx={{
            borderRadius: '26px',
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
          {/* Left Details with Emergency Logos Grid */}
          <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <Box>
              <Typography variant="caption" sx={{ fontFamily: 'monospace', color: colors.gold, fontWeight: 700, letterSpacing: '0.08em', fontSize: '0.7rem' }}>
                SELECTED UNIT: {currentService.title.toUpperCase()}
              </Typography>

              <Typography
                variant="h4"
                sx={{
                  fontFamily: '"Playfair Display", serif',
                  fontWeight: 600,
                  color: '#FFFFFF',
                  fontSize: { xs: '1.35rem', sm: '1.65rem', md: '1.85rem' },
                  lineHeight: 1.25,
                  mt: 0.5,
                  mb: 1,
                }}
              >
                {currentService.subtitle}
              </Typography>

              <Typography variant="body2" sx={{ color: colors.textMuted, fontSize: { xs: '0.82rem', sm: '0.88rem' }, lineHeight: 1.6, mb: 2.5 }}>
                {currentService.desc} Click below for immediate priority dispatch or direct hotline connection.
              </Typography>

              {/* Emergency Logos Grid */}
              <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1.5, mb: 2.5 }}>
                <Box sx={{ p: 1.5, borderRadius: '12px', backgroundColor: 'rgba(200, 176, 132, 0.05)', border: `1px solid ${colors.borderSubtle}`, textAlign: 'center' }}>
                  <LocalHospitalIcon sx={{ color: colors.gold, fontSize: 24, mb: 0.5 }} />
                  <Typography variant="caption" sx={{ fontFamily: 'monospace', color: colors.textPrimary, fontWeight: 700, display: 'block', fontSize: '0.7rem' }}>
                    DOCTOR
                  </Typography>
                  <Typography variant="caption" sx={{ color: colors.sage, fontSize: '0.62rem' }}>
                    3 Mins Ready
                  </Typography>
                </Box>

                <Box sx={{ p: 1.5, borderRadius: '12px', backgroundColor: 'rgba(200, 176, 132, 0.05)', border: `1px solid ${colors.borderSubtle}`, textAlign: 'center' }}>
                  <FireTruckIcon sx={{ color: colors.gold, fontSize: 24, mb: 0.5 }} />
                  <Typography variant="caption" sx={{ fontFamily: 'monospace', color: colors.textPrimary, fontWeight: 700, display: 'block', fontSize: '0.7rem' }}>
                    FIRE BRIGADE
                  </Typography>
                  <Typography variant="caption" sx={{ color: colors.sage, fontSize: '0.62rem' }}>
                    24/7 Active
                  </Typography>
                </Box>

                <Box sx={{ p: 1.5, borderRadius: '12px', backgroundColor: 'rgba(200, 176, 132, 0.05)', border: `1px solid ${colors.borderSubtle}`, textAlign: 'center' }}>
                  <LocalPoliceIcon sx={{ color: colors.gold, fontSize: 24, mb: 0.5 }} />
                  <Typography variant="caption" sx={{ fontFamily: 'monospace', color: colors.textPrimary, fontWeight: 700, display: 'block', fontSize: '0.7rem' }}>
                    POLICE
                  </Typography>
                  <Typography variant="caption" sx={{ color: colors.sage, fontSize: '0.62rem' }}>
                    Armed Patrol
                  </Typography>
                </Box>
              </Box>

              {/* Status Box */}
              <Box sx={{ p: 1.5, borderRadius: '12px', backgroundColor: 'rgba(200, 176, 132, 0.08)', border: `1px solid ${colors.borderSubtle}` }}>
                <Typography variant="caption" sx={{ fontFamily: 'monospace', color: colors.gold, fontWeight: 700, fontSize: '0.76rem' }}>
                  ✦ {currentService.timing}
                </Typography>
              </Box>
            </Box>
          </Box>

          {/* Right Action Terminal (Balanced & Aligned) */}
          <Box
            sx={{
              p: { xs: 2.5, sm: 3, md: 3.5 },
              borderRadius: '20px',
              backgroundColor: colors.surfaceElevated,
              border: `1.5px solid ${colors.border}`,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 3,
            }}
          >
            <Box>
              <Typography variant="caption" sx={{ fontFamily: 'monospace', color: colors.gold, fontWeight: 700, letterSpacing: '0.1em', display: 'block', mb: 1.5 }}>
                INSTANT COMMAND CONTROL:
              </Typography>

              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                <Box sx={{ p: 2, borderRadius: '12px', backgroundColor: 'rgba(8, 7, 11, 0.85)', border: `1px solid ${colors.borderSubtle}`, display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <FlashOnIcon sx={{ color: colors.gold, fontSize: 22 }} />
                  <Box>
                    <Typography variant="caption" sx={{ color: colors.textMuted, display: 'block', fontSize: '0.68rem', fontFamily: 'monospace' }}>
                      DIRECT HOTLINE
                    </Typography>
                    <Typography variant="subtitle2" sx={{ fontFamily: 'monospace', fontWeight: 700, color: colors.textPrimary }}>
                      {currentService.hotline}
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{ p: 2, borderRadius: '12px', backgroundColor: 'rgba(8, 7, 11, 0.85)', border: `1px solid ${colors.borderSubtle}`, display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <SecurityIcon sx={{ color: colors.sage, fontSize: 22 }} />
                  <Box>
                    <Typography variant="caption" sx={{ color: colors.textMuted, display: 'block', fontSize: '0.68rem', fontFamily: 'monospace' }}>
                      LOCATION LINK
                    </Typography>
                    <Typography variant="subtitle2" sx={{ fontFamily: 'monospace', fontWeight: 700, color: colors.textPrimary }}>
                      AUTO GPS SUITE TRACKING
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Box>

            {/* Clean Bottom Action Row (Centered / Balanced without empty space) */}
            <Box
              sx={{
                borderTop: `1px solid ${colors.borderSubtle}`,
                pt: 2.5,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <Button
                variant="contained"
                onClick={handleInstantDispatch}
                endIcon={<PhoneInTalkIcon sx={{ fontSize: 18 }} />}
                sx={{
                  backgroundColor: colors.gold,
                  color: '#0B0A0F',
                  fontWeight: 700,
                  fontFamily: 'monospace',
                  fontSize: { xs: '0.8rem', sm: '0.88rem' },
                  py: { xs: 1.3, sm: 1.5 },
                  px: { xs: 3, sm: 4 },
                  width: '100%',
                  borderRadius: '12px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  boxShadow: `0 8px 30px ${colors.goldGlow}`,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    backgroundColor: colors.goldLight,
                    boxShadow: '0 14px 45px rgba(200, 176, 132, 0.55)',
                    transform: 'translateY(-2px)',
                  },
                }}
              >
                {currentService.actionText}
              </Button>
            </Box>
          </Box>
        </Box>

      </Container>

      {/* Confirmation Modal */}
      <Dialog
        open={Boolean(successModal)}
        onClose={() => setSuccessModal(null)}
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
              width: 56,
              height: 56,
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
          Emergency Unit Dispatched
        </Typography>

        <Typography variant="body2" sx={{ color: colors.textMuted, fontSize: '0.85rem', mb: 3 }}>
          Signal transmitted successfully. The emergency rescue unit is en route to your location.
        </Typography>

        {successModal && (
          <Box sx={{ p: 2, borderRadius: '14px', backgroundColor: colors.surfaceElevated, border: `1px solid ${colors.border}`, mb: 3, textAlign: 'left' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="caption" sx={{ color: colors.textMuted }}>SOS REFERENCE</Typography>
              <Typography variant="caption" sx={{ fontFamily: 'monospace', fontWeight: 700, color: colors.gold }}>
                {successModal.code}
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ fontSize: '0.86rem', mb: 0.4 }}>
              <strong>Unit:</strong> {successModal.title}
            </Typography>
            <Typography variant="body2" sx={{ fontSize: '0.86rem', mb: 1 }}>
              <strong>Direct Hotline:</strong> {successModal.hotline}
            </Typography>

            <Divider sx={{ borderColor: colors.borderSubtle, my: 1.2 }} />
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="caption" sx={{ fontWeight: 700 }}>Status</Typography>
              <Typography variant="subtitle1" sx={{ fontFamily: 'monospace', fontWeight: 700, color: colors.gold }}>
                PRIORITY EN ROUTE
              </Typography>
            </Box>
          </Box>
        )}

        <Button
          fullWidth
          variant="contained"
          onClick={() => setSuccessModal(null)}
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