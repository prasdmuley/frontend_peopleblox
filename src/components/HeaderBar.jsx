import React from 'react';
import { Container, Paper, Box, Typography } from '@mui/material';

export default function HeaderBar({
  title = 'PEOPLEBLOX INDUSTRY VIEWER',
  subtitle = '  EXPLORING INDUSTRY , ROLES AND COMPETENCIES',
  bgColor = '#1976d2',
}) {
  return (
    <Paper elevation={2} sx={{ backgroundColor: bgColor, color: 'white', mb: 3 }}>
      <Container maxWidth="xl">
        <Box sx={{ py: 4, textAlign: 'center' }}>
          <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 700 }}>
            {title.toUpperCase()}
          </Typography>
          {subtitle && (
            <Typography variant="h6" sx={{ opacity: 0.9 }}>
              {subtitle}
            </Typography>
          )}
        </Box>
      </Container>
    </Paper>
  );
}
