import React from 'react';
import { Box, Card, CardMedia, CardContent, Chip, IconButton, Button, Typography } from '@mui/material';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import StarIcon from '@mui/icons-material/Star';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import PeopleOutlineIcon from '@mui/icons-material/Person2';

const RecommendationCard = ({ label, labelBg, title, days, guests, price, image }) => {
  return (
    <Card sx={{ 
      borderRadius: '24px', 
      boxShadow: 'none', 
      border: '1px solid #f0f0f0',
      position: 'relative',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      backgroundColor: '#fff'
    }}>
      <Box sx={{ position: 'relative', height: '220px' }}>
        <CardMedia
          component="img"
          image={image}
          alt={title}
          sx={{ height: '100%', objectFit: 'cover', borderRadius: '24px 24px 0 0' }}
        />
        <Chip 
          label={label} 
          sx={{ 
            position: 'absolute', 
            top: '16px', 
            left: '16px', 
            backgroundColor: labelBg, 
            color: '#ffa000', 
            fontWeight: 600,
            fontSize: '12px',
            height: '26px'
          }} 
        />
        <IconButton sx={{ 
          position: 'absolute', 
          top: '16px', 
          right: '16px', 
          backgroundColor: 'rgba(255,255,255,0.8)',
          '&:hover': { backgroundColor: '#fff' },
          width: '34px',
          height: '34px'
        }}>
          <FavoriteBorderIcon sx={{ fontSize: '18px', color: '#000' }} />
        </IconButton>
        <Box sx={{ 
          position: 'absolute', 
          bottom: '-14px', 
          right: '24px', 
          backgroundColor: '#fff', 
          borderRadius: '20px', 
          px: '12px', 
          py: '4px',
          display: 'flex', 
          alignItems: 'center',
          boxShadow: '0px 4px 10px rgba(0,0,0,0.05)',
          zIndex: 2
        }}>
          <StarIcon sx={{ color: '#ffa000', fontSize: '16px', mr: '4px' }} />
          <Typography variant="body2" sx={{ fontWeight: 700, color: '#000', fontSize: '12px' }}>
            4.96 <Box component="span" sx={{ color: '#888', fontWeight: 400 }}>(672 reviews)</Box>
          </Typography>
        </Box>
      </Box>
      <CardContent sx={{ p: '24px', pt: '28px', flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '18px', mb: '12px', lineHeight: 1.3, color: '#000' }}>
          {title}
        </Typography>
        <Box sx={{ display: 'flex', gap: '16px', mb: '24px' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', color: '#888888' }}>
            <AccessTimeIcon sx={{ fontSize: '16px', mr: '6px' }} />
            <Typography variant="body2" sx={{ fontSize: '13px' }}>{days}</Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', color: '#888888' }}>
            <PeopleOutlineIcon sx={{ fontSize: '16px', mr: '6px' }} />
            <Typography variant="body2" sx={{ fontSize: '13px' }}>{guests}</Typography>
          </Box>
        </Box>
        <Box sx={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6" sx={{ fontWeight: 800, color: '#000', fontSize: '20px' }}>
            {price} <Box component="span" sx={{ fontSize: '14px', color: '#888', fontWeight: 400 }}>/ person</Box>
          </Typography>
          <Button variant="contained" sx={{ 
            backgroundColor: '#f1f1f1', 
            color: '#000', 
            boxShadow: 'none',
            borderRadius: '50px',
            textTransform: 'none',
            fontWeight: 600,
            fontSize: '13px',
            px: '20px',
            '&:hover': { backgroundColor: '#e2e2e2', boxShadow: 'none' }
          }}>
            Book Now
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
};

export default RecommendationCard;