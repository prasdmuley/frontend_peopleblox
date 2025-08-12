import React from 'react';
import {
  Paper,
  Grid,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  IconButton,
  Tooltip,
  Box,
  InputAdornment,
  Typography,
} from '@mui/material';
import { Search as SearchIcon, FilterList as FilterIcon, Sort as SortIcon, Refresh as RefreshIcon } from '@mui/icons-material';

export default function Controls({
  searchInput,
  onSearchChange,
  sortBy,
  onSortChange,
  sortOrder,
  onToggleSortOrder,
  showFilters,
  setShowFilters,
  companyFilter,
  onCompanyChange,
  descriptionFilter,
  onDescriptionChange,
  onClear,
  onRefresh,
  onLoadSample,
}) {
  return (
    <Paper elevation={1} sx={{ p: 3, mb: 3, borderRadius: 2 }}>
      <Grid container spacing={3} alignItems="center">
        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            variant="outlined"
            placeholder="Search by industry, role, or competency..."
            value={searchInput}
            onChange={(e) => onSearchChange(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon color="primary" />
                </InputAdornment>
              ),
            }}
          />
        </Grid>

        <Grid item xs={12} md={3}>
          <FormControl fullWidth>
            <InputLabel>Sort By</InputLabel>
            <Select value={sortBy} label="Sort By" onChange={(e) => onSortChange(e.target.value)}>
              <MenuItem value="name">Industry Name</MenuItem>
              <MenuItem value="description">Description</MenuItem>
            </Select>
          </FormControl>
        </Grid>

        <Grid item xs={12} md={3}>
          <Tooltip title={`Sort ${sortOrder === 'asc' ? 'Descending' : 'Ascending'}`}>
            <IconButton onClick={onToggleSortOrder} color="primary" size="large">
              <SortIcon sx={{ transform: sortOrder === 'desc' ? 'scaleY(-1)' : 'none' }} />
            </IconButton>
          </Tooltip>
        </Grid>

        <Grid item xs={12}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h6" color="primary">
              Filters
            </Typography>
            <IconButton
              onClick={() => setShowFilters(!showFilters)}
              color="primary"
              sx={{ transform: showFilters ? 'rotate(180deg)' : 'none', transition: 'transform 0.3s' }}
            >
              <FilterIcon />
            </IconButton>
          </Box>
        </Grid>

        {showFilters && (
          <>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                variant="outlined"
                label="Filter by Company"
                placeholder="Enter company name..."
                value={companyFilter}
                onChange={(e) => onCompanyChange(e.target.value)}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                variant="outlined"
                label="Filter by Description"
                placeholder="Enter description keywords..."
                value={descriptionFilter} val
                onChange={(e) => onDescriptionChange(e.target.value)}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                <Tooltip title="Clear all filters">
                  <IconButton onClick={onClear} color="secondary" variant="outlined">
                    Clear
                  </IconButton>
                </Tooltip>
                <Tooltip title="Refresh data">
                  <IconButton onClick={onRefresh} color="primary">
                    <RefreshIcon />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Load sample data">
                  <IconButton onClick={onLoadSample} color="secondary">
                    Sample Data
                  </IconButton>
                </Tooltip>
              </Box>
            </Grid>
          </>
        )}
      </Grid>
    </Paper>
  );
}
