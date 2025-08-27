import React from 'react';
import { Link } from 'react-router-dom';
import { Star, MapPin, Clock } from 'lucide-react';

const RestaurantCard = ({ restaurant }) => {
  const {
    id,
    name,
    image,
    bannerImage,
    rating,
    reviewCount,
    deliveryTime,
    deliveryFee,
    distance,
    cuisine,
    isDeliverooPlus,
    isHalal,
    isVegetarian,
    isVegan
  } = restaurant;

  // Generate placeholder image if none provided - use cuisine-specific images
  const getFallbackImage = () => {
    if (bannerImage || image) return bannerImage || image;
    
    // Return cuisine-specific fallback images
    const cuisineImages = {
      'Pizza': 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=250&fit=crop&crop=center',
      'Healthy': 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=250&fit=crop&crop=center',
      'Burgers': 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=250&fit=crop&crop=center',
      'Japanese': 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=250&fit=crop&crop=center',
      'Indian': 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=250&fit=crop&crop=center',
      'Italian': 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=400&h=250&fit=crop&crop=center'
    };
    
    return cuisineImages[cuisine] || 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=250&fit=crop&crop=center';
  };
  
  const imageUrl = getFallbackImage();

  return (
    <Link 
      to={`/restaurant/${id}`}
      className="block bg-white rounded-lg overflow-hidden shadow-sm border border-gray-200 hover:shadow-md transition-all duration-200 group"
    >
      <div className="relative">
        {/* Restaurant Image */}
        <div className="aspect-w-16 aspect-h-9">
          <img
            src={imageUrl}
            alt={name}
            className="w-full h-32 sm:h-48 object-cover group-hover:scale-105 transition-transform duration-200"
          />
        </div>

        {/* Delivery Time Badge */}
        <div className="absolute bottom-2 right-2 bg-black bg-opacity-80 text-white text-xs px-2 py-1 rounded-full font-medium">
          {deliveryTime}
        </div>

        {/* Deliveroo Plus Badge */}
        {isDeliverooPlus && (
          <div className="absolute top-2 right-2 bg-teal-500 text-white text-xs px-2 py-1 rounded-full font-medium">
            Deliveroo's Choice
          </div>
        )}

        {/* Special Offers Badge */}
        {parseFloat(deliveryFee) <= 1.00 && (
          <div className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full font-medium">
            Low delivery fee
          </div>
        )}
      </div>

      {/* Restaurant Info */}
      <div className="p-3 sm:p-4">
        <h3 className="font-semibold text-gray-900 text-base sm:text-lg mb-2 line-clamp-1 group-hover:text-teal-600 transition-colors">
          {name}
        </h3>

        {/* Rating and Distance */}
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-1">
            <Star className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-400 fill-current" />
            <span className="text-xs sm:text-sm font-medium text-gray-900">
              {parseFloat(rating)} {parseFloat(rating) >= 4.5 ? 'Excellent' : parseFloat(rating) >= 4.0 ? 'Very Good' : 'Good'}
            </span>
            <span className="text-xs text-gray-500">
              ({parseFloat(reviewCount)}+)
            </span>
          </div>
          <div className="flex items-center space-x-1 text-xs sm:text-sm text-gray-500">
            <MapPin className="w-2 h-2 sm:w-3 sm:h-3" />
            <span>{parseFloat(distance)} mi</span>
          </div>
        </div>

        {/* Cuisine and Dietary Info */}
        <div className="flex items-center justify-between">

          <div className="text-xs sm:text-sm text-gray-600 font-medium">
            £{parseFloat(deliveryFee).toFixed(2)} delivery
          </div>
          
        </div>
                  <div className="flex items-center space-x-2">
            <span className="text-xs sm:text-sm text-gray-600">{cuisine}</span>
            {isHalal && (
              <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded font-medium">
                Halal
              </span>
            )}
            {isVegetarian && (
              <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded font-medium">
                Vegetarian
              </span>
            )}
            {isVegan && (
              <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded font-medium">
                Vegan
              </span>
            )}
          </div>
      </div>
    </Link>
  );
};

export default RestaurantCard;
