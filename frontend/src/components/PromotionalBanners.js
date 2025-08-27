import React from 'react';

const PromotionalBanners = () => {
  const banners = [
    {
      id: 1,
      title: '£10 off your first order',
      subtitle: 'Use code: WELCOME10',
      description: 'T&Cs apply. Min spend £25. Excludes delivery fee.',
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=200&fit=crop&crop=center',
      color: 'bg-green-500',
      textColor: 'text-white'
    },
    {
      id: 2,
      title: 'Free Deliveroo Plus Silver with Amazon Prime membership',
      subtitle: 'Free delivery on orders over £25',
      description: 'Link your accounts to get started',
      image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=200&fit=crop&crop=center',
      color: 'bg-purple-600',
      textColor: 'text-white'
    },
    {
      id: 3,
      title: 'Taste the creamy crunch combo',
      subtitle: 'Sponsored',
      description: 'Discover new flavours with Maltesers',
      image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=200&fit=crop&crop=center',
      color: 'bg-red-500',
      textColor: 'text-white'
    },
    {
      id: 4,
      title: 'Nando\'s for lunch?',
      subtitle: 'Meal deal: Wrap + Fries + Drink',
      description: 'From just £8.99',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=200&fit=crop&crop=center',
      color: 'bg-orange-500',
      textColor: 'text-white'
    },
    {
      id: 5,
      title: 'Your groceries delivered for free',
      subtitle: 'Free delivery on orders over £40',
      description: 'From Waitrose, Sainsbury\'s and more',
      image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=200&fit=crop&crop=center',
      color: 'bg-green-600',
      textColor: 'text-white'
    },
    {
      id: 6,
      title: 'Look out for our NEW Freshness Promise',
      subtitle: 'Fresh or money back',
      description: 'We guarantee the quality of your order',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=200&fit=crop&crop=center',
      color: 'bg-green-500',
      textColor: 'text-white'
    }
  ];

  return (
    <div className="mb-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 px-2 sm:px-0">
        {banners.map((banner) => (
          <div
            key={banner.id}
            className={`${banner.color} ${banner.textColor} rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200 cursor-pointer`}
          >
            <div className="p-4 sm:p-5">
              <h3 className="text-base sm:text-lg font-bold mb-2 leading-tight">{banner.title}</h3>
              <p className="text-sm sm:text-base font-semibold mb-2 opacity-90">{banner.subtitle}</p>
              <p className="text-xs sm:text-sm opacity-80 mb-4 leading-relaxed">{banner.description}</p>
              <button className="bg-white text-gray-900 px-3 sm:px-4 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors text-sm">
                Order now
              </button>
            </div>
            <div className="h-24 sm:h-28 bg-black bg-opacity-20 flex items-center justify-center">
              <img
                src={banner.image}
                alt={banner.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PromotionalBanners;
