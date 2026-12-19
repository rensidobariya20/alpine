import React from 'react';
import { Container, Box, Typography, Grid, Card, Button } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import EventSeatIcon from '@mui/icons-material/EventSeat';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
import StarRateIcon from '@mui/icons-material/StarRate';

export default function Banquets() {
  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Box sx={{ textAlign: 'center', mb: 6 }}>
        <Typography variant="overline" color="primary" sx={{ letterSpacing: 3, fontWeight: 'bold' }}>
          THE SOVEREIGN ALPINE
        </Typography>
        <Typography variant="h3" component="h1" sx={{ fontWeight: 700, mt: 1, mb: 2 }}>
          Grand Banquets & Ballrooms
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 700, mx: 'auto', fontSize: '1.1rem' }}>
          Exquisite, pillarless halls designed for royal weddings, high-profile corporate galas, and unforgettable celebrations with breathtaking alpine backdrops.
        </Typography>
      </Box>

      <Grid container spacing={4} sx={{ mb: 6 }}>
        <Grid item xs={12} md={4}>
          <Card elevation={2} sx={{ p: 3, height: '100%', borderRadius: 4, background: (theme) => theme.palette.background.paper }}>
            <EventSeatIcon color="primary" sx={{ fontSize: 40, mb: 2 }} />
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 1 }}>Royal Capacity</Typography>
            <Typography variant="body2" color="text.secondary">
              Accommodates up to 800+ guests with flexible seating arrangements, customized stage setups, and grand entryways.
            </Typography>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card elevation={2} sx={{ p: 3, height: '100%', borderRadius: 4, background: (theme) => theme.palette.background.paper }}>
            <RestaurantMenuIcon color="primary" sx={{ fontSize: 40, mb: 2 }} />
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 1 }}>Custom Catering</Typography>
            <Typography variant="body2" color="text.secondary">
              World-class culinary teams offering multi-course global cuisines, live counters, and bespoke bar services.
            </Typography>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card elevation={2} sx={{ p: 3, height: '100%', borderRadius: 4, background: (theme) => theme.palette.background.paper }}>
            <StarRateIcon color="primary" sx={{ fontSize: 40, mb: 2 }} />
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 1 }}>Advanced Tech & AV</Typography>
            <Typography variant="body2" color="text.secondary">
              State-of-the-art surround sound systems, intelligent architectural lighting, and massive LED projection walls.
            </Typography>
          </Card>
        </Grid>
      </Grid>

      <Box 
        sx={{ 
          p: 5, 
          borderRadius: 4, 
          textAlign: 'center', 
          background: (theme) => theme.palette.mode === 'dark' ? 'rgba(192, 132, 252, 0.05)' : 'rgba(192, 132, 252, 0.1)',
          border: '1px solid',
          borderColor: 'primary.main'
        }}
      >
        <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
          Plan Your Next Grand Event With Us
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Our dedicated event managers are ready to bring your vision to life.
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Button variant="contained" color="primary" sx={{ borderRadius: 2, px: 4, textTransform: 'none', fontWeight: 'bold' }}>
            Enquire Now
          </Button>
          <Button component={RouterLink} to="/" variant="outlined" color="inherit" sx={{ borderRadius: 2, px: 4, textTransform: 'none' }}>
            Back to Home
          </Button>
        </Box>
      </Box>
    </Container>
  );
}