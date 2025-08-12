import React from 'react';
import { Grid, Card, CardContent, CardMedia, Box, Typography } from '@mui/material';
import { Business as BusinessIcon, Work as WorkIcon, Psychology as PsychologyIcon } from '@mui/icons-material';

export default function IndustryCard({ industry }) {
  return (
    <Grid item xs={12} sm={6} md={4} lg={3} key={industry.Industry}>
      <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', borderRadius: 2, overflow: 'hidden' }}>
        <CardMedia
          component="img"
          height="200"
          image={industry.ImageUrl || 'https://via.placeholder.com/300x200?text=Industry'}
          alt={industry.Industry}
          sx={{ objectFit: 'cover' }}
        />
        <CardContent sx={{ flexGrow: 1, p: 2 }}>
          <Typography variant="h6" component="h2" gutterBottom sx={{ fontWeight: 600, color: '#1976d2' }}>
            {industry.Industry}
          </Typography>

          {industry.Description && (
            <Typography variant="body2" color="text.secondary" paragraph sx={{ mb: 2 }}>
              {industry.Description}
            </Typography>
          )}

          {industry.Common_Observable_Behaviors && (
            <Box sx={{ mb: 2 }}>
              <Typography variant="subtitle2" color="primary" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <PsychologyIcon fontSize="small" />
                Behaviors
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {industry.Common_Observable_Behaviors}
              </Typography>
            </Box>
          )}

          {industry.Example_Companies && (
            <Box sx={{ mb: 2 }}>
              <Typography variant="subtitle2" color="primary" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <BusinessIcon fontSize="small" />
                Companies
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {industry.Example_Companies}
              </Typography>
            </Box>
          )}

          {industry.Example_Roles && (
            <Box>
              <Typography variant="subtitle2" color="primary" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <WorkIcon fontSize="small" />
                Roles
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {industry.Example_Roles}
              </Typography>
            </Box>
          )}
        </CardContent>
      </Card>
    </Grid>
  );
}
