import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Button,
  IconButton,
  Menu,
  MenuItem,
  Container,
  Badge,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Tooltip,
  Switch,
} from '@mui/material';

// Clean Minimal Icons
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import CalendarTodayOutlinedIcon from '@mui/icons-material/CalendarTodayOutlined';
import RateReviewIcon from '@mui/icons-material/RateReview';

const NAV_ITEMS = [
  { id: 'stays', label: 'Stays', index: '01' },
  { id: 'banquets', label: 'Banquets', index: '02' },
  { id: 'workspace', label: 'Work Space', index: '03' },
  { id: 'library', label: 'Library', index: '04' },
  { id: 'dining', label: 'Dining', index: '05' },
  { id: 'services', label: 'Room Service', index: '06' },
  { id: 'facilities', label: 'Facilities', index: '07' },
];
export default function Navbar({
  activePage = 'stays',
  onNavigate = () => { },
  isDarkMode = true,
  setIsDarkMode = () => { },
}) {

  const navigate = useNavigate();

  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [profileAnchor, setProfileAnchor] = useState(null);

  // Modals state
  const [openBookModal, setOpenBookModal] = useState(false);
  const [openAuthModal, setOpenAuthModal] = useState(false);

  // Muted Slate Palette (No Pure White - Matches Hero Section perfectly)
  const currentTheme = {
    bgNavbar: isDarkMode ? 'rgba(18, 17, 22, 0.95)' : 'rgba(32, 29, 38, 0.95)',
    bgCard: isDarkMode ? '#232027' : '#2C2834',
    bgCanvas: isDarkMode ? '#121116' : '#201D26',
    textPrimary: '#F5F3F7',
    textSecondary: isDarkMode ? '#AAA3AD' : '#C2BCC7',
    primaryAccent: '#8B7A9E',
    sageAccent: '#9DAF9A',
    borderColor: isDarkMode ? 'rgba(139, 122, 158, 0.18)' : 'rgba(139, 122, 158, 0.28)',
    inputBg: isDarkMode ? 'rgba(18, 17, 22, 0.85)' : 'rgba(25, 22, 30, 0.88)',
  };

const handleNavigate = (pageId) => {
  onNavigate(pageId);

  if (pageId === 'banquets') {
    navigate('/banquets');
  }

  setMobileDrawerOpen(false);
  setProfileAnchor(null);
};

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          backgroundColor: currentTheme.bgNavbar,
          backdropFilter: 'blur(20px)',
          borderBottom: `1px solid ${currentTheme.borderColor}`,
          transition: 'all 0.3s ease',
          py: 0.5,
        }}
      >
        <Container maxWidth="xl">
          <Toolbar disableGutters sx={{ minHeight: '74px', display: 'flex', justifyContent: 'space-between' }}>

            {/* 1. LEFT SIDE: [Mobile Toggle on Small Devices] + Logo + Brand Title */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>

              {/* Menu Button - ONLY VISIBLE ON SMALL DEVICES */}
              <IconButton
                onClick={() => setMobileDrawerOpen(true)}
                sx={{
                  display: { xs: 'flex', md: 'none' },
                  color: currentTheme.textPrimary,
                  backgroundColor: currentTheme.bgCard,
                  borderRadius: '10px',
                  width: 42,
                  height: 42,
                  border: `1px solid ${currentTheme.borderColor}`,
                  '&:hover': {
                    borderColor: currentTheme.sageAccent,
                    color: currentTheme.sageAccent,
                  },
                }}
              >
                <MenuIcon fontSize="small" />
              </IconButton>

              {/* Brand Logo & Name */}
              <Box
                onClick={() => handleNavigate('home')}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1.5,
                  cursor: 'pointer',
                  userSelect: 'none',
                }}
              >
                {/* Logo Box */}
                <Box
                  sx={{
                    width: 42,
                    height: 42,
                    borderRadius: '10px',
                    backgroundColor: currentTheme.bgCard,
                    border: `1px solid ${currentTheme.borderColor}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      borderColor: currentTheme.sageAccent,
                    },
                  }}
                >
                  <svg width="22" height="22" viewBox="0 0 32 32" fill="none">
                    <path
                      d="M16 4L5 26H11.5L16 16.5L20.5 26H27L16 4Z"
                      fill={currentTheme.primaryAccent}
                    />
                    <path
                      d="M16 12L19 19.5H13L16 12Z"
                      fill={currentTheme.bgCard}
                    />
                    <path
                      d="M16 4L13.5 14H18.5L16 4Z"
                      fill={currentTheme.sageAccent}
                      opacity="0.9"
                    />
                  </svg>
                </Box>

                {/* Brand Text */}
                <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                  <Typography
                    variant="h5"
                    sx={{
                      fontFamily: '"Cinzel", "Playfair Display", serif',
                      fontWeight: 700,
                      letterSpacing: '0.25em',
                      color: currentTheme.textPrimary,
                      fontSize: { xs: '1.15rem', md: '1.35rem' },
                      lineHeight: 1,
                    }}
                  >
                    ALPINE
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{
                      fontFamily: 'monospace',
                      fontSize: '0.58rem',
                      letterSpacing: '0.28em',
                      color: currentTheme.sageAccent,
                      mt: 0.4,
                      textTransform: 'uppercase',
                    }}
                  >
                    Resort & Living
                  </Typography>
                </Box>
              </Box>
            </Box>

            {/* 2. CENTER: Navigation Links (Desktop Only) */}
            <Box
              sx={{
                display: { xs: 'none', md: 'flex' },
                alignItems: 'center',
                gap: { md: 2, lg: 3 },
              }}
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activePage === item.id;
                return (
                  <Button
                    key={item.id}
                    onClick={() => handleNavigate(item.id)}
                    disableRipple
                    sx={{
                      position: 'relative',
                      color: isActive ? currentTheme.textPrimary : currentTheme.textSecondary,
                      fontSize: '0.86rem',
                      fontWeight: isActive ? 600 : 500,
                      textTransform: 'none',
                      letterSpacing: '0.04em',
                      px: 1.2,
                      py: 0.8,
                      borderRadius: '6px',
                      transition: 'all 0.25s ease',
                      '&:hover': {
                        color: currentTheme.textPrimary,
                        backgroundColor: 'rgba(139, 122, 158, 0.08)',
                        transform: 'translateY(-1px)',
                      },
                      '&::after': isActive
                        ? {
                          content: '""',
                          position: 'absolute',
                          bottom: 2,
                          left: '20%',
                          width: '60%',
                          height: '2px',
                          backgroundColor: currentTheme.primaryAccent,
                          borderRadius: '2px',
                        }
                        : {},
                    }}
                  >
                    {item.label}
                  </Button>
                );
              })}
            </Box>

            {/* 3. RIGHT CONTROLS: Desktop has Full Set, Mobile has ONLY Login */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2 }}>

              {/* Light / Dark Mode Toggle (Desktop Only) */}
              <Tooltip title={isDarkMode ? 'Slate Warm Mode' : 'Obsidian Dark Mode'}>
                <IconButton
                  onClick={() => setIsDarkMode(!isDarkMode)}
                  sx={{
                    display: { xs: 'none', md: 'inline-flex' },
                    color: currentTheme.textPrimary,
                    backgroundColor: currentTheme.bgCard,
                    border: `1px solid ${currentTheme.borderColor}`,
                    borderRadius: '10px',
                    width: 42,
                    height: 42,
                    transition: 'all 0.25s ease',
                    '&:hover': {
                      borderColor: currentTheme.sageAccent,
                      color: currentTheme.sageAccent,
                      transform: 'translateY(-1px)',
                    },
                  }}
                >
                  {isDarkMode ? (
                    <LightModeOutlinedIcon fontSize="small" />
                  ) : (
                    <DarkModeOutlinedIcon fontSize="small" />
                  )}
                </IconButton>
              </Tooltip>

              {/* Wishlist Button with Badge (Desktop Only) */}
              <Tooltip title="Saved Sanctuary">
                <IconButton
                  onClick={() => handleNavigate('wishlist')}
                  sx={{
                    display: { xs: 'none', md: 'inline-flex' },
                    color: currentTheme.textPrimary,
                    backgroundColor: currentTheme.bgCard,
                    border: `1px solid ${currentTheme.borderColor}`,
                    borderRadius: '10px',
                    width: 42,
                    height: 42,
                    transition: 'all 0.25s ease',
                    '&:hover': {
                      borderColor: currentTheme.primaryAccent,
                      color: currentTheme.primaryAccent,
                      transform: 'translateY(-1px)',
                    },
                  }}
                >
                  <Badge
                    badgeContent={2}
                    sx={{
                      '& .MuiBadge-badge': {
                        backgroundColor: currentTheme.primaryAccent,
                        color: '#121116',
                        fontSize: '0.62rem',
                        fontWeight: 700,
                        height: 16,
                        minWidth: 16,
                      },
                    }}
                  >
                    <FavoriteBorderIcon fontSize="small" />
                  </Badge>
                </IconButton>
              </Tooltip>

              {/* Review Icon Button connected with modal trigger signal and smooth scroll */}
              <Tooltip title="Guest Reviews & Feedback">
                <IconButton
                  onClick={() => {
                    window.dispatchEvent(new Event('open-reviews-modal'));
                    const section = document.getElementById('grand-guest-memoirs-section');
                    if (section) {
                      section.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  sx={{
                    color: '#F6F4F8',
                    backgroundColor: '#1C1826',
                    border: '1px solid rgba(200, 176, 132, 0.28)',
                    borderRadius: '16px',
                    width: 44,
                    height: 44,
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      backgroundColor: '#2C273A',
                      borderColor: '#C8B084',
                    },
                  }}
                >
                  <Badge
                    badgeContent={3}
                    sx={{
                      '& .MuiBadge-badge': {
                        backgroundColor: '#C8B084',
                        color: '#0B0A0F',
                        fontSize: '0.62rem',
                        fontWeight: 700,
                        height: 16,
                        minWidth: 16,
                      },
                    }}
                  >
                    <RateReviewIcon sx={{ fontSize: 20 }} />
                  </Badge>
                </IconButton>
              </Tooltip>

              {/* Login / Profile Trigger (VISIBLE ON ALL SCREENS) */}
              <Tooltip title="Account & Portal">
                <IconButton
                  onClick={(e) => setProfileAnchor(e.currentTarget)}
                  sx={{
                    color: currentTheme.textPrimary,
                    backgroundColor: currentTheme.bgCard,
                    border: `1px solid ${currentTheme.borderColor}`,
                    borderRadius: '10px',
                    width: 42,
                    height: 42,
                    transition: 'all 0.25s ease',
                    '&:hover': {
                      borderColor: currentTheme.primaryAccent,
                      color: currentTheme.primaryAccent,
                      transform: 'translateY(-1px)',
                    },
                  }}
                >
                  <PersonOutlineIcon fontSize="small" />
                </IconButton>
              </Tooltip>

              {/* Book Stay CTA Button (Desktop Only) */}
              <Button
                variant="contained"
                onClick={() => setOpenBookModal(true)}
                sx={{
                  display: { xs: 'none', md: 'inline-flex' },
                  backgroundColor: currentTheme.primaryAccent,
                  color: '#121116',
                  fontWeight: 700,
                  fontSize: '0.8rem',
                  letterSpacing: '0.06em',
                  px: 2.2,
                  py: 1,
                  borderRadius: '10px',
                  boxShadow: 'none',
                  transition: 'all 0.25s ease',
                  '&:hover': {
                    backgroundColor: currentTheme.sageAccent,
                    boxShadow: '0 4px 14px rgba(157, 175, 154, 0.25)',
                    transform: 'translateY(-1px)',
                  },
                }}
              >
                Book Stay
              </Button>
            </Box>

            {/* Profile Dropdown Menu */}
            <Menu
              anchorEl={profileAnchor}
              open={Boolean(profileAnchor)}
              onClose={() => setProfileAnchor(null)}
              PaperProps={{
                sx: {
                  mt: 1.5,
                  minWidth: 210,
                  backgroundColor: currentTheme.bgCard,
                  color: currentTheme.textPrimary,
                  border: `1px solid ${currentTheme.borderColor}`,
                  borderRadius: '10px',
                  boxShadow: '0 16px 36px rgba(0,0,0,0.5)',
                },
              }}
            >
              <MenuItem
                onClick={() => {
                  setProfileAnchor(null);
                  setOpenAuthModal(true);
                }}
                sx={{ fontSize: '0.85rem', py: 1.2, color: currentTheme.primaryAccent, fontWeight: 700 }}
              >
                Sign In / Register
              </MenuItem>
              <Divider sx={{ borderColor: currentTheme.borderColor, my: 0.5 }} />
              <MenuItem onClick={() => handleNavigate('profile')} sx={{ fontSize: '0.85rem', py: 1, color: currentTheme.textPrimary }}>
                My Profile
              </MenuItem>
              <MenuItem onClick={() => handleNavigate('my-bookings')} sx={{ fontSize: '0.85rem', py: 1, color: currentTheme.textPrimary }}>
                My Bookings & Stays
              </MenuItem>
              <MenuItem onClick={() => handleNavigate('services')} sx={{ fontSize: '0.85rem', py: 1, color: currentTheme.textPrimary }}>
                Room Service Orders
              </MenuItem>
              <Divider sx={{ borderColor: currentTheme.borderColor, my: 0.5 }} />
             
            </Menu>
          </Toolbar>
        </Container>

        {/* 4. Responsive Mobile Drawer */}
        <Drawer
          anchor="left"
          open={mobileDrawerOpen}
          onClose={() => setMobileDrawerOpen(false)}
          PaperProps={{
            sx: {
              width: 300,
              backgroundColor: currentTheme.bgCanvas,
              color: currentTheme.textPrimary,
              p: 3,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              borderRight: `1px solid ${currentTheme.borderColor}`,
            },
          }}
        >
          <Box>
            {/* Header */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Typography variant="h6" sx={{ fontFamily: '"Cinzel", serif', letterSpacing: '0.15em' }}>
                ALPINE
              </Typography>
              <IconButton onClick={() => setMobileDrawerOpen(false)} sx={{ color: currentTheme.textSecondary }}>
                <CloseIcon fontSize="small" />
              </IconButton>
            </Box>

            {/* Mobile Drawer Settings: Theme Mode Toggle */}
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                p: 1.5,
                borderRadius: '10px',
                backgroundColor: currentTheme.bgCard,
                border: `1px solid ${currentTheme.borderColor}`,
                mb: 1.5,
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                {isDarkMode ? (
                  <DarkModeOutlinedIcon sx={{ fontSize: 19, color: currentTheme.primaryAccent }} />
                ) : (
                  <LightModeOutlinedIcon sx={{ fontSize: 19, color: currentTheme.sageAccent }} />
                )}
                <Typography variant="body2" sx={{ fontSize: '0.8rem', fontWeight: 600 }}>
                  {isDarkMode ? 'Obsidian Dark' : 'Slate Warm'}
                </Typography>
              </Box>
              <Switch
                size="small"
                checked={!isDarkMode}
                onChange={() => setIsDarkMode(!isDarkMode)}
                sx={{
                  '& .MuiSwitch-switchBase.Mui-checked': {
                    color: currentTheme.sageAccent,
                  },
                  '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                    backgroundColor: currentTheme.sageAccent,
                  },
                }}
              />
            </Box>

            {/* Mobile Drawer Settings: Wishlist */}
            <Box
              onClick={() => handleNavigate('wishlist')}
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                p: 1.5,
                borderRadius: '10px',
                backgroundColor: currentTheme.bgCard,
                border: `1px solid ${currentTheme.borderColor}`,
                cursor: 'pointer',
                mb: 2.5,
                '&:hover': { borderColor: currentTheme.sageAccent },
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2 }}>
                <FavoriteBorderIcon sx={{ fontSize: 19, color: currentTheme.sageAccent }} />
                <Typography variant="body2" sx={{ fontSize: '0.82rem', fontWeight: 600 }}>
                  Saved Sanctuary
                </Typography>
              </Box>
              <Badge
                badgeContent={2}
                sx={{
                  '& .MuiBadge-badge': {
                    backgroundColor: currentTheme.primaryAccent,
                    color: '#121116',
                    fontSize: '0.62rem',
                    fontWeight: 700,
                  },
                }}
              />
            </Box>

            <Divider sx={{ borderColor: currentTheme.borderColor, mb: 2 }} />

            {/* Navigation Links inside Drawer */}
            <List disablePadding>
              {NAV_ITEMS.map((item) => (
                <ListItem
                  button
                  key={item.id}
                  onClick={() => handleNavigate(item.id)}
                  sx={{
                    py: 1.3,
                    px: 1.5,
                    borderRadius: '8px',
                    mb: 0.8,
                    backgroundColor: activePage === item.id ? currentTheme.bgCard : 'transparent',
                    border: activePage === item.id ? `1px solid ${currentTheme.primaryAccent}` : '1px solid transparent',
                  }}
                >
                  <ListItemText
                    primary={item.label}
                    primaryTypographyProps={{
                      fontSize: '0.88rem',
                      fontWeight: activePage === item.id ? 700 : 500,
                      color: activePage === item.id ? currentTheme.textPrimary : currentTheme.textSecondary,
                    }}
                  />
                  <Typography variant="caption" sx={{ fontFamily: 'monospace', color: currentTheme.sageAccent }}>
                    {item.index}
                  </Typography>
                </ListItem>
              ))}
            </List>
          </Box>

          {/* Book Stay at Bottom of Mobile Drawer */}
          <Box sx={{ pt: 2, borderTop: `1px solid ${currentTheme.borderColor}` }}>
            <Button
              fullWidth
              variant="contained"
              onClick={() => {
                setMobileDrawerOpen(false);
                setOpenBookModal(true);
              }}
              sx={{
                backgroundColor: currentTheme.primaryAccent,
                color: '#121116',
                fontWeight: 700,
                py: 1.2,
                borderRadius: '8px',
                '&:hover': { backgroundColor: currentTheme.sageAccent },
              }}
            >
              Book Stay
            </Button>
          </Box>
        </Drawer>
      </AppBar>

      {/* QUICK BOOK STAY MODAL */}
      <Dialog
        open={openBookModal}
        onClose={() => setOpenBookModal(false)}
        PaperProps={{
          sx: {
            backgroundColor: currentTheme.bgCard,
            color: currentTheme.textPrimary,
            border: `1px solid ${currentTheme.borderColor}`,
            borderRadius: '12px',
            maxWidth: 420,
            width: '100%',
            p: 1.5,
          },
        }}
      >
        <DialogTitle sx={{ fontFamily: '"Cinzel", serif', display: 'flex', alignItems: 'center', gap: 1 }}>
          <CalendarTodayOutlinedIcon sx={{ color: currentTheme.sageAccent }} /> Quick Reservation
        </DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
          <TextField
            label="Check-in Date"
            type="date"
            defaultValue="2026-10-01"
            InputLabelProps={{ shrink: true }}
            fullWidth
            size="small"
            sx={{
              backgroundColor: currentTheme.inputBg,
              borderRadius: '8px',
              '& .MuiOutlinedInput-notchedOutline': { borderColor: currentTheme.borderColor },
              '& .MuiInputBase-input': { color: currentTheme.textPrimary },
            }}
          />
          <TextField
            label="Check-out Date"
            type="date"
            defaultValue="2026-10-04"
            InputLabelProps={{ shrink: true }}
            fullWidth
            size="small"
            sx={{
              backgroundColor: currentTheme.inputBg,
              borderRadius: '8px',
              '& .MuiOutlinedInput-notchedOutline': { borderColor: currentTheme.borderColor },
              '& .MuiInputBase-input': { color: currentTheme.textPrimary },
            }}
          />
          <TextField
            label="Total Guests"
            type="number"
            defaultValue={2}
            fullWidth
            size="small"
            sx={{
              backgroundColor: currentTheme.inputBg,
              borderRadius: '8px',
              '& .MuiOutlinedInput-notchedOutline': { borderColor: currentTheme.borderColor },
              '& .MuiInputBase-input': { color: currentTheme.textPrimary },
            }}
          />
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setOpenBookModal(false)} sx={{ color: currentTheme.textSecondary }}>
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={() => {
              setOpenBookModal(false);
              handleNavigate('stays');
            }}
            sx={{
              backgroundColor: currentTheme.primaryAccent,
              color: '#121116',
              fontWeight: 700,
              '&:hover': { backgroundColor: currentTheme.sageAccent },
            }}
          >
            Find Rooms
          </Button>
        </DialogActions>
      </Dialog>

      {/* AUTHENTICATION / LOGIN MODAL */}
      <Dialog
        open={openAuthModal}
        onClose={() => setOpenAuthModal(false)}
        PaperProps={{
          sx: {
            backgroundColor: currentTheme.bgCard,
            color: currentTheme.textPrimary,
            border: `1px solid ${currentTheme.borderColor}`,
            borderRadius: '12px',
            maxWidth: 400,
            width: '100%',
            p: 1.5,
          },
        }}
      >
        <DialogTitle sx={{ fontFamily: '"Cinzel", serif', textAlign: 'center' }}>
          Welcome to ALPINE
        </DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
          <TextField
            label="Email or Booking ID"
            type="email"
            placeholder="guest@alpine.com"
            fullWidth
            size="small"
            sx={{
              backgroundColor: currentTheme.inputBg,
              borderRadius: '8px',
              '& .MuiOutlinedInput-notchedOutline': { borderColor: currentTheme.borderColor },
              '& .MuiInputBase-input': { color: currentTheme.textPrimary },
            }}
          />
          <TextField
            label="Access Password"
            type="password"
            fullWidth
            size="small"
            sx={{
              backgroundColor: currentTheme.inputBg,
              borderRadius: '8px',
              '& .MuiOutlinedInput-notchedOutline': { borderColor: currentTheme.borderColor },
              '& .MuiInputBase-input': { color: currentTheme.textPrimary },
            }}
          />
        </DialogContent>
        <DialogActions sx={{ p: 2, flexDirection: 'column', gap: 1 }}>
          <Button
            fullWidth
            variant="contained"
            onClick={() => setOpenAuthModal(false)}
            sx={{
              backgroundColor: currentTheme.primaryAccent,
              color: '#121116',
              fontWeight: 700,
              py: 1,
              '&:hover': { backgroundColor: currentTheme.sageAccent },
            }}
          >
            Authenticate
          </Button>
          <Button onClick={() => setOpenAuthModal(false)} sx={{ color: currentTheme.textSecondary, fontSize: '0.75rem' }}>
            Close Window
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}