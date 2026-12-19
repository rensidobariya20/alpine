import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Dialog,
  TextField,
  Rating,
} from '@mui/material';

import QrCode2Icon from '@mui/icons-material/QrCode2';
import GoogleIcon from '@mui/icons-material/Google';
import RateReviewIcon from '@mui/icons-material/RateReview';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import StarIcon from '@mui/icons-material/Star';
import ForumIcon from '@mui/icons-material/Forum';

export default function GrandGuestMemoirsSection({ isDarkMode = true }) {
  const [openReviewModal, setOpenReviewModal] = useState(false);
  const [openPublicReviewsModal, setOpenPublicReviewsModal] = useState(false);

  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [rating, setRating] = useState(5);
  const [serviceFeedback, setServiceFeedback] = useState('');

  // Public Reviews List
  const [reviewsList, setReviewsList] = useState([
    {
      id: 'REV-101',
      name: 'Lord Kensington',
      email: 'kensington@royal.uk',
      rating: 5,
      feedback: 'The emergency medical desk and butler services were truly world-class!',
      date: '2026-09-24',
    },
    {
      id: 'REV-102',
      name: 'Dr. Maximilian Vance',
      email: 'vance.md@zurich.ch',
      rating: 5,
      feedback: 'Incredible pet spa and pine trail walking places. Our dog loved it!',
      date: '2026-09-23',
    },
    {
      id: 'REV-103',
      name: 'The Al-Maktoum Family',
      email: 'maktoum@dubai.ae',
      rating: 5,
      feedback: 'Magnificent penthouse and helicopter landing experience! Every detail is royal.',
      date: '2026-09-25',
    },
    {
      id: 'REV-104',
      name: 'Sophia Laurent',
      email: 'sophia.l@paris.fr',
      rating: 5,
      feedback: 'The gourmet pet food and in-suite spa grooming made my cat feel like a true queen.',
      date: '2026-09-26',
    },
    {
      id: 'REV-105',
      name: 'Alexander Wright',
      email: 'alex.wright@ny.com',
      rating: 5,
      feedback: 'Absolute peace of mind. The secure storage and private forest trails are breathtaking.',
      date: '2026-09-27',
    },
  ]);

  const [successDialog, setSuccessDialog] = useState(false);

  // Sync review count with Navbar badge in real-time
  useEffect(() => {
    window.dispatchEvent(new CustomEvent('update-review-count', { detail: reviewsList.length }));
  }, [reviewsList]);

  // Listen to navbar icon click event
  useEffect(() => {
    const handleOpenModalEvent = () => {
      setOpenPublicReviewsModal(true);
    };
    window.addEventListener('open-reviews-modal', handleOpenModalEvent);
    return () => {
      window.removeEventListener('open-reviews-modal', handleOpenModalEvent);
    };
  }, []);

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

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!guestName || !guestEmail || !serviceFeedback) return;

    const newRev = {
      id: `REV-${Math.floor(1000 + Math.random() * 9000)}`,
      name: guestName,
      email: guestEmail,
      rating: rating,
      feedback: serviceFeedback,
      date: new Date().toISOString().split('T')[0],
    };

    const updatedList = [newRev, ...reviewsList];
    setReviewsList(updatedList);
    setOpenReviewModal(false);
    setSuccessDialog(true);

    setGuestName('');
    setGuestEmail('');
    setServiceFeedback('');
    setRating(5);
  };

  return (
    <Box
      component="section"
      id="grand-guest-memoirs-section"
      sx={{
        backgroundColor: colors.canvas,
        color: colors.textPrimary,
        mt: { xs: 0, md: '-70px' },
        pt: { xs: 4, md: 0 },
        pb: { xs: 6, md: 14 },
        position: 'relative',
        zIndex: 2,
        width: '100%',
        overflowX: 'hidden',
        boxSizing: 'border-box',
      }}
    >
      <Container maxWidth="xl" sx={{ px: { xs: 2, sm: 3, md: 5 }, width: '100%', boxSizing: 'border-box' }}>
        <Box sx={{ width: '100%', height: '1.5px', backgroundColor: colors.border, mb: { xs: 3, md: 4.5 } }} />

        {/* HEADER */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            justifyContent: 'space-between',
            alignItems: { xs: 'center', md: 'flex-end' },
            textAlign: { xs: 'center', md: 'left' },
            pb: 2.5,
            mb: { xs: 3, md: 4.5 },
            borderBottom: `1.5px solid ${colors.border}`,
            gap: 2.5,
            width: '100%',
            boxSizing: 'border-box',
          }}
        >
          <Box sx={{ width: '100%', boxSizing: 'border-box' }}>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: { xs: 'center', md: 'flex-start' },
                gap: 1,
                mb: 1,
                flexWrap: 'wrap',
              }}
            >
              <GoogleIcon sx={{ fontSize: { xs: 15, sm: 18 }, color: colors.gold }} />
              <Typography variant="caption" sx={{ fontFamily: 'monospace', color: colors.gold, letterSpacing: { xs: '0.08em', sm: '0.2em' }, fontWeight: 800, fontSize: { xs: '0.58rem', sm: '0.74rem' } }}>
                GOOGLE ID & QR PORTAL • GUEST REVIEWS
              </Typography>
            </Box>

            <Typography variant="h3" sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, fontSize: { xs: '1.35rem', sm: '1.9rem', md: '3.3rem' }, lineHeight: 1.2, color: colors.textPrimary, wordBreak: 'break-word' }}>
              Google Identity, QR Code & Live Reviews
            </Typography>

            <Typography variant="body2" sx={{ color: colors.sage, mt: 0.8, fontSize: { xs: '0.78rem', sm: '0.94rem' }, fontWeight: 500, wordBreak: 'break-word' }}>
              • Scan QR or click Google ID to submit hotel reviews. Check public feedback anytime.
            </Typography>
          </Box>

          <Button
            variant="contained"
            onClick={() => setOpenPublicReviewsModal(true)}
            startIcon={<ForumIcon sx={{ fontSize: 16 }} />}
            sx={{
              backgroundColor: colors.surfaceElevated,
              color: colors.gold,
              border: `1.5px solid ${colors.border}`,
              fontFamily: 'monospace',
              fontSize: { xs: '0.7rem', sm: '0.75rem' },
              fontWeight: 700,
              py: 1.1,
              px: 3,
              borderRadius: '25px',
              width: { xs: '100%', md: 'auto' },
              flexShrink: 0,
              '&:hover': { backgroundColor: 'rgba(200, 176, 132, 0.15)' },
            }}
          >
            View All Reviews ({reviewsList.length})
          </Button>
        </Box>

        {/* MAIN RESPONSIVE CONTAINER CARD */}
        <Box
          sx={{
            borderRadius: { xs: '16px', sm: '24px', md: '30px' },
            backgroundColor: colors.surfaceDeep,
            border: `2px solid ${colors.border}`,
            p: { xs: 2, sm: 4, md: 5 },
            boxShadow: '0 20px 50px rgba(0,0,0,0.8)',
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
            gap: { xs: 3, md: 4 },
            alignItems: 'center',
            width: '100%',
            boxSizing: 'border-box',
          }}
        >
          {/* QR CODE BOX */}
          <Box
            sx={{
              p: { xs: 2, sm: 3 },
              borderRadius: '16px',
              backgroundColor: colors.surfaceElevated,
              border: `1.5px solid ${colors.border}`,
              textAlign: 'center',
              width: '100%',
              boxSizing: 'border-box',
            }}
          >
            <Box
              onClick={() => setOpenReviewModal(true)}
              sx={{
                width: { xs: 110, sm: 130 },
                height: { xs: 110, sm: 130 },
                mx: 'auto',
                mb: 2,
                borderRadius: '16px',
                backgroundColor: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                boxShadow: `0 0 20px ${colors.goldGlow}`,
                transition: 'transform 0.3s ease',
                '&:hover': { transform: 'scale(1.05)' },
              }}
            >
              <QrCode2Icon sx={{ fontSize: { xs: 70, sm: 95 }, color: '#0B0A0F' }} />
            </Box>

            <Typography variant="caption" sx={{ fontFamily: 'monospace', color: colors.gold, fontWeight: 700, display: 'block', mb: 1, fontSize: { xs: '0.58rem', sm: '0.72rem' } }}>
              TAP QR CODE OR GOOGLE ID TO GIVE REVIEW
            </Typography>

            <Button
              variant="contained"
              onClick={() => setOpenReviewModal(true)}
              startIcon={<GoogleIcon sx={{ fontSize: { xs: 15, sm: 18 } }} />}
              sx={{
                backgroundColor: colors.gold,
                color: '#0B0A0F',
                fontWeight: 800,
                fontFamily: 'monospace',
                fontSize: { xs: '0.6rem', sm: '0.78rem' },
                py: { xs: 1, sm: 1.2 },
                px: 1,
                borderRadius: '10px',
                textTransform: 'none',
                width: '100%',
                boxSizing: 'border-box',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
                boxShadow: `0 6px 20px ${colors.goldGlow}`,
                '&:hover': { backgroundColor: colors.goldLight },
              }}
            >
              alpine.palace.google@gmail.com
            </Button>
          </Box>

          {/* RIGHT TEXT CONTENT */}
          <Box sx={{ width: '100%', boxSizing: 'border-box', textAlign: { xs: 'center', md: 'left' } }}>
            <Typography variant="h4" sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, mb: 1.2, fontSize: { xs: '1.25rem', sm: '1.6rem', md: '1.8rem' }, color: colors.textPrimary, wordBreak: 'break-word' }}>
              Share Your Hotel Experience
            </Typography>
            <Typography variant="body2" sx={{ color: colors.textMuted, lineHeight: 1.7, fontSize: { xs: '0.82rem', sm: '0.94rem' }, wordBreak: 'break-word' }}>
              We value your stay! Tell us how you felt about our room services, dining, spa, and emergency units. Click the Google ID or scan the QR code to open the review portal instantly.
            </Typography>
          </Box>
        </Box>
      </Container>

      {/* 100% RESPONSIVE FIXED REVIEW SUBMISSION MODAL */}
      <Dialog
        open={openReviewModal}
        onClose={() => setOpenReviewModal(false)}
        fullWidth
        maxWidth="xs"
        BackdropProps={{ sx: { backgroundColor: 'rgba(0, 0, 0, 0.95)', backdropFilter: 'blur(14px)' } }}
        PaperProps={{
          sx: {
            backgroundColor: colors.surfaceDeep,
            color: colors.textPrimary,
            border: `2px solid ${colors.gold}`,
            borderRadius: { xs: '16px', sm: '24px' },
            mx: 'auto',
            my: 'auto',
            p: { xs: 2.5, sm: 3.5 },
            boxSizing: 'border-box',
          },
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2, mb: 2 }}>
          <RateReviewIcon sx={{ color: colors.gold, fontSize: { xs: 22, sm: 26 } }} />
          <Typography variant="h5" sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, color: colors.textPrimary, fontSize: { xs: '1.1rem', sm: '1.4rem' } }}>
            Submit Hotel Review
          </Typography>
        </Box>

        <Box component="form" onSubmit={handleReviewSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2, width: '100%', boxSizing: 'border-box' }}>
          <TextField
            label="Your Full Name"
            required
            fullWidth
            autoComplete="off"
            size="small"
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
            InputLabelProps={{ style: { color: colors.textMuted } }}
            sx={{
              input: {
                color: colors.textPrimary,
                WebkitBoxShadow: '0 0 0 1000px #13111A inset',
                WebkitTextFillColor: '#FFFFFF',
              },
              '& .MuiOutlinedInput-root': {
                '& fieldset': { borderColor: colors.border },
                '&:hover fieldset': { borderColor: colors.gold },
                '&.Mui-focused fieldset': { borderColor: colors.gold },
              },
            }}
          />

          <TextField
            label="Your Gmail / Email ID"
            type="email"
            required
            fullWidth
            autoComplete="off"
            size="small"
            value={guestEmail}
            onChange={(e) => setGuestEmail(e.target.value)}
            InputLabelProps={{ style: { color: colors.textMuted } }}
            sx={{
              input: {
                color: colors.textPrimary,
                WebkitBoxShadow: '0 0 0 1000px #13111A inset',
                WebkitTextFillColor: '#FFFFFF',
              },
              '& .MuiOutlinedInput-root': {
                '& fieldset': { borderColor: colors.border },
                '&:hover fieldset': { borderColor: colors.gold },
                '&.Mui-focused fieldset': { borderColor: colors.gold },
              },
            }}
          />

          <Box>
            <Typography variant="caption" sx={{ color: colors.textMuted, display: 'block', mb: 0.5 }}>
              Rating (1 to 5 Stars)
            </Typography>
            <Rating
              value={rating}
              onChange={(e, val) => setRating(val)}
              sx={{ color: colors.gold, '& .MuiRating-iconEmpty': { color: '#FFFFFF' } }}
            />
          </Box>

          <TextField
            label="Hotel Services & Stay Description"
            multiline
            rows={3}
            required
            fullWidth
            autoComplete="off"
            placeholder="How were the rooms, food, services, and staff?"
            value={serviceFeedback}
            onChange={(e) => setServiceFeedback(e.target.value)}
            InputLabelProps={{ style: { color: colors.textMuted } }}
            sx={{
              textarea: {
                color: colors.textPrimary,
                WebkitBoxShadow: '0 0 0 1000px #13111A inset',
                WebkitTextFillColor: '#FFFFFF',
              },
              '& .MuiOutlinedInput-root': {
                '& fieldset': { borderColor: colors.border },
                '&:hover fieldset': { borderColor: colors.gold },
                '&.Mui-focused fieldset': { borderColor: colors.gold },
              },
            }}
          />

          <Button
            type="submit"
            variant="contained"
            sx={{ backgroundColor: colors.gold, color: '#0B0A0F', fontWeight: 800, py: 1.2, borderRadius: '10px', textTransform: 'uppercase', mt: 1 }}
          >
            Submit Review
          </Button>
        </Box>
      </Dialog>

      {/* PUBLIC REVIEWS MODAL */}
      <Dialog
        open={openPublicReviewsModal}
        onClose={() => setOpenPublicReviewsModal(false)}
        fullWidth
        maxWidth="md"
        BackdropProps={{ sx: { backgroundColor: 'rgba(0, 0, 0, 0.95)', backdropFilter: 'blur(14px)' } }}
        PaperProps={{
          sx: {
            backgroundColor: colors.surfaceDeep,
            color: colors.textPrimary,
            border: `2px solid ${colors.gold}`,
            borderRadius: { xs: '16px', sm: '24px' },
            mx: 'auto',
            my: 'auto',
            p: { xs: 2.5, sm: 3.5 },
            boxSizing: 'border-box',
          },
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2.5, pb: 1.5, borderBottom: `1.5px solid ${colors.borderSubtle}` }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <ForumIcon sx={{ color: colors.gold, fontSize: { xs: 20, sm: 24 } }} />
            <Typography variant="h5" sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, color: colors.textPrimary, fontSize: { xs: '1rem', sm: '1.3rem' } }}>
              All Guest Reviews
            </Typography>
          </Box>
          <Button size="small" onClick={() => setOpenPublicReviewsModal(false)} sx={{ color: colors.gold, fontFamily: 'monospace', minWidth: 'auto', p: 0.5 }}>
            Close
          </Button>
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, maxHeight: '60vh', overflowY: 'auto', pr: 0.5 }}>
          {reviewsList.map((rev) => (
            <Box
              key={rev.id}
              sx={{
                backgroundColor: colors.surfaceElevated,
                border: `1.5px solid ${colors.borderSubtle}`,
                borderRadius: '12px',
                p: { xs: 2, sm: 2.2 },
                display: 'flex',
                flexDirection: 'column',
                gap: 0.8,
                boxShadow: '0 4px 15px rgba(0,0,0,0.5)',
                width: '100%',
                boxSizing: 'border-box',
              }}
            >
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 1 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 700, color: colors.gold, fontSize: { xs: '0.85rem', sm: '0.98rem' }, wordBreak: 'break-word' }}>
                  {rev.name}
                </Typography>
                <Box sx={{ display: 'flex', gap: 0.2 }}>
                  {[...Array(rev.rating)].map((_, i) => (
                    <StarIcon key={i} sx={{ color: colors.gold, fontSize: { xs: 13, sm: 15 } }} />
                  ))}
                </Box>
              </Box>
              
              <Typography
                sx={{
                  color: '#FFFFFF',
                  fontSize: { xs: '0.82rem', sm: '0.92rem' },
                  lineHeight: 1.5,
                  wordBreak: 'break-word',
                }}
              >
                {rev.feedback}
              </Typography>

              <Typography variant="caption" sx={{ color: colors.textMuted, fontSize: '0.7rem', fontFamily: 'monospace' }}>
                Verified Stay • {rev.date}
              </Typography>
            </Box>
          ))}
        </Box>
      </Dialog>

      {/* SUCCESS DIALOG - CENTERED */}
      <Dialog
        open={successDialog}
        onClose={() => setSuccessDialog(false)}
        fullWidth
        maxWidth="xs"
        PaperProps={{
          sx: {
            backgroundColor: colors.surfaceDeep,
            color: colors.textPrimary,
            border: `2px solid ${colors.gold}`,
            borderRadius: '20px',
            mx: 'auto',
            my: 'auto',
            p: { xs: 3, sm: 3.5 },
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
          },
        }}
      >
        <CheckCircleOutlineIcon sx={{ color: colors.gold, fontSize: 46, mb: 1.2 }} />
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, color: colors.textPrimary, fontSize: { xs: '1.05rem', sm: '1.2rem' } }}>
          Review Submitted Successfully!
        </Typography>
        <Typography variant="body2" sx={{ color: colors.textMuted, mb: 2.5, fontSize: { xs: '0.78rem', sm: '0.86rem' }, lineHeight: 1.5 }}>
          Your review is now live in the public guest feed.
        </Typography>
        <Button
          variant="contained"
          onClick={() => setSuccessDialog(false)}
          sx={{
            backgroundColor: colors.gold,
            color: '#0B0A0F',
            fontWeight: 800,
            py: 1,
            px: 3.5,
            borderRadius: '10px',
            '&:hover': { backgroundColor: colors.goldLight },
          }}
        >
          OK
        </Button>
      </Dialog>
    </Box>
  );
}