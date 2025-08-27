// Base API URL
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001';

// API Routes configuration
export const API_ROUTES = {
  // Authentication routes
  AUTH: {
    REGISTER: `${API_BASE_URL}/api/auth/register`,
    LOGIN: `${API_BASE_URL}/api/auth/login`,
    GOOGLE: `${API_BASE_URL}/api/auth/google`,
    VERIFY: `${API_BASE_URL}/api/auth/verify`,
    REFRESH: `${API_BASE_URL}/api/auth/refresh`,
    LOGOUT: `${API_BASE_URL}/api/auth/logout`,
    FORGOT_PASSWORD: `${API_BASE_URL}/api/auth/forgot-password`,
    RESET_PASSWORD: `${API_BASE_URL}/api/auth/reset-password`,
  },

  // Restaurant routes
  RESTAURANTS: {
    LIST: `${API_BASE_URL}/api/restaurants`,
    DETAILS: (id) => `${API_BASE_URL}/api/restaurants/${id}`,
    SEARCH: (query) => `${API_BASE_URL}/api/restaurants/search/${query}`,
    FILTERS: `${API_BASE_URL}/api/restaurants/filters`,
    REVIEWS: (id) => `${API_BASE_URL}/api/restaurants/${id}/reviews`,
    ADD_REVIEW: (id) => `${API_BASE_URL}/api/restaurants/${id}/reviews`,
  },

  // Menu routes
  MENU: {
    GET_MENU: (restaurantId) => `${API_BASE_URL}/api/menu/${restaurantId}`,
    GET_CATEGORIES: (restaurantId) => `${API_BASE_URL}/api/menu/${restaurantId}/categories`,
    GET_DISHES: (restaurantId, categoryId) => 
      `${API_BASE_URL}/api/menu/${restaurantId}/categories/${categoryId}/dishes`,
  },

  // Order routes
  ORDERS: {
    CREATE: `${API_BASE_URL}/api/orders`,
    LIST: `${API_BASE_URL}/api/orders`,
    DETAILS: (id) => `${API_BASE_URL}/api/orders/${id}`,
    UPDATE: (id) => `${API_BASE_URL}/api/orders/${id}`,
    CANCEL: (id) => `${API_BASE_URL}/api/orders/${id}/cancel`,
    TRACK: (id) => `${API_BASE_URL}/api/orders/${id}/track`,
  },

  // User routes
  USER: {
    PROFILE: `${API_BASE_URL}/api/user/profile`,
    UPDATE_PROFILE: `${API_BASE_URL}/api/user/profile`,
    ADDRESSES: `${API_BASE_URL}/api/user/addresses`,
    ADD_ADDRESS: `${API_BASE_URL}/api/user/addresses`,
    UPDATE_ADDRESS: (id) => `${API_BASE_URL}/api/user/addresses/${id}`,
    DELETE_ADDRESS: (id) => `${API_BASE_URL}/api/user/addresses/${id}`,
    FAVORITES: `${API_BASE_URL}/api/user/favorites`,
    ADD_FAVORITE: `${API_BASE_URL}/api/user/favorites`,
    REMOVE_FAVORITE: (id) => `${API_BASE_URL}/api/user/favorites/${id}`,
  },

  // Payment routes
  PAYMENT: {
    CREATE_INTENT: `${API_BASE_URL}/api/payment/create-intent`,
    CONFIRM: `${API_BASE_URL}/api/payment/confirm`,
    METHODS: `${API_BASE_URL}/api/payment/methods`,
    ADD_METHOD: `${API_BASE_URL}/api/payment/methods`,
    REMOVE_METHOD: (id) => `${API_BASE_URL}/api/payment/methods/${id}`,
  },

  // Search routes (deprecated - using restaurant search instead)
  SEARCH: {
    RESTAURANTS: (query) => `${API_BASE_URL}/api/restaurants/search/${query}`,
    DISHES: `${API_BASE_URL}/api/search/dishes`,
    SUGGESTIONS: `${API_BASE_URL}/api/search/suggestions`,
  },
};

// API Helper functions
export const apiHelpers = {
  // Get auth headers
  getAuthHeaders: () => {
    const token = localStorage.getItem('token');
    return token ? { 'Authorization': `Bearer ${token}` } : {};
  },

  // Get default headers
  getDefaultHeaders: () => ({
    'Content-Type': 'application/json',
  }),

  // Get all headers (auth + default)
  getAllHeaders: () => ({
    ...apiHelpers.getDefaultHeaders(),
    ...apiHelpers.getAuthHeaders(),
  }),

  // Handle API response
  handleResponse: async (response) => {
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
    }
    return response.json();
  },

  // Make GET request
  get: async (url, options = {}) => {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        ...apiHelpers.getDefaultHeaders(),
        ...options.headers,
      },
      ...options,
    });
    return apiHelpers.handleResponse(response);
  },

  // Make POST request
  post: async (url, data = {}, options = {}) => {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        ...apiHelpers.getAllHeaders(),
        ...options.headers,
      },
      body: JSON.stringify(data),
      ...options,
    });
    return apiHelpers.handleResponse(response);
  },

  // Make PUT request
  put: async (url, data = {}, options = {}) => {
    const response = await fetch(url, {
      method: 'PUT',
      headers: {
        ...apiHelpers.getAllHeaders(),
        ...options.headers,
      },
      body: JSON.stringify(data),
      ...options,
    });
    return apiHelpers.handleResponse(response);
  },

  // Make DELETE request
  delete: async (url, options = {}) => {
    const response = await fetch(url, {
      method: 'DELETE',
      headers: {
        ...apiHelpers.getAllHeaders(),
        ...options.headers,
      },
      ...options,
    });
    return apiHelpers.handleResponse(response);
  },

  // Make PATCH request
  patch: async (url, data = {}, options = {}) => {
    const response = await fetch(url, {
      method: 'PATCH',
      headers: {
        ...apiHelpers.getAllHeaders(),
        ...options.headers,
      },
      body: JSON.stringify(data),
      ...options,
    });
    return apiHelpers.handleResponse(response);
  },
};

