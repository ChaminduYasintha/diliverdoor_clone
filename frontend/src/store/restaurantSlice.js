import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Async thunk for fetching restaurants
export const fetchRestaurants = createAsyncThunk(
  'restaurants/fetchRestaurants',
  async (filters = {}, { rejectWithValue }) => {
    try {
      const queryParams = new URLSearchParams();
      
      if (filters.sortBy) queryParams.append('sortBy', filters.sortBy);
      if (filters.minRating) queryParams.append('minRating', filters.minRating);
      if (filters.maxDeliveryTime) queryParams.append('maxDeliveryTime', filters.maxDeliveryTime);
      if (filters.maxDeliveryFee) queryParams.append('maxDeliveryFee', filters.maxDeliveryFee);
      if (filters.cuisine) queryParams.append('cuisine', filters.cuisine);
      if (filters.dietary) queryParams.append('dietary', filters.dietary);
      
      const response = await fetch(`/api/restaurants?${queryParams.toString()}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data.restaurants;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Async thunk for fetching restaurant menu
export const fetchRestaurantMenu = createAsyncThunk(
  'restaurants/fetchRestaurantMenu',
  async (restaurantId, { rejectWithValue }) => {
    try {
      const response = await fetch(`/api/menu/${restaurantId}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data.menu;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  restaurants: [],
  currentRestaurant: null,
  currentMenu: null,
  loading: false,
  error: null,
  filters: {
    sortBy: 'recommended',
    minRating: null,
    maxDeliveryTime: null,
    maxDeliveryFee: null,
    cuisine: null,
    dietary: null
  }
};

const restaurantSlice = createSlice({
  name: 'restaurants',
  initialState,
  reducers: {
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    clearFilters: (state) => {
      state.filters = initialState.filters;
    },
    setCurrentRestaurant: (state, action) => {
      state.currentRestaurant = action.payload;
    },
    clearCurrentRestaurant: (state) => {
      state.currentRestaurant = null;
    },
    clearCurrentMenu: (state) => {
      state.currentMenu = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch restaurants
      .addCase(fetchRestaurants.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRestaurants.fulfilled, (state, action) => {
        state.loading = false;
        state.restaurants = action.payload;
        state.error = null;
      })
      .addCase(fetchRestaurants.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Fetch restaurant menu
      .addCase(fetchRestaurantMenu.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRestaurantMenu.fulfilled, (state, action) => {
        state.loading = false;
        state.currentMenu = action.payload;
        state.currentRestaurant = action.payload.restaurant;
        state.error = null;
      })
      .addCase(fetchRestaurantMenu.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const {
  setFilters,
  clearFilters,
  setCurrentRestaurant,
  clearCurrentRestaurant,
  clearCurrentMenu
} = restaurantSlice.actions;

// Selectors
export const selectRestaurants = (state) => state.restaurants.restaurants;
export const selectCurrentRestaurant = (state) => state.restaurants.currentRestaurant;
export const selectCurrentMenu = (state) => state.restaurants.currentMenu;
export const selectRestaurantsLoading = (state) => state.restaurants.loading;
export const selectRestaurantsError = (state) => state.restaurants.error;
export const selectFilters = (state) => state.restaurants.filters;

export default restaurantSlice.reducer;





