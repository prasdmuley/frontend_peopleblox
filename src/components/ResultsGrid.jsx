import React from 'react';
import { Grid, Paper, Typography } from '@mui/material';
import IndustryCard from './IndustryCard';

export default function ResultsGrid({ industries }) {
  if (!industries?.length) {
    return (
      <Paper elevation={1} sx={{ p: 8, textAlign: 'center', borderRadius: 2 }}>
        <Typography variant="h6" color="text.secondary" gutterBottom>
          No industries found
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Try adjusting your search terms or filters
        </Typography>
      </Paper>
    );
  }

  return (
    <Grid container spacing={3}>
      {industries.map((ind) => (
        <IndustryCard key={ind.Industry} industry={ind} />
      ))}
    </Grid>
  );
}
