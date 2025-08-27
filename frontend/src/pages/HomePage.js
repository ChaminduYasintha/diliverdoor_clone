import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ChevronDown, ChevronUp, Star } from 'lucide-react';
import RestaurantCard from '../components/RestaurantCard';
import CategoryCarousel from '../components/CategoryCarousel';
import PromotionalBanners from '../components/PromotionalBanners';
import { api } from '../api/routes';

const HomePage = () => {
  const [deliveryType, setDeliveryType] = useState('delivery');
  const [currentLocation] = useState('St James\'s');
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterOptions, setFilterOptions] = useState({});
  const [filters, setFilters] = useState({
    sortBy: 'recommended',
    deliveryTime: null,
    deliveryFee: null,
    minRating: null,
    cuisine: null,
    dietary: [],
    hygieneRating: null,
    dishes: [],
    offers: false,
    deliverooChoice: false
  });
  const [expandedFilters, setExpandedFilters] = useState({
    sort: true,
    deliveryTime: false,
    deliveryFee: false,
    starRating: false,
    offers: false,
    dietary: false,
    hygieneRating: false,
    cuisines: false,
    dishes: false,
    deliverooChoice: false
  });
  const [filterOptionsLoading, setFilterOptionsLoading] = useState(true);
  const [filterOptionsError, setFilterOptionsError] = useState(null);

  useEffect(() => {
    fetchFilterOptions();
    fetchRestaurants();
  }, []);

  useEffect(() => {
    fetchRestaurants();
  }, [filters]);

  const fetchFilterOptions = async () => {
    try {
      setFilterOptionsLoading(true);
      setFilterOptionsError(null);
      console.log('Fetching filter options for city:', currentLocation);
      
      // Try direct fetch first to debug
      try {
        console.log('Attempting direct fetch to:', `http://localhost:5001/api/restaurants/filters?city=${encodeURIComponent(currentLocation)}`);
        const directResponse = await fetch(`http://localhost:5001/api/restaurants/filters?city=${encodeURIComponent(currentLocation)}`);
        console.log('Direct fetch response status:', directResponse.status);
        console.log('Direct fetch response headers:', Object.fromEntries(directResponse.headers.entries()));
        
        if (directResponse.ok) {
          const directData = await directResponse.json();
          console.log('Direct fetch data:', directData);
        } else {
          const errorText = await directResponse.text();
          console.log('Direct fetch error response:', errorText);
        }
      } catch (directError) {
        console.log('Direct fetch failed:', directError);
        console.log('Direct fetch error details:', {
          name: directError.name,
          message: directError.message,
          stack: directError.stack
        });
      }
      
      console.log('Now trying API helper...');
      const data = await api.restaurants.filters(currentLocation);
      console.log('Filter options received via API helper:', data);
      setFilterOptions(data);
    } catch (error) {
      console.error('Error fetching filter options:', error);
      console.error('Error details:', {
        name: error.name,
        message: error.message,
        stack: error.stack
      });
      setFilterOptionsError(`Failed to load filter options: ${error.message}`);
    } finally {
      setFilterOptionsLoading(false);
    }
  };

  const fetchRestaurants = async () => {
    try {
      setLoading(true);
      
      // Build query parameters, filtering out null/empty values
      const queryParams = {
        city: currentLocation,
        sortBy: filters.sortBy
      };

      if (filters.deliveryTime) queryParams.deliveryTime = filters.deliveryTime;
      if (filters.deliveryFee) queryParams.deliveryFee = filters.deliveryFee;
      if (filters.minRating) queryParams.minRating = filters.minRating;
      if (filters.cuisine) queryParams.cuisine = filters.cuisine;
      if (filters.hygieneRating) queryParams.hygieneRating = filters.hygieneRating;
      if (filters.offers) queryParams.offers = filters.offers;
      if (filters.deliverooChoice) queryParams.deliverooChoice = filters.deliverooChoice;
      
      // Handle arrays
      if (filters.dietary.length > 0) {
        filters.dietary.forEach(diet => {
          if (!queryParams.dietary) queryParams.dietary = [];
          queryParams.dietary.push(diet);
        });
      }
      
      if (filters.dishes.length > 0) {
        filters.dishes.forEach(dish => {
          if (!queryParams.dishes) queryParams.dishes = [];
          queryParams.dishes.push(dish);
        });
      }

      console.log('Fetching restaurants with filters:', queryParams);
      const data = await api.restaurants.list(queryParams);
      console.log('Restaurants response:', data);
      setRestaurants(data.restaurants || []);
    } catch (error) {
      console.error('Error fetching restaurants:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (filterType, value) => {
    console.log('Filter change:', filterType, value);
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const handleDietaryChange = (dietaryKey, checked) => {
    console.log('Dietary change:', dietaryKey, checked);
    setFilters(prev => ({
      ...prev,
      dietary: checked 
        ? [...prev.dietary, dietaryKey]
        : prev.dietary.filter(d => d !== dietaryKey)
    }));
  };

  const handleDishChange = (dish, checked) => {
    console.log('Dish change:', dish, checked);
    setFilters(prev => ({
      ...prev,
      dishes: checked 
        ? [...prev.dishes, dish]
        : prev.dishes.filter(d => d !== dish)
    }));
  };

  const toggleFilterExpansion = (filterKey) => {
    setExpandedFilters(prev => ({
      ...prev,
      [filterKey]: !prev[filterKey]
    }));
  };

  const clearAllFilters = () => {
    setFilters({
      sortBy: 'recommended',
      deliveryTime: null,
      deliveryFee: null,
      minRating: null,
      cuisine: null,
      dietary: [],
      hygieneRating: null,
      dishes: [],
      offers: false,
      deliverooChoice: false
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8 py-3 sm:py-4 lg:py-6">
        <div className="flex flex-col lg:flex-row gap-3 sm:gap-4 lg:gap-6">
          {/* Left Sidebar - Filters */}
          <div className="w-full lg:w-80 lg:flex-shrink-0 order-2 lg:order-1">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-3 sm:p-4 lg:p-6 lg:sticky lg:top-24">
              {/* Location & Delivery Type */}
              <div className="mb-3 sm:mb-4 lg:mb-6">
                <div className="flex items-center justify-between mb-2 sm:mb-3">
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4 text-teal-500" />
                    <span className="text-xs sm:text-sm text-gray-500">Now</span>
                    <span className="font-semibold text-sm sm:text-base lg:text-lg text-gray-900">{currentLocation}</span>
                  </div>
                  <button className="text-teal-500 text-xs sm:text-sm font-medium hover:underline">
                    Change
                  </button>
                </div>
                
                {/* Delivery/Pickup Toggle */}
                <div className="flex space-x-3 sm:space-x-4">
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      name="deliveryType"
                      value="delivery"
                      checked={deliveryType === 'delivery'}
                      onChange={(e) => setDeliveryType(e.target.value)}
                      className="text-teal-500 focus:ring-teal-500"
                    />
                    <span className="text-xs sm:text-sm font-medium text-gray-700">Delivery</span>
                  </label>
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      name="deliveryType"
                      value="pickup"
                      checked={deliveryType === 'pickup'}
                      onChange={(e) => setDeliveryType(e.target.value)}
                      className="text-teal-500 focus:ring-teal-500"
                    />
                    <span className="text-xs sm:text-sm font-medium text-gray-700">Pickup</span>
                  </label>
                </div>
              </div>

              {/* Clear Filters Button */}
              {(filters.deliveryTime || filters.deliveryFee || filters.minRating || filters.cuisine || filters.dietary.length > 0 || filters.hygieneRating || filters.dishes.length > 0) && (
                <div className="mb-4">
                  <button
                    onClick={clearAllFilters}
                    className="w-full text-sm text-teal-600 hover:text-teal-700 font-medium py-2 px-3 border border-teal-200 rounded-lg hover:bg-teal-50 transition-colors"
                  >
                    Clear all filters
                  </button>
                </div>
              )}

              {/* Filters */}
              <div className="space-y-3 sm:space-y-4">
                {/* Sort */}
                <FilterSection
                  title="Sort"
                  isExpanded={expandedFilters.sort}
                  onToggle={() => toggleFilterExpansion('sort')}
                >
                  <div className="space-y-2">
                    {[
                      { value: 'recommended', label: 'Recommended (default)' },
                      { value: 'distance', label: 'Distance' },
                      { value: 'quickest', label: 'Quickest delivery' },
                      { value: 'top-rated', label: 'Top-rated' }
                    ].map((option) => (
                      <label key={option.value} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="radio"
                          name="sortBy"
                          value={option.value}
                          checked={filters.sortBy === option.value}
                          onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                          className="text-teal-500 focus:ring-teal-500"
                        />
                        <span className="text-xs sm:text-sm text-gray-700">{option.label}</span>
                      </label>
                    ))}
                  </div>
                </FilterSection>

                {/* Delivery Time */}
                <FilterSection
                  title="Delivery time"
                  isExpanded={expandedFilters.deliveryTime}
                  onToggle={() => toggleFilterExpansion('deliveryTime')}
                >
                  <div className="space-y-2">
                    {filterOptionsLoading ? (
                      <div className="text-xs text-gray-500">Loading...</div>
                    ) : filterOptionsError ? (
                      <div className="text-xs text-red-500">{filterOptionsError}</div>
                    ) : filterOptions.deliveryTimes?.length > 0 ? (
                      filterOptions.deliveryTimes.map((time) => (
                        <label key={time} className="flex items-center space-x-2 cursor-pointer">
                          <input
                            type="radio"
                            name="deliveryTime"
                            value={time}
                            checked={filters.deliveryTime === time}
                            onChange={(e) => handleFilterChange('deliveryTime', e.target.value)}
                            className="text-teal-500 focus:ring-teal-500"
                          />
                          <span className="text-xs sm:text-sm text-gray-700">{time}</span>
                        </label>
                      ))
                    ) : (
                      <div className="text-xs text-gray-500">No delivery time options available</div>
                    )}
                  </div>
                </FilterSection>

                {/* Delivery Fee */}
                <FilterSection
                  title="Delivery fee"
                  isExpanded={expandedFilters.deliveryFee}
                  onToggle={() => toggleFilterExpansion('deliveryFee')}
                >
                  <div className="space-y-2">
                    {filterOptionsLoading ? (
                      <div className="text-xs text-gray-500">Loading...</div>
                    ) : filterOptionsError ? (
                      <div className="text-xs text-red-500">{filterOptionsError}</div>
                    ) : filterOptions.deliveryFees?.length > 0 ? (
                      filterOptions.deliveryFees.map((fee) => (
                        <label key={fee} className="flex items-center space-x-2 cursor-pointer">
                          <input
                            type="radio"
                            name="deliveryFee"
                            value={fee}
                            checked={filters.deliveryFee === fee}
                            onChange={(e) => handleFilterChange('deliveryFee', e.target.value)}
                            className="text-teal-500 focus:ring-teal-500"
                          />
                          <span className="text-xs sm:text-sm text-gray-700">£{fee}</span>
                        </label>
                      ))
                    ) : (
                      <div className="text-xs text-gray-500">No delivery fee options available</div>
                    )}
                  </div>
                </FilterSection>

                {/* Star Rating */}
                <FilterSection
                  title="Star rating"
                  isExpanded={expandedFilters.starRating}
                  onToggle={() => toggleFilterExpansion('starRating')}
                >
                  <div className="space-y-2">
                    {filterOptionsLoading ? (
                      <div className="text-xs text-gray-500">Loading...</div>
                    ) : filterOptionsError ? (
                      <div className="text-xs text-red-500">{filterOptionsError}</div>
                    ) : filterOptions.ratingRanges?.length > 0 ? (
                      filterOptions.ratingRanges.map((range) => (
                        <label key={range.min} className="flex items-center space-x-2 cursor-pointer">
                          <input
                            type="radio"
                            name="minRating"
                            value={range.min}
                            checked={filters.minRating === range.min}
                            onChange={(e) => handleFilterChange('minRating', parseFloat(e.target.value))}
                            className="text-teal-500 focus:ring-teal-500"
                          />
                          <span className="text-xs sm:text-sm text-gray-700">{range.label}</span>
                        </label>
                      ))
                    ) : (
                      <div className="text-xs text-gray-500">No rating options available</div>
                    )}
                  </div>
                </FilterSection>

                {/* Offers */}
                <FilterSection
                  title="Offers"
                  isExpanded={expandedFilters.offers}
                  onToggle={() => toggleFilterExpansion('offers')}
                >
                  <div className="space-y-2">
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={filters.offers}
                        onChange={(e) => handleFilterChange('offers', e.target.checked)}
                        className="text-teal-500 focus:ring-teal-500"
                      />
                      <span className="text-xs sm:text-sm text-gray-700">Restaurants with offers</span>
                    </label>
                  </div>
                </FilterSection>

                {/* Dietary */}
                <FilterSection
                  title="Dietary"
                  isExpanded={expandedFilters.dietary}
                  onToggle={() => toggleFilterExpansion('dietary')}
                >
                  <div className="space-y-2">
                    {filterOptionsLoading ? (
                      <div className="text-xs text-gray-500">Loading...</div>
                    ) : filterOptionsError ? (
                      <div className="text-xs text-red-500">{filterOptionsError}</div>
                    ) : filterOptions.dietaryOptions?.length > 0 ? (
                      filterOptions.dietaryOptions.map((option) => (
                        <label key={option.key} className="flex items-center space-x-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={filters.dietary.includes(option.key)}
                            onChange={(e) => handleDietaryChange(option.key, e.target.checked)}
                            className="text-teal-500 focus:ring-teal-500"
                          />
                          <span className="text-xs sm:text-sm text-gray-700">{option.icon} {option.label}</span>
                        </label>
                      ))
                    ) : (
                      <div className="text-xs text-gray-500">No dietary options available</div>
                    )}
                  </div>
                </FilterSection>

                {/* Hygiene Rating */}
                <FilterSection
                  title="Hygiene rating"
                  isExpanded={expandedFilters.hygieneRating}
                  onToggle={() => toggleFilterExpansion('hygieneRating')}
                >
                  <div className="space-y-2">
                    {filterOptionsLoading ? (
                      <div className="text-xs text-gray-500">Loading...</div>
                    ) : filterOptionsError ? (
                      <div className="text-xs text-red-500">{filterOptionsError}</div>
                    ) : filterOptions.hygieneRatings?.length > 0 ? (
                      filterOptions.hygieneRatings.map((rating) => (
                        <label key={rating.rating} className="flex items-center space-x-2 cursor-pointer">
                          <input
                            type="radio"
                            name="hygieneRating"
                            value={rating.rating}
                            checked={filters.hygieneRating === rating.rating}
                            onChange={(e) => handleFilterChange('hygieneRating', parseInt(e.target.value))}
                            className="text-teal-500 focus:ring-teal-500"
                          />
                          <span className="text-xs sm:text-sm text-gray-700">{rating.label}</span>
                        </label>
                      ))
                    ) : (
                      <div className="text-xs text-gray-500">No hygiene rating options available</div>
                    )}
                  </div>
                </FilterSection>

                {/* Cuisines */}
                <FilterSection
                  title="Cuisines"
                  isExpanded={expandedFilters.cuisines}
                  onToggle={() => toggleFilterExpansion('cuisines')}
                >
                  <div className="space-y-2">
                    {filterOptionsLoading ? (
                      <div className="text-xs text-gray-500">Loading...</div>
                    ) : filterOptionsError ? (
                      <div className="text-xs text-red-500">{filterOptionsError}</div>
                    ) : filterOptions.cuisines?.length > 0 ? (
                      filterOptions.cuisines.map((cuisine) => (
                        <label key={cuisine} className="flex items-center space-x-2 cursor-pointer">
                          <input
                            type="radio"
                            name="cuisine"
                            value={cuisine}
                            checked={filters.cuisine === cuisine}
                            onChange={(e) => handleFilterChange('cuisine', e.target.value)}
                            className="text-teal-500 focus:ring-teal-500"
                          />
                          <span className="text-xs sm:text-sm text-gray-700">{cuisine}</span>
                        </label>
                      ))
                    ) : (
                      <div className="text-xs text-gray-500">No cuisine options available</div>
                    )}
                  </div>
                </FilterSection>

                {/* Dishes */}
                <FilterSection
                  title="Dishes"
                  isExpanded={expandedFilters.dishes}
                  onToggle={() => toggleFilterExpansion('dishes')}
                >
                  <div className="space-y-2">
                    {filterOptions.popularDishes?.map((dish) => (
                      <label key={dish} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={filters.dishes.includes(dish)}
                          onChange={(e) => handleDishChange(dish, e.target.checked)}
                          className="text-teal-500 focus:ring-teal-500"
                        />
                        <span className="text-xs sm:text-sm text-gray-700">{dish}</span>
                      </label>
                    ))}
                  </div>
                </FilterSection>

                {/* Deliveroo's Choice */}
                <FilterSection
                  title="Deliveroo's Choice"
                  isExpanded={expandedFilters.deliverooChoice}
                  onToggle={() => toggleFilterExpansion('deliverooChoice')}
                >
                  <div className="space-y-2">
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={filters.deliverooChoice}
                        onChange={(e) => handleFilterChange('deliverooChoice', e.target.checked)}
                        className="text-teal-500 focus:ring-teal-500"
                      />
                      <span className="text-xs sm:text-sm text-gray-700">Deliveroo's Choice restaurants</span>
                    </label>
                  </div>
                </FilterSection>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 order-1 lg:order-2 min-w-0 overflow-hidden">
            {/* Category Carousel */}
            <div className="mb-4 sm:mb-6 lg:mb-8">
              <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 mb-2 sm:mb-3 lg:mb-4 px-1 sm:px-2 lg:px-0">
                Delivering to {currentLocation}
              </h2>
              <CategoryCarousel />
            </div>

            {/* Promotional Banners */}
            <div className="mb-4 sm:mb-6 lg:mb-8">
              <PromotionalBanners />
            </div>

            {/* Popular Brands Section */}
            <div className="mb-4 sm:mb-6 lg:mb-8">
              <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 mb-2 sm:mb-3 lg:mb-4 px-1 sm:px-2 lg:px-0">
                Popular brands
              </h2>
              <div className="flex space-x-2 sm:space-x-3 lg:space-x-4 overflow-x-auto pb-3 sm:pb-4 scrollbar-hide px-1 sm:px-2 lg:px-0">
                {restaurants.slice(0, 8).map((restaurant) => (
                  <div key={restaurant.id} className="flex-shrink-0 w-28 sm:w-36 lg:w-48 bg-white rounded-lg shadow-sm border border-gray-200 p-2 sm:p-3 lg:p-4 hover:shadow-md transition-shadow">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 lg:w-16 lg:h-16 bg-gray-200 rounded-full mx-auto mb-2 sm:mb-2 lg:mb-3 flex items-center justify-center overflow-hidden">
                      <img 
                        src={restaurant.bannerImage || restaurant.image || `https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=64&h=64&fit=crop&crop=center`}
                        alt={restaurant.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h3 className="font-semibold text-center mb-2 text-gray-900 text-xs sm:text-sm lg:text-base leading-tight">{restaurant.name}</h3>
                    <div className="flex items-center justify-center space-x-1 mb-2">
                      <Star className="w-3 h-3 sm:w-3 sm:h-3 lg:w-4 lg:h-4 text-yellow-400 fill-current" />
                      <span className="text-xs sm:text-xs lg:text-sm font-medium text-gray-900">{parseFloat(restaurant.rating)}</span>
                      <span className="text-xs text-gray-500">({parseFloat(restaurant.reviewCount)}+)</span>
                    </div>
                    <div className="text-center text-xs sm:text-xs lg:text-sm text-gray-600">{restaurant.deliveryTime}</div>
                    {restaurant.isDeliverooPlus && (
                      <div className="mt-2 text-center">
                        <span className="inline-block bg-teal-500 text-white text-xs px-2 py-1 rounded-full">
                          Deliveroo's Choice
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Restaurant Grid */}
            <div className="mb-4 sm:mb-6 lg:mb-8">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2 sm:mb-3 lg:mb-4 px-1 sm:px-2 lg:px-0">
                <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 mb-2 sm:mb-0">
                  {loading ? 'Loading restaurants...' : `Restaurants (${restaurants.length})`}
                </h2>
                <Link 
                  to="/restaurants" 
                  className="text-teal-500 hover:underline font-medium text-xs sm:text-sm lg:text-base"
                >
                  View all ({restaurants.length})
                </Link>
              </div>

              {loading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-6 px-1 sm:px-2 lg:px-0">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="bg-white rounded-lg shadow-sm border border-gray-200 p-2 sm:p-3 lg:p-4 animate-pulse">
                      <div className="bg-gray-200 h-24 sm:h-32 lg:h-48 rounded-lg mb-2 sm:mb-3 lg:mb-4"></div>
                      <div className="space-y-2">
                        <div className="bg-gray-200 h-3 sm:h-4 rounded"></div>
                        <div className="bg-gray-200 h-2 sm:h-3 rounded w-2/3"></div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : restaurants.length === 0 ? (
                <div className="text-center py-12 px-4">
                  <div className="text-gray-400 mb-4">
                    <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No restaurants found</h3>
                  <p className="text-gray-500 mb-4">Try adjusting your filters or search criteria.</p>
                  <button
                    onClick={clearAllFilters}
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-teal-700 bg-teal-100 hover:bg-teal-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500"
                  >
                    Clear all filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-6 px-1 sm:px-2 lg:px-0">
                  {restaurants.map((restaurant) => (
                    <RestaurantCard key={restaurant.id} restaurant={restaurant} />
                  ))}
                </div>
              )}
            </div>

            {/* Groceries Section */}
            <div className="mb-4 sm:mb-6 lg:mb-8">
              <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 mb-2 sm:mb-3 lg:mb-4 px-1 sm:px-2 lg:px-0">
                Groceries, snacks, drinks and more
              </h2>
              <div className="flex space-x-2 sm:space-x-3 lg:space-x-4 overflow-x-auto pb-3 sm:pb-4 scrollbar-hide px-1 sm:px-2 lg:px-0">
                {[
                  { name: 'Waitrose & Partners', image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=96&h=96&fit=crop&crop=center' },
                  { name: 'Sainsbury\'s Local', image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=96&h=96&fit=crop&crop=center' },
                  { name: 'HOP', image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=96&h=96&fit=crop&crop=center' },
                  { name: 'Whole Foods Market', image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=96&h=96&fit=crop&crop=center' },
                  { name: 'Zapp', image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=96&h=96&fit=crop&crop=center' },
                  { name: 'Morrisons', image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=96&h=96&fit=crop&crop=center' },
                  { name: 'Boots', image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=96&h=96&fit=crop&crop=center' },
                  { name: 'Iceland', image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=96&h=96&fit=crop&crop=center' },
                  { name: 'Co-op', image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=96&h=96&fit=crop&crop=center' },
                  { name: 'Amazon Fresh', image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=96&h=96&fit=crop&crop=center' },
                  { name: 'ASDA Express', image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=96&h=96&fit=crop&crop=center' }
                ].map((store, index) => (
                  <div key={index} className="flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 bg-white rounded-lg shadow-sm border border-gray-200 p-1 sm:p-2 lg:p-4 relative hover:shadow-md transition-shadow overflow-hidden">
                    <img 
                      src={store.image} 
                      alt={store.name}
                      className="w-full h-full object-cover rounded"
                    />
                    <div className="absolute top-1 right-1 w-2 h-2 sm:w-3 sm:h-3 lg:w-4 lg:h-4 bg-red-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs font-bold">R</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Filter Section Component
const FilterSection = ({ title, children, isExpanded, onToggle }) => {
  return (
    <div className="border-b border-gray-200 pb-4 last:border-b-0">
      <button
        onClick={onToggle}
        className="flex items-center justify-between w-full text-left font-medium text-gray-900 hover:text-teal-600 transition-colors"
      >
        {title}
        {isExpanded ? (
          <ChevronUp className="w-4 h-4 text-gray-500" />
        ) : (
          <ChevronDown className="w-4 h-4 text-gray-500" />
        )}
      </button>
      {isExpanded && (
        <div className="mt-3">
          {children}
        </div>
      )}
    </div>
  );
};

export default HomePage;
