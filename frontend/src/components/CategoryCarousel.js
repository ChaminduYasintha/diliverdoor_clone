import React from 'react';
import { useSearch } from '../contexts/SearchContext';

const CategoryCarousel = () => {
  const { selectCategory, selectedCategory } = useSearch();
  
  const categories = [
    {
      id: 1,
      name: 'Restaurants',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=120&h=120&fit=crop&crop=center',
      filter: 'restaurant'
    },
    {
      id: 2,
      name: 'Groceries',
      image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=120&h=120&fit=crop&crop=center',
      filter: 'grocery'
    },
    {
      id: 3,
      name: 'Shopping',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=120&h=120&fit=crop&crop=center',
      filter: 'shopping'
    },
    {
      id: 4,
      name: 'Offers',
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=120&h=120&fit=crop&crop=center',
      filter: 'offers'
    },
    {
      id: 5,
      name: 'Pickup',
      image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=120&h=120&fit=crop&crop=center',
      filter: 'pickup'
    },
    {
      id: 6,
      name: 'HOP',
      image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=120&h=120&fit=crop&crop=center',
      filter: 'hop'
    },
    {
      id: 7,
      name: 'Deliveroo\'s Choice',
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=120&h=120&fit=crop&crop=center',
      filter: 'choice'
    }
  ];

  const handleCategoryClick = (category) => {
    selectCategory(category);
  };

  return (
    <div className="mb-8">
      <div className="flex space-x-3 sm:space-x-4 overflow-x-auto pb-4 scrollbar-hide px-2 sm:px-0">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => handleCategoryClick(category)}
            className={`flex flex-col items-center space-y-2 sm:space-y-3 flex-shrink-0 group transition-all duration-200 ${
              selectedCategory?.id === category.id 
                ? 'scale-105' 
                : 'hover:scale-105'
            }`}
          >
            <div className={`w-20 h-20 sm:w-24 sm:h-24 rounded-lg overflow-hidden shadow-sm border transition-all duration-200 ${
              selectedCategory?.id === category.id
                ? 'border-teal-500 shadow-md ring-2 ring-teal-200'
                : 'border-gray-200 group-hover:shadow-md'
            }`}>
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover"
              />
            </div>
            <span className={`text-xs sm:text-sm font-medium text-center max-w-20 sm:max-w-24 leading-tight transition-colors ${
              selectedCategory?.id === category.id
                ? 'text-teal-600 font-semibold'
                : 'text-gray-700 group-hover:text-teal-600'
            }`}>
              {category.name}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategoryCarousel;
