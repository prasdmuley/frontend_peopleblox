import { useCallback, useEffect, useMemo, useState } from 'react';
import axios from 'axios';

// Try multiple API endpoints with fallbacks
const API_URLS = [
  'https://peopleblox.io/api/get-competency-file?fileName=industry.json',
  'https://cors.isomorphic-git.org/https://peopleblox.io/api/get-competency-file?fileName=industry.json',
  'https://api.allorigins.win/raw?url=https://peopleblox.io/api/get-competency-file?fileName=industry.json'
];

// Fallback data in case API fails
const FALLBACK_DATA = [
  {
    Industry: 'Information Technology (IT) & Software',
    Description: 'Software development, cybersecurity, data science, and IT services.',
    Common_Observable_Behaviors: 'Problem-solving, analytical thinking, attention to detail.',
    Example_Companies: 'JP Morgan, Persistent Systems, TCS, Infosys',
    Example_Roles: 'Software Developer, Data Scientist, Cybersecurity Analyst, IT Project Manager',
    ImageUrl: 'https://via.placeholder.com/300x200?text=IT+%26+Software',
  },
  {
    Industry: 'Healthcare & Biotechnology',
    Description: 'Medical equipment, biotech research, diagnostics, and pharmaceuticals.',
    Common_Observable_Behaviors: 'Precision, protocol adherence, analytical thinking.',
    Example_Companies: "Dr. Reddy's, Cipla, Biocon, Apollo Hospitals",
    Example_Roles: 'Biomedical Engineer, Lab Technician, Clinical Researcher, Biotechnologist',
    ImageUrl: 'https://via.placeholder.com/300x200?text=Healthcare+%26+Biotech',
  },
  {
    Industry: 'Financial Services & Fintech',
    Description: 'Digital payments, online banking, insurance, and financial technology.',
    Common_Observable_Behaviors: 'Analytical skills, compliance adherence, data-driven decisions.',
    Example_Companies: 'Paytm, Zerodha, Razorpay, HDFC Bank',
    Example_Roles: 'Financial Analyst, Risk Manager, Product Manager (Fintech), Compliance Officer',
    ImageUrl: 'https://via.placeholder.com/300x200?text=Finance+%26+Fintech',
  },
];

export function useIndustries() {
  // Data
  const [industries, setIndustries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // UI state
  const [showFilters, setShowFilters] = useState(false);

  // Filters & search
  const [searchInput, setSearchInput] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [companyFilter, setCompanyFilter] = useState('');
  const [descriptionFilter, setDescriptionFilter] = useState('');

  // Sorting
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');

  // Debounce search input
  useEffect(() => {
    const id = setTimeout(() => setDebouncedSearch(searchInput.trim()), 300);
    return () => clearTimeout(id);
  }, [searchInput]);

  const fetchIndustries = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      let response = null;
      for (const url of API_URLS) {
        try {
          // eslint-disable-next-line no-console
          console.log(`Trying API endpoint: ${url}`);
          response = await axios.get(url, {
            timeout: 10000,
            headers: { Accept: 'application/json' },
          });
          if (response?.data && Array.isArray(response.data)) break;
        } catch (err) {
          // eslint-disable-next-line no-console
          console.warn(`Failed at ${url}:`, err?.message || err);
        }
      }

      if (response?.data && Array.isArray(response.data)) {
        setIndustries(response.data);
        setError(null);
      } else {
        // Use fallback if network or CORS blocks API
        setIndustries(FALLBACK_DATA);
        setError('Using sample data - API connection failed. Check console for details.');
      }
    } catch (err) {
      setError(`Failed to fetch industry data: ${err?.message || 'Unknown error'}`);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchIndustries();
  }, [fetchIndustries]);

  const toggleSortOrder = useCallback(() => {
    setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
  }, []);

  const clearFilters = useCallback(() => {
    setSearchInput('');
    setCompanyFilter('');
    setDescriptionFilter('');
    setSortBy('name');
    setSortOrder('asc');
  }, []);

  const filteredIndustries = useMemo(() => {
    let list = [...industries];

    // Search (industry, roles, behaviors)
    if (debouncedSearch) {
      const needle = debouncedSearch.toLowerCase();
      list = list.filter((x) =>
        x.Industry?.toLowerCase().includes(needle) ||
        x.Example_Roles?.toLowerCase().includes(needle) ||
        x.Common_Observable_Behaviors?.toLowerCase().includes(needle)
      );
    }

    // Company filter
    if (companyFilter) {
      const needle = companyFilter.toLowerCase();
      list = list.filter((x) => x.Example_Companies?.toLowerCase().includes(needle));
    }

    // Description filter
    if (descriptionFilter) {
      const needle = descriptionFilter.toLowerCase();
      list = list.filter((x) => x.Description?.toLowerCase().includes(needle));
    }

    // Sort
    list.sort((a, b) => {
      const getVal = (item) => {
        if (sortBy === 'description') return item.Description || '';
        return item.Industry || '';
      };
      const av = getVal(a);
      const bv = getVal(b);
      return sortOrder === 'asc' ? av.localeCompare(bv) : bv.localeCompare(av);
    });

    return list;
  }, [industries, debouncedSearch, companyFilter, descriptionFilter, sortBy, sortOrder]);

  return {
    // data
    industries, 
    filteredIndustries,
    loading,
    error,

    // ui
    showFilters,
    setShowFilters,

    // search & filters
    searchInput,
    setSearchInput,
    companyFilter,
    setCompanyFilter,
    descriptionFilter,
    setDescriptionFilter,

    // sorting
    sortBy,
    setSortBy,
    sortOrder,
    toggleSortOrder,

    // actions
    fetchIndustries,
    clearFilters,

    // constants to reuse elsewhere
    FALLBACK_DATA,
  };
}
