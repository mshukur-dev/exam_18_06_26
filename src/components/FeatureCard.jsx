import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

const FeatureCard = ({ 
  bgColor, 
  title, 
  subtitle, 
  titleColor = '#000', 
  subtitleColor = '#444', 
  hasButton = false, 
  buttonText = 'View More',
  bgImage, 
  children 
}) => {
  return (
    <Box sx={{ 
      backgroundColor: bgColor, 
      borderRadius: '24px', 
      padding: '32px',
      position: 'relative',
      overflow: 'hidden',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      backgroundImage: bgImage ? `url(${bgImage})` : 'none',
      backgroundPosition: 'right bottom',
      backgroundRepeat: 'no-repeat',
      boxShadow: 'none'
    }}>
      <Typography variant="h5" sx={{ fontWeight: 700, color: titleColor, mb: '8px', zIndex: 2 }}>
        {title}
      </Typography>
      <Typography variant="body2" sx={{ color: subtitleColor, mb: '24px', maxWidth: '280px', zIndex: 2, lineHeight: 1.5 }}>
        {subtitle}
      </Typography>
      {children && (
        <Box sx={{ mt: 'auto', display: 'flex', flexDirection: 'column', gap: '16px', zIndex: 2 }}>
          {children}
        </Box>
      )}
      {hasButton && (
        <Button 
          variant="contained" 
          endIcon={<ArrowForwardIcon />}
          sx={{ 
            backgroundColor: '#FEFA17', 
            color: '#000', 
            borderRadius: '50px',
            textTransform: 'none',
            fontWeight: 600,
            fontSize: '14px',
            px: '24px',
            py: '10px',
            width: 'fit-content',
            marginTop: 'auto',
            boxShadow: 'none',
            zIndex: 2,
            '&:hover': { backgroundColor: '#e5e015', boxShadow: 'none' }
          }}
        >
          {buttonText}
        </Button>
      )}
    </Box>
  );
};

export default FeatureCard;