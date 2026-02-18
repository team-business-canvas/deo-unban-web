import { useEffect, useState } from 'react';
import { Box, Typography, Fade } from '@mui/material';
import CheckIcon from '@mui/icons-material/Check';

interface ToastProps {
  open: boolean;
  message: string;
  onClose: () => void;
  duration?: number;
}

export default function Toast({ open, message, onClose, duration = 3000 }: ToastProps) {
  useEffect(() => {
    if (open) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [open, duration, onClose]);

  return (
    <Fade in={open} timeout={300}>
      <Box
        sx={{
          position: 'fixed',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          zIndex: 9999,
          display: 'flex',
          alignItems: 'center',
          bgcolor: 'white',
          boxShadow: '0px 10px 20px 0px #0000001A',
          border: '1px solid #E8EAEC',
          borderRadius: '8px',
          py: '0px',
          height: '44px',
          px: '16px',
          minWidth: 'auto',
          justifyContent: 'center',
          gap: '8px',
        }}
      >
        <Box
          sx={{
            width: 20,
            height: 20,
            borderRadius: '50%',
            bgcolor: '#00A86B', // Green color similar to image
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <CheckIcon sx={{ color: 'white', fontSize: 13, stroke: 'white', strokeWidth: 2 }} />
        </Box>
        <Typography sx={{ fontSize: '16px', fontWeight: 600, color: '#323740', letterSpacing: '-0.02em', lineHeight: 1 }}>
          {message}
        </Typography>
      </Box>
    </Fade>
  );
}
