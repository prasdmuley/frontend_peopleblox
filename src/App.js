import React from 'react';
import { Container, Box, Typography, CircularProgress, Alert, IconButton, Fab, Zoom } from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';

import HeaderBar from './components/HeaderBar';
import Controls from './components/Controls';
import ResultsGrid from './components/ResultsGrid';
import { useIndustries } from './hooks/useIndustries';

function App() {
  const {
    industries,
    filteredIndustries,
    loading,
    error,

    showFilters,
    setShowFilters,

    searchInput,
    setSearchInput,
    companyFilter,
    setCompanyFilter,
    descriptionFilter,
    setDescriptionFilter,

    sortBy,
    setSortBy,
    sortOrder,
    toggleSortOrder,

    fetchIndustries,
    clearFilters,
    FALLBACK_DATA,
  } = useIndustries();

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
        <CircularProgress size={60} />
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      <HeaderBar />

      <Container maxWidth="xl">
        <Controls
          searchInput={searchInput}
          onSearchChange={setSearchInput}
          sortBy={sortBy}
          onSortChange={setSortBy}
          sortOrder={sortOrder}
          onToggleSortOrder={toggleSortOrder}
          showFilters={showFilters}
          setShowFilters={setShowFilters}
          companyFilter={companyFilter}
          onCompanyChange={setCompanyFilter}
          descriptionFilter={descriptionFilter}
          onDescriptionChange={setDescriptionFilter}
          onClear={clearFilters}
          onRefresh={fetchIndustries}
          onLoadSample={() => {
            // replace data with fallback demo data
            // eslint-disable-next-line no-console
            console.log('Loaded sample data');
            // this just sets filters off; the hook already sets sample data on failure
            clearFilters();
          }}
        />

        <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6" color="text.secondary">
            Showing {filteredIndustries.length} of {industries.length} industries
          </Typography>
          {error && (
            <Alert
              severity="error"
              sx={{ maxWidth: 600 }}
              action={
                <IconButton color="inherit" size="small" onClick={fetchIndustries} title="Retry">
                  <RefreshIcon />
                </IconButton>
              }
            >
              {error}
            </Alert>
          )}
        </Box>

        <ResultsGrid industries={filteredIndustries} />
      </Container>

      <Zoom in={true}>
        <Fab
          color="primary"
          aria-label="refresh"
          onClick={fetchIndustries}
          sx={{ position: 'fixed', bottom: 24, right: 24 }}
        >
          <RefreshIcon />
        </Fab>
      </Zoom>
    </Box>
  );
}

export default App;
