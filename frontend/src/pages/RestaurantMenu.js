import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Star, Info, MapPin, Clock, Plus } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { addItem, setRestaurant } from '../store/cartSlice';
import Basket from '../components/Basket';

const RestaurantMenu = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [restaurant, setRestaurantState] = useState(null);
  const [menuData, setMenuData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState(null);
  const [isSticky, setIsSticky] = useState(false);

  const categoryRefsRef = useRef({});
  const stickyNavRef = useRef(null);
  const scrollContainerRef = useRef(null);

  useEffect(() => {
    fetchRestaurantMenu();
  }, [id]);

  useEffect(() => {
    if (restaurant) {
      dispatch(setRestaurant({ restaurantId: restaurant.id, restaurantName: restaurant.name }));
    }
  }, [restaurant, dispatch]);

  // Handle scroll for sticky navigation
  useEffect(() => {
    const handleScroll = () => {
      if (stickyNavRef.current) {
        const rect = stickyNavRef.current.getBoundingClientRect();
        setIsSticky(rect.top <= 0);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const fetchRestaurantMenu = async () => {
    try {
      setLoading(true);
      console.log('Fetching menu for restaurant ID:', id);
      const response = await fetch(`/api/menu/${id}`);
      
      if (response.ok) {
        const data = await response.json();
        console.log('API Response:', data);
        setRestaurantState(data.menu.restaurant);
        setMenuData(data.menu);
        
        // Set first category as active
        if (data.menu.categories.length > 0) {
          setActiveCategory(data.menu.categories[0].id);
        }
      } else {
        console.error('Failed to fetch menu, status:', response.status);
        const errorText = await response.text();
        console.error('Error response:', errorText);
      }
    } catch (error) {
      console.error('Error fetching restaurant menu:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryClick = useCallback((categoryId) => {
    setActiveCategory(categoryId);
    const element = categoryRefsRef.current[categoryId];
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start',
        inline: 'nearest'
      });
    }
  }, []);

  const handleAddToCart = useCallback((dish) => {
    dispatch(addItem({
      dish,
      restaurantId: restaurant.id,
      restaurantName: restaurant.name
    }));
  }, [dispatch, restaurant]);

  // Intersection Observer for scrollspy
  useEffect(() => {
    if (!menuData?.categories) return;

    const observerOptions = {
      rootMargin: '-20% 0px -70% 0px',
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const categoryId = parseInt(entry.target.dataset.categoryId);
          setActiveCategory(categoryId);
        }
      });
    }, observerOptions);

    // Observe all category sections
    Object.values(categoryRefsRef.current).forEach((element) => {
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, [menuData]);

  if (loading) {
    console.log('RestaurantMenu: Loading state');
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading restaurant menu...</p>
        </div>
      </div>
    );
  }

  if (!restaurant || !menuData) {
    console.log('RestaurantMenu: No data state', { restaurant, menuData });
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Restaurant not found</p>
          <p className="text-sm text-gray-500 mt-2">ID: {id}</p>
          <p className="text-sm text-gray-500">Restaurant: {restaurant ? 'Yes' : 'No'}</p>
          <p className="text-sm text-gray-500">Menu Data: {menuData ? 'Yes' : 'No'}</p>
          <Link to="/" className="text-teal-500 hover:underline mt-4 block">
            Back to homepage
          </Link>
        </div>
      </div>
    );
  }

  console.log('RestaurantMenu: Rendering with data', { restaurant, menuData });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Back Button */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
          <Link
            to="/"
            className="inline-flex items-center space-x-2 text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm sm:text-base">Back</span>
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        <div className="flex flex-col lg:flex-row gap-4 sm:gap-6">
          {/* Main Content */}
          <div className="flex-1 lg:order-1">
            {/* Restaurant Banner */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden mb-4 sm:mb-6">
              <div className="relative h-48 sm:h-64">
                <img
                  src={restaurant.bannerImage || `https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=256&fit=crop&crop=center`}
                  alt={restaurant.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-30"></div>
                <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 text-white">
                  <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-2">{restaurant.name}</h1>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 text-xs sm:text-sm space-y-1 sm:space-y-0">
                    <div className="flex items-center space-x-1">
                      <Star className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-400 fill-current" />
                      <span>{parseFloat(restaurant.rating)} Excellent ({parseFloat(restaurant.reviewCount)}+)</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
                      <span>{restaurant.deliveryTime}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Restaurant Info */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6 mb-4 sm:mb-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                <div>
                  <h2 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">Restaurant Information</h2>
                  <div className="space-y-2 text-xs sm:text-sm text-gray-600">
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-3 h-3 sm:w-4 sm:h-4" />
                      <span>{restaurant.address}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
                      <span>Closes at 06:00</span>
                    </div>
                    <div>£{parseFloat(restaurant.minimumOrder).toFixed(2)} minimum</div>
                    <div>£{parseFloat(restaurant.deliveryFee).toFixed(2)} delivery</div>
                  </div>
                </div>
                <div>
                  <div className="flex items-center space-x-2 mb-3 sm:mb-4">
                    <Info className="w-3 h-3 sm:w-4 sm:h-4 text-gray-500" />
                    <span className="font-medium text-sm sm:text-base">Info</span>
                    <span className="text-xs sm:text-sm text-gray-500">Map, allergens and hygiene rating</span>
                  </div>
                  <div className="space-y-2 text-xs sm:text-sm">
                    <div className="flex items-center space-x-2">
                      <Star className="w-3 h-3 sm:w-4 sm:h-4 text-green-500 fill-current" />
                      <span>{parseFloat(restaurant.rating)} Excellent ({parseFloat(restaurant.reviewCount)}+)</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="w-3 h-3 sm:w-4 sm:h-4 bg-green-500 rounded-full"></span>
                      <span className="text-green-600">'Tasty food'</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div 
              ref={stickyNavRef}
              className={`bg-white border border-gray-200 m-5 sm:mb-2 transition-all duration-200 `}
            >
              <div className="flex space-x-2 sm:space-x-4 lg:space-x-6 overflow-x-auto pb-3 sm:pb-4 scrollbar-hide p-5">
                {menuData.categories && menuData.categories.length > 0 ? (
                  menuData.categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => handleCategoryClick(category.id)}
                      className={`flex items-center space-x-1 sm:space-x-2 px-3 sm:px-4 py-2 rounded-full whitespace-nowrap transition-all duration-200 flex-shrink-0 ${
                        activeCategory === category.id
                          ? 'bg-teal-500 text-white shadow-md'
                          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                      }`}
                    >
                      <span className="text-sm sm:text-base">{category.emoji}</span>
                      <span className="text-xs sm:text-sm font-medium">{category.name}</span>
                    </button>
                  ))
                ) : (
                  <p className="text-gray-500 py-2 text-sm">No categories available</p>
                )}
              </div>
            </div>

            {/* Menu Categories */}
            <div className="space-y-6 sm:space-y-8">
              {menuData.categories && menuData.categories.length > 0 ? (
                menuData.categories.map((category) => (
                  <div
                    key={category.id}
                    ref={(el) => {
                      categoryRefsRef.current[category.id] = el;
                    }}
                    data-category-id={category.id}
                    className="scroll-mt-20"
                  >
                    <div className="mb-3 sm:mb-4">
                      <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">
                        {category.name} {category.emoji}
                      </h2>
                      {category.description && (
                        <p className="text-xs sm:text-sm text-gray-600 mt-1">{category.description}</p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                      {category.dishes && category.dishes.length > 0 ? (
                        category.dishes.map((dish) => (
                          <DishCard
                            key={dish.id}
                            dish={dish}
                            onAddToCart={handleAddToCart}
                          />
                        ))
                      ) : (
                        <p className="text-gray-500 col-span-2 text-sm">No dishes available in this category.</p>
                      )}
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-500 text-sm">No menu categories available.</p>
                  <p className="text-xs text-gray-400 mt-2">This restaurant may not have a menu set up yet.</p>
                </div>
              )}
            </div>
          </div>

          {/* Right Sidebar - Basket */}
          <div className="w-full lg:w-80 lg:flex-shrink-0 lg:order-2">
            <Basket />
          </div>
        </div>
      </div>
    </div>
  );
};

// Dish Card Component
const DishCard = ({ dish, onAddToCart }) => {
  const {
    name,
    shortDescription,
    price,
    originalPrice,
    image,
    calories,
    isVegetarian,
    isVegan,
    isPopular,
    isNew
  } = dish;

  const imageUrl = image || `https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300&h=200&fit=crop&crop=center`;

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      <div className="relative">
        <img
          src={imageUrl}
          alt={name}
          className="w-full h-48 object-cover"
        />
        
        {/* Badges */}
        <div className="absolute top-2 left-2 space-y-1">
          {isPopular && (
            <span className="inline-block bg-teal-500 text-white text-xs px-2 py-1 rounded">
              Popular
            </span>
          )}
          {isNew && (
            <span className="inline-block bg-teal-600 text-white text-xs px-2 py-1 rounded">
              New
            </span>
          )}
        </div>

        {/* Add Button */}
        <button
          onClick={() => onAddToCart(dish)}
          className="absolute bottom-2 right-2 w-10 h-10 bg-teal-500 text-white rounded-full flex items-center justify-center hover:bg-teal-600 transition-colors shadow-lg"
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">{name}</h3>
        
        {shortDescription && (
          <p className="text-xs sm:text-sm text-gray-600 mb-3 line-clamp-2">{shortDescription}</p>
        )}
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
                         {calories && (
               <span className="text-xs text-gray-500">{parseFloat(calories)} kcal</span>
             )}
            {isVegetarian && (
              <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                Vegetarian
              </span>
            )}
            {isVegan && (
              <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded">
                Vegan
              </span>
            )}
          </div>
          
          <div className="text-right">
                         {originalPrice && parseFloat(originalPrice) > parseFloat(price) && (
               <div className="text-xs sm:text-sm text-gray-500 line-through">
                 £{parseFloat(originalPrice).toFixed(2)}
               </div>
             )}
             <div className="font-semibold text-lg text-gray-900">
               £{parseFloat(price).toFixed(2)}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RestaurantMenu;
