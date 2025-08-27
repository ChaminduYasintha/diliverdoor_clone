const express = require('express');
const { Restaurant, MenuCategory, Dish } = require('../models');
const { auth } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/menu/:restaurantId
// @desc    Get complete menu for a specific restaurant
// @access  Public (no authentication required)
router.get('/:restaurantId', async (req, res) => {
  try {
    const { restaurantId } = req.params;

    const restaurant = await Restaurant.findByPk(restaurantId, {
      include: [
        {
          model: MenuCategory,
          as: 'categories',
          where: { isActive: true },
          required: false,
          order: [['sortOrder', 'ASC']],
          include: [
            {
              model: Dish,
              as: 'dishes',
              where: { isAvailable: true },
              required: false,
              order: [['sortOrder', 'ASC']]
            }
          ]
        }
      ]
    });

    if (!restaurant) {
      return res.status(404).json({ error: 'Restaurant not found' });
    }

    // Group dishes by category for easier frontend consumption
    const menuData = {
      restaurant: {
        id: restaurant.id,
        name: restaurant.name,
        slug: restaurant.slug,
        description: restaurant.description,
        cuisine: restaurant.cuisine,
        address: restaurant.address,
        city: restaurant.city,
        postcode: restaurant.postcode,
        phone: restaurant.phone,
        logo: restaurant.logo,
        bannerImage: restaurant.bannerImage,
        rating: restaurant.rating,
        reviewCount: restaurant.reviewCount,
        deliveryTime: restaurant.deliveryTime,
        deliveryFee: restaurant.deliveryFee,
        minimumOrder: restaurant.minimumOrder,
        isOpen: restaurant.isOpen,
        openingHours: restaurant.openingHours,
        isDeliverooPlus: restaurant.isDeliverooPlus,
        isHalal: restaurant.isHalal,
        isVegetarian: restaurant.isVegetarian,
        isVegan: restaurant.isVegan,
        distance: restaurant.distance
      },
      categories: restaurant.categories.map(category => ({
        id: category.id,
        name: category.name,
        slug: category.slug,
        description: category.description,
        image: category.image,
        icon: category.icon,
        emoji: category.emoji,
        sortOrder: category.sortOrder,
        isPopular: category.isPopular,
        isPriceCut: category.isPriceCut,
        dishes: category.dishes.map(dish => ({
          id: dish.id,
          name: dish.name,
          slug: dish.slug,
          description: dish.description,
          shortDescription: dish.shortDescription,
          price: dish.price,
          originalPrice: dish.originalPrice,
          image: dish.image,
          calories: dish.calories,
          allergens: dish.allergens,
          ingredients: dish.ingredients,
          dietaryTags: dish.dietaryTags,
          isVegetarian: dish.isVegetarian,
          isVegan: dish.isVegan,
          isGlutenFree: dish.isGlutenFree,
          isHalal: dish.isHalal,
          isSpicy: dish.isSpicy,
          isPopular: dish.isPopular,
          isNew: dish.isNew,
          preparationTime: dish.preparationTime
        }))
      }))
    };

    res.json({ menu: menuData });
  } catch (error) {
    console.error('Get menu error:', error);
    res.status(500).json({ error: 'Server error while fetching menu' });
  }
});

// @route   GET /api/menu/:restaurantId/categories
// @desc    Get menu categories for a restaurant
// @access  Public
router.get('/:restaurantId/categories', async (req, res) => {
  try {
    const { restaurantId } = req.params;

    const categories = await MenuCategory.findAll({
      where: {
        restaurantId,
        isActive: true
      },
      order: [['sortOrder', 'ASC']],
      attributes: ['id', 'name', 'slug', 'description', 'image', 'icon', 'emoji', 'isPopular', 'isPriceCut']
    });

    res.json({ categories });
  } catch (error) {
    console.error('Get categories error:', error);
    res.status(500).json({ error: 'Server error while fetching categories' });
  }
});

// @route   GET /api/menu/:restaurantId/categories/:categoryId/dishes
// @desc    Get dishes for a specific category
// @access  Public
router.get('/:restaurantId/categories/:categoryId/dishes', async (req, res) => {
  try {
    const { restaurantId, categoryId } = req.params;

    const dishes = await Dish.findAll({
      where: {
        categoryId,
        restaurantId,
        isAvailable: true
      },
      order: [['sortOrder', 'ASC']]
    });

    res.json({ dishes });
  } catch (error) {
    console.error('Get dishes error:', error);
    res.status(500).json({ error: 'Server error while fetching dishes' });
  }
});

module.exports = router;
