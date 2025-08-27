const express = require('express');
const { Restaurant, MenuCategory, Dish, sequelize } = require('../models');
const { Op } = require('sequelize');

const router = express.Router();

// @route   GET /api/restaurants
// @desc    Get all restaurants with optional filtering
// @access  Public
router.get('/', async (req, res) => {
  try {
    const {
      city = 'St James\'s',
      cuisine,
      sortBy = 'recommended',
      deliveryTime,
      deliveryFee,
      minRating,
      dietary,
      hygieneRating,
      dishes,
      offers,
      deliverooChoice,
      page = 1,
      limit = 20
    } = req.query;

    const offset = (page - 1) * limit;

    // Build where clause
    const whereClause = {
      isOpen: true
    };

    if (city) {
      whereClause.city = { [Op.like]: `%${city}%` };
    }

    if (cuisine) {
      whereClause.cuisine = { [Op.like]: `%${cuisine}%` };
    }

    if (minRating && !isNaN(parseFloat(minRating))) {
      whereClause.rating = { [Op.gte]: parseFloat(minRating) };
    }

    if (deliveryTime) {
      whereClause.deliveryTime = deliveryTime;
    }

    if (deliveryFee && !isNaN(parseFloat(deliveryFee))) {
      whereClause.deliveryFee = parseFloat(deliveryFee);
    }

    if (dietary && Array.isArray(dietary)) {
      const dietaryConditions = dietary.map(diet => {
        switch (diet) {
          case 'isHalal':
            return { isHalal: true };
          case 'isVegetarian':
            return { isVegetarian: true };
          case 'isVegan':
            return { isVegan: true };
          default:
            return {};
        }
      }).filter(condition => Object.keys(condition).length > 0);
      
      if (dietaryConditions.length > 0) {
        whereClause[Op.or] = dietaryConditions;
      }
    }

    if (hygieneRating && !isNaN(parseInt(hygieneRating))) {
      // Mock hygiene rating filter - in real app this would be a separate field
      whereClause.rating = { [Op.gte]: parseInt(hygieneRating) * 0.8 };
    }

    if (offers === 'true') {
      // Mock offers filter - in real app this would be a separate field
      whereClause.featured = true;
    }

    if (deliverooChoice === 'true') {
      whereClause.isDeliverooPlus = true;
    }

    // Build order clause
    let orderClause = [];
    switch (sortBy) {
      case 'distance':
        orderClause.push(['distance', 'ASC']);
        break;
      case 'quickest':
        orderClause.push(['deliveryTime', 'ASC']);
        break;
      case 'top-rated':
        orderClause.push(['rating', 'DESC']);
        break;
      case 'recommended':
      default:
        orderClause.push(['featured', 'DESC']);
        orderClause.push(['rating', 'DESC']);
        break;
    }

    // Add secondary sorting
    orderClause.push(['name', 'ASC']);

    const restaurants = await Restaurant.findAndCountAll({
      where: whereClause,
      order: orderClause,
      limit: parseInt(limit),
      offset: parseInt(offset),
      include: [
        {
          model: MenuCategory,
          as: 'categories',
          where: { isActive: true },
          required: false,
          include: [
            {
              model: Dish,
              as: 'dishes',
              where: { isAvailable: true },
              required: false,
              limit: 5
            }
          ]
        }
      ]
    });

    // Calculate total pages
    const totalPages = Math.ceil(restaurants.count / limit);

    res.json({
      restaurants: restaurants.rows,
      pagination: {
        currentPage: parseInt(page),
        totalPages,
        totalItems: restaurants.count,
        itemsPerPage: parseInt(limit)
      }
    });
  } catch (error) {
    console.error('Get restaurants error:', error);
    res.status(500).json({ error: 'Server error while fetching restaurants' });
  }
});

// @route   GET /api/restaurants/:id
// @desc    Get restaurant by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const restaurant = await Restaurant.findByPk(id, {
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

    res.json({ restaurant });
  } catch (error) {
    console.error('Get restaurant error:', error);
    res.status(500).json({ error: 'Server error while fetching restaurant' });
  }
});

