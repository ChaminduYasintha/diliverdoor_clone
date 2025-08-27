import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../api/routes';

const SearchContext = createContext();

export const useSearch = () => {
  const context = useContext(SearchContext);
  if (!context) {
    throw new Error('useSearch must be used within a SearchProvider');
  }
  return context;
};

export const SearchProvider = ({ children }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchSuggestions, setSearchSuggestions] = useState([]);

  // Debounced search effect
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (searchQuery.trim()) {
        performSearch(searchQuery);
      } else {
        setSearchResults([]);
        setSearchSuggestions([]);
      }
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [searchQuery]);

  const performSearch = async (query) => {
    if (!query.trim()) return;
    
    setIsSearching(true);
    try {
      // Search for restaurants using the backend API
      const results = await api.restaurants.search(query);
      setSearchResults(results.restaurants || []);
      
      // Generate search suggestions based on common cuisines and search terms
      const suggestions = generateSearchSuggestions(query);
      setSearchSuggestions(suggestions);
    } catch (error) {
      console.error('Search error:', error);
      setSearchResults([]);
      setSearchSuggestions([]);
    } finally {
      setIsSearching(false);
    }
  };

  const generateSearchSuggestions = (query) => {
    const commonSuggestions = [
      'Pizza', 'Sushi', 'Burger', 'Indian', 'Thai', 'Italian', 'Japanese', 
      'American', 'Curry', 'Pasta', 'Chinese', 'Mexican', 'Greek', 'Turkish',
      'Vietnamese', 'Korean', 'Mediterranean', 'Fast Food', 'Healthy', 'Vegan'
    ];
    
    return commonSuggestions.filter(suggestion =>
      suggestion.toLowerCase().includes(query.toLowerCase())
    ).slice(0, 5);
  };

  const clearSearch = () => {
    setSearchQuery('');
    setSearchResults([]);
    setSearchSuggestions([]);
    setSelectedCategory(null);
  };

  const selectCategory = (category) => {
    setSelectedCategory(category);
    setSearchQuery(category.name);
  };

  const value = {
    searchQuery,
    setSearchQuery,
    searchResults,
    isSearching,
    selectedCategory,
    selectCategory,
    searchSuggestions,
    clearSearch,
    performSearch
  };

  return (
    <SearchContext.Provider value={value}>
      {children}
    </SearchContext.Provider>
  );
};