// Specific API functions
export const api = {
  // Authentication
  auth: {
    register: (userData) => apiHelpers.post(API_ROUTES.AUTH.REGISTER, userData),
    login: (credentials) => apiHelpers.post(API_ROUTES.AUTH.LOGIN, credentials),
    verify: () => apiHelpers.get(API_ROUTES.AUTH.VERIFY, { headers: apiHelpers.getAuthHeaders() }),
    refresh: () => apiHelpers.post(API_ROUTES.AUTH.REFRESH),
    logout: () => apiHelpers.post(API_ROUTES.AUTH.LOGOUT),
    forgotPassword: (email) => apiHelpers.post(API_ROUTES.AUTH.FORGOT_PASSWORD, { email }),
    resetPassword: (token, password) => apiHelpers.post(API_ROUTES.AUTH.RESET_PASSWORD, { token, password }),
  },

  // Restaurants
  restaurants: {
    list: (filters = {}) => {
      const params = new URLSearchParams(filters);
      return apiHelpers.get(`${API_ROUTES.RESTAURANTS.LIST}?${params}`);
    },
    details: (id) => apiHelpers.get(API_ROUTES.RESTAURANTS.DETAILS(id)),
    search: (query) => apiHelpers.get(API_ROUTES.RESTAURANTS.SEARCH(query)),
    filters: (city) => apiHelpers.get(`${API_ROUTES.RESTAURANTS.FILTERS}?city=${encodeURIComponent(city)}`),
    reviews: (id) => apiHelpers.get(API_ROUTES.RESTAURANTS.REVIEWS(id)),
    addReview: (id, reviewData) => apiHelpers.post(API_ROUTES.RESTAURANTS.ADD_REVIEW(id), reviewData),
  },

  // Menu
  menu: {
    getMenu: (restaurantId) => apiHelpers.get(API_ROUTES.MENU.GET_MENU(restaurantId)),
    getCategories: (restaurantId) => apiHelpers.get(API_ROUTES.MENU.GET_CATEGORIES(restaurantId)),
    getDishes: (restaurantId, categoryId) => apiHelpers.get(API_ROUTES.MENU.GET_DISHES(restaurantId, categoryId)),
  },

  // Orders
  orders: {
    create: (orderData) => apiHelpers.post(API_ROUTES.ORDERS.CREATE, orderData),
    list: () => apiHelpers.get(API_ROUTES.ORDERS.LIST),
    details: (id) => apiHelpers.get(API_ROUTES.ORDERS.DETAILS(id)),
    update: (id, updateData) => apiHelpers.put(API_ROUTES.ORDERS.UPDATE(id), updateData),
    cancel: (id) => apiHelpers.post(API_ROUTES.ORDERS.CANCEL(id)),
    track: (id) => apiHelpers.get(API_ROUTES.ORDERS.TRACK(id)),
  },

  // User
  user: {
    getProfile: () => apiHelpers.get(API_ROUTES.USER.PROFILE),
    updateProfile: (profileData) => apiHelpers.put(API_ROUTES.USER.UPDATE_PROFILE, profileData),
    getAddresses: () => apiHelpers.get(API_ROUTES.USER.ADDRESSES),
    addAddress: (addressData) => apiHelpers.post(API_ROUTES.USER.ADD_ADDRESS, addressData),
    updateAddress: (id, addressData) => apiHelpers.put(API_ROUTES.USER.UPDATE_ADDRESS(id), addressData),
    deleteAddress: (id) => apiHelpers.delete(API_ROUTES.USER.DELETE_ADDRESS(id)),
    getFavorites: () => apiHelpers.get(API_ROUTES.USER.FAVORITES),
    addFavorite: (favoriteData) => apiHelpers.post(API_ROUTES.USER.ADD_FAVORITE, favoriteData),
    removeFavorite: (id) => apiHelpers.delete(API_ROUTES.USER.REMOVE_FAVORITE(id)),
  },

  // Search
  search: {
    restaurants: (query, filters = {}) => {
      const params = new URLSearchParams({ q: query, ...filters });
      return apiHelpers.get(`${API_ROUTES.SEARCH.RESTAURANTS(query)}?${params}`);
    },
    dishes: (query, filters = {}) => {
      const params = new URLSearchParams({ q: query, ...filters });
      return apiHelpers.get(`${API_ROUTES.SEARCH.DISHES}?${params}`);
    },
    suggestions: (query) => apiHelpers.get(`${API_ROUTES.SEARCH.SUGGESTIONS}?q=${encodeURIComponent(query)}`),
  },
};

export default api;
