import React from 'react';
import AppLayout from '../components/layout/AppLayout';
import { Box, Typography } from '@mui/material';

const Home = () => (
  <Box
    sx={{
      height: "100%",
      width: "100%",
      backgroundImage: "url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/og_logo%20(1)-2qrsAG55OmC0ljOdpLZakecPYLDW5f.png')",
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      position: 'relative',
      '&::before': {
        content: '""',
        position: 'absolute',
        inset: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        backdropFilter: 'blur(5px)',
      },
    }}
  >
    <Box
      sx={{
        position: 'relative',
        zIndex: 1,
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Typography
        variant="h4"
        component="h1"
        textAlign="center"
        sx={{
          px: 2,
          py: 1,
          fontSize: { xs: '1.65rem', sm: '2.125rem' },
          fontWeight: 800,
          letterSpacing: '-.035em',
          lineHeight: 1.2,
          color: 'transparent',
          background: 'linear-gradient(100deg, #f8fbff 5%, #9eeaf0 52%, #c4d8ff 95%)',
          backgroundClip: 'text',
          WebkitBackgroundClip: 'text',
          textShadow: '0 5px 26px rgba(75,190,210,.22)',
          filter: 'drop-shadow(0 8px 22px rgba(7,18,30,.35))',
        }}
      >
        Select a Friend to Chat
      </Typography>
    </Box>
  </Box>
);

export default AppLayout()(Home);