// @route   GET /api/restaurants/search/:query
// @desc    Search restaurants by name or cuisine
// @access  Public
router.get('/search/:query', async (req, res) => {
  try {
    const { query } = req.params;
    const { city = 'St James\'s' } = req.query;

    const restaurants = await Restaurant.findAll({
      where: {
        [Op.or]: [
          { name: { [Op.like]: `%${query}%` } },
          { cuisine: { [Op.like]: `%${query}%` } },
          { description: { [Op.like]: `%${query}%` } }
        ],
        city: { [Op.like]: `%${city}%` },
        isOpen: true
      },
      order: [['rating', 'DESC'], ['name', 'ASC']],
      limit: 20
    });

    res.json({ restaurants });
  } catch (error) {
    console.error('Search restaurants error:', error);
    res.status(500).json({ error: 'Server error while searching restaurants' });
  }
});

// @route   GET /api/restaurants/filters
// @desc    Get available filter options for restaurants
// @access  Public
router.get('/filters', async (req, res) => {
  try {
    const { city = 'St James\'s' } = req.query;

    // Get unique cuisines
    const cuisines = await Restaurant.findAll({
      attributes: [[sequelize.fn('DISTINCT', sequelize.col('cuisine')), 'cuisine']],
      where: {
        city: { [Op.like]: `%${city}%` },
        isOpen: true
      },
      raw: true
    });

    // Get unique delivery times
    const deliveryTimes = await Restaurant.findAll({
      attributes: [[sequelize.fn('DISTINCT', sequelize.col('deliveryTime')), 'deliveryTime']],
      where: {
        city: { [Op.like]: `%${city}%` },
        isOpen: true
      },
      raw: true
    });

    // Get unique delivery fees
    const deliveryFees = await Restaurant.findAll({
      attributes: [[sequelize.fn('DISTINCT', sequelize.col('deliveryFee')), 'deliveryFee']],
      where: {
        city: { [Op.like]: `%${city}%` },
        isOpen: true
      },
      raw: true
    });

    // Get rating ranges
    const ratingRanges = [
      { min: 4.5, max: 5.0, label: '4.5+ stars' },
      { min: 4.0, max: 4.4, label: '4.0+ stars' },
      { min: 3.5, max: 3.9, label: '3.5+ stars' },
      { min: 3.0, max: 3.4, label: '3.0+ stars' }
    ];

    // Get dietary options
    const dietaryOptions = [
      { key: 'isHalal', label: 'Halal', icon: '🕌' },
      { key: 'isVegetarian', label: 'Vegetarian', icon: '🥬' },
      { key: 'isVegan', label: 'Vegan', icon: '🌱' }
    ];

    // Get hygiene rating options (mock data for now)
    const hygieneRatings = [
      { rating: 5, label: '5 - Very Good' },
      { rating: 4, label: '4 - Good' },
      { rating: 3, label: '3 - Satisfactory' },
      { rating: 2, label: '2 - Poor' },
      { rating: 1, label: '1 - Very Poor' }
    ];

    // Get popular dishes (mock data for now)
    const popularDishes = [
      'Pizza', 'Burger', 'Sushi', 'Pasta', 'Curry', 'Salad', 'Steak', 'Fish & Chips'
    ];

    res.json({
      cuisines: cuisines.map(c => c.cuisine).filter(Boolean),
      deliveryTimes: deliveryTimes.map(d => d.deliveryTime).filter(Boolean),
      deliveryFees: deliveryFees.map(f => parseFloat(f.deliveryFee)).filter(fee => !isNaN(fee)),
      ratingRanges,
      dietaryOptions,
      hygieneRatings,
      popularDishes
    });
  } catch (error) {
    console.error('Get filters error:', error);
    res.status(500).json({ error: 'Server error while fetching filters' });
  }
});

module.exports = router;
