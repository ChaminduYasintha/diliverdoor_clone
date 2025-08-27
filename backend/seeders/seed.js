const { Restaurant, MenuCategory, Dish, User, sequelize } = require('../models');
const bcrypt = require('bcryptjs');
const fs = require('fs');
const path = require('path');

const seedDatabase = async () => {
  try {
    console.log('Starting database seeding...');

    // Create database if it doesn't exist
    try {
      await sequelize.query('CREATE DATABASE IF NOT EXISTS deliveroo_clone;');
      console.log('Database created or already exists');
    } catch (error) {
      console.log('Database creation skipped or failed:', error.message);
    }

    // Clear existing data
    await Dish.destroy({ where: {} });
    await MenuCategory.destroy({ where: {} });
    await Restaurant.destroy({ where: {} });
    await User.destroy({ where: {} });

    console.log('Cleared existing data');

    // Create sample users
    const hashedPassword = await bcrypt.hash('password123', 10);
    
    const users = await User.bulkCreate([
      {
        email: 'john@example.com',
        password: hashedPassword,
        firstName: 'John',
        lastName: 'Doe',
        phone: '+44123456789',
        address: '123 Main St, London, UK'
      },
      {
        email: 'jane@example.com',
        password: hashedPassword,
        firstName: 'Jane',
        lastName: 'Smith',
        phone: '+44987654321',
        address: '456 Oak Ave, London, UK'
      }
    ]);

    console.log('Created users:', users.length);

    // Read JSON data files
    const menuItemsPath = path.join(__dirname, 'menuItems.json');
    const menuDishesPath = path.join(__dirname, 'menu dishes sample.json');
    
    const menuItems = JSON.parse(fs.readFileSync(menuItemsPath, 'utf8'));
    const menuDishes = JSON.parse(fs.readFileSync(menuDishesPath, 'utf8'));

    console.log('Loaded JSON data:', {
      menuItems: menuItems.length,
      menuDishes: menuDishes.length
    });

    // Create sample restaurants with realistic data
    const restaurants = await Restaurant.bulkCreate([
      {
        name: 'Papa John\'s - Holborn',
        slug: 'papa-johns-holborn',
        description: 'Fresh ingredients, better pizza. Papa John\'s delivers quality pizza with premium toppings and signature garlic sauce.',
        cuisine: 'Pizza',
        address: '123 Holborn, London, EC1N 2TD',
        city: 'St James\'s',
        postcode: 'EC1N 2TD',
        phone: '+442071234567',
        email: 'holborn@papajohns.co.uk',
        logo: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=150&h=150&fit=crop&crop=center',
        bannerImage: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=800&h=256&fit=crop&crop=center',
        rating: 4.5,
        reviewCount: 1247,
        deliveryTime: '20-35 min',
        deliveryFee: 0.99,
        minimumOrder: 8.00,
        isOpen: true,
        openingHours: {
          monday: { open: '11:00', close: '23:00' },
          tuesday: { open: '11:00', close: '23:00' },
          wednesday: { open: '11:00', close: '23:00' },
          thursday: { open: '11:00', close: '23:00' },
          friday: { open: '11:00', close: '00:00' },
          saturday: { open: '11:00', close: '00:00' },
          sunday: { open: '12:00', close: '22:00' }
        },
        isDeliverooPlus: true,
        isHalal: false,
        isVegetarian: true,
        isVegan: true,
        distance: 0.8,
        featured: true
      },
      {
        name: 'Tossed - Healthy Food',
        slug: 'tossed-healthy-food',
        description: 'Fresh, healthy food made with quality ingredients. From power bowls to wraps, we\'ve got your healthy cravings covered.',
        cuisine: 'Healthy',
        address: '456 Oxford Street, London, W1C 1AP',
        city: 'St James\'s',
        postcode: 'W1C 1AP',
        phone: '+442079876543',
        email: 'oxford@tossed.co.uk',
        logo: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=150&h=150&fit=crop&crop=center',
        bannerImage: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=256&fit=crop&crop=center',
        rating: 4.3,
        reviewCount: 892,
        deliveryTime: '25-40 min',
        deliveryFee: 1.49,
        minimumOrder: 6.50,
        isOpen: true,
        openingHours: {
          monday: { open: '08:00', close: '21:00' },
          tuesday: { open: '08:00', close: '21:00' },
          wednesday: { open: '08:00', close: '21:00' },
          thursday: { open: '08:00', close: '21:00' },
          friday: { open: '08:00', close: '22:00' },
          saturday: { open: '09:00', close: '20:00' },
          sunday: { open: '10:00', close: '18:00' }
        },
        isDeliverooPlus: false,
        isHalal: true,
        isVegetarian: true,
        isVegan: true,
        distance: 1.2,
        featured: false
      },
      {
        name: 'Burger Palace',
        slug: 'burger-palace',
        description: 'Gourmet burgers made with premium beef, fresh buns, and hand-cut fries. A burger experience like no other.',
        cuisine: 'Burgers',
        address: '789 Regent Street, London, W1B 4HA',
        city: 'St James\'s',
        postcode: 'W1B 4HA',
        phone: '+442071112223',
        email: 'regent@burgerpalace.co.uk',
        logo: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=150&h=150&fit=crop&crop=center',
        bannerImage: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&h=256&fit=crop=center',
        rating: 4.7,
        reviewCount: 1563,
        deliveryTime: '15-30 min',
        deliveryFee: 0.79,
        minimumOrder: 10.00,
        isOpen: true,
        openingHours: {
          monday: { open: '12:00', close: '23:00' },
          tuesday: { open: '12:00', close: '23:00' },
          wednesday: { open: '12:00', close: '23:00' },
          thursday: { open: '12:00', close: '23:00' },
          friday: { open: '12:00', close: '00:00' },
          saturday: { open: '12:00', close: '00:00' },
          sunday: { open: '12:00', close: '22:00' }
        },
        isDeliverooPlus: true,
        isHalal: true,
        isVegetarian: true,
        isVegan: false,
        distance: 1.5,
        featured: true
      },
      {
        name: 'Sushi Express',
        slug: 'sushi-express',
        description: 'Fresh sushi and Japanese cuisine made with premium ingredients. From classic rolls to innovative fusion dishes.',
        cuisine: 'Japanese',
        address: '321 Piccadilly, London, W1J 9EH',
        city: 'St James\'s',
        postcode: 'W1J 9EH',
        phone: '+442071234568',
        email: 'piccadilly@sushiexpress.co.uk',
        logo: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=150&h=150&fit=crop&crop=center',
        bannerImage: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800&h=256&fit=crop&crop=center',
        rating: 4.6,
        reviewCount: 987,
        deliveryTime: '30-45 min',
        deliveryFee: 1.99,
        minimumOrder: 12.00,
        isOpen: true,
        openingHours: {
          monday: { open: '11:00', close: '22:00' },
          tuesday: { open: '11:00', close: '22:00' },
          wednesday: { open: '11:00', close: '22:00' },
          thursday: { open: '11:00', close: '22:00' },
          friday: { open: '11:00', close: '23:00' },
          saturday: { open: '12:00', close: '23:00' },
          sunday: { open: '12:00', close: '21:00' }
        },
        isDeliverooPlus: false,
        isHalal: true,
        isVegetarian: true,
        isVegan: true,
        distance: 0.9,
        featured: true
      },
      {
        name: 'Curry House',
        slug: 'curry-house',
        description: 'Authentic Indian cuisine with rich flavors and aromatic spices. From mild to extra hot, we have something for everyone.',
        cuisine: 'Indian',
        address: '654 Bond Street, London, W1S 1RR',
        city: 'St James\'s',
        postcode: 'W1S 1RR',
        phone: '+442079876544',
        email: 'bond@curryhouse.co.uk',
        logo: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=150&h=150&fit=crop&crop=center',
        bannerImage: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&h=256&fit=crop&crop=center',
        rating: 4.4,
        reviewCount: 756,
        deliveryTime: '25-40 min',
        deliveryFee: 1.29,
        minimumOrder: 9.50,
        isOpen: true,
        openingHours: {
          monday: { open: '12:00', close: '23:00' },
          tuesday: { open: '12:00', close: '23:00' },
          wednesday: { open: '12:00', close: '23:00' },
          thursday: { open: '12:00', close: '23:00' },
          friday: { open: '12:00', close: '00:00' },
          saturday: { open: '12:00', close: '00:00' },
          sunday: { open: '13:00', close: '22:00' }
        },
        isDeliverooPlus: false,
        isHalal: true,
        isVegetarian: true,
        isVegan: false,
        distance: 1.1,
        featured: false
      },
      {
        name: 'Pasta Palace',
        slug: 'pasta-palace',
        description: 'Fresh Italian pasta made daily with traditional recipes. From classic carbonara to modern fusion dishes.',
        cuisine: 'Italian',
        address: '987 Mayfair, London, W1K 2TD',
        city: 'St James\'s',
        postcode: 'W1K 2TD',
        phone: '+442071112224',
        email: 'mayfair@pastapalace.co.uk',
        logo: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=150&h=150&fit=crop&crop=center',
        bannerImage: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=800&h=256&fit=crop&crop=center',
        rating: 4.8,
        reviewCount: 1123,
        deliveryTime: '20-35 min',
        deliveryFee: 0.99,
        minimumOrder: 11.00,
        isOpen: true,
        openingHours: {
          monday: { open: '11:00', close: '22:00' },
          tuesday: { open: '11:00', close: '22:00' },
          wednesday: { open: '11:00', close: '22:00' },
          thursday: { open: '11:00', close: '22:00' },
          friday: { open: '11:00', close: '23:00' },
          saturday: { open: '11:00', close: '23:00' },
          sunday: { open: '12:00', close: '21:00' }
        },
        isDeliverooPlus: true,
        isHalal: false,
        isVegetarian: true,
        isVegan: true,
        distance: 1.3,
        featured: true
      }
    ]);

    console.log('Created restaurants:', restaurants.length);

    // Create menu categories for each restaurant
    const categories = [];
    
    // Papa John's categories
    const papaJohnsCategories = [
      { name: 'Pizza', slug: 'pizza', emoji: '🍕', description: 'Fresh-baked pizzas with premium toppings', sortOrder: 1, restaurantId: restaurants[0].id, isActive: true, isPopular: true, isPriceCut: false },
      { name: 'Sides', slug: 'sides', emoji: '🍟', description: 'Perfect accompaniments to your pizza', sortOrder: 2, restaurantId: restaurants[0].id, isActive: true, isPopular: false, isPriceCut: false },
      { name: 'Drinks', slug: 'drinks', emoji: '🥤', description: 'Refreshing beverages', sortOrder: 3, restaurantId: restaurants[0].id, isActive: true, isPopular: false, isPriceCut: false },
      { name: 'Desserts', slug: 'desserts', emoji: '🍰', description: 'Sweet treats to end your meal', sortOrder: 4, restaurantId: restaurants[0].id, isActive: true, isPopular: false, isPriceCut: false }
    ];
    
    // Tossed categories
    const tossedCategories = [
      { name: 'Power Bowls', slug: 'power-bowls', emoji: '🥗', description: 'Nutritious and delicious power bowls', sortOrder: 1, restaurantId: restaurants[1].id, isActive: true, isPopular: true, isPriceCut: false },
      { name: 'Wraps', slug: 'wraps', emoji: '🌯', description: 'Fresh ingredients wrapped in whole grain tortillas', sortOrder: 2, restaurantId: restaurants[1].id, isActive: true, isPopular: false, isPriceCut: false },
      { name: 'Salads', slug: 'salads', emoji: '🥬', description: 'Fresh and crisp salads', sortOrder: 3, restaurantId: restaurants[1].id, isActive: true, isPopular: false, isPriceCut: false },
      { name: 'Smoothies', slug: 'smoothies', emoji: '🥤', description: 'Healthy and refreshing smoothies', sortOrder: 4, restaurantId: restaurants[1].id, isActive: true, isPopular: false, isPriceCut: false }
    ];
    
    // Burger Palace categories
    const burgerPalaceCategories = [
      { name: 'Gourmet Burgers', slug: 'gourmet-burgers', emoji: '🍔', description: 'Premium beef burgers with gourmet toppings', sortOrder: 1, restaurantId: restaurants[2].id, isActive: true, isPopular: true, isPriceCut: false },
      { name: 'Chicken Burgers', slug: 'chicken-burgers', emoji: '🍗', description: 'Juicy chicken burgers', sortOrder: 2, restaurantId: restaurants[2].id, isActive: true, isPopular: false, isPriceCut: false },
      { name: 'Sides', slug: 'sides', emoji: '🍟', description: 'Hand-cut fries and other sides', sortOrder: 3, restaurantId: restaurants[2].id, isActive: true, isPopular: false, isPriceCut: false },
      { name: 'Shakes', slug: 'shakes', emoji: '🥤', description: 'Thick and creamy milkshakes', sortOrder: 4, restaurantId: restaurants[2].id, isActive: true, isPopular: false, isPriceCut: false }
    ];

    const allCategories = [...papaJohnsCategories, ...tossedCategories, ...burgerPalaceCategories];
    const createdCategories = await MenuCategory.bulkCreate(allCategories);
    categories.push(...createdCategories);

    console.log('Created menu categories:', createdCategories.length);

    // Create dishes using data from the JSON files
    const dishes = [];
    
    // Extract unique dishes from the JSON data
    const uniqueDishes = new Map();
    menuDishes.forEach(menu => {
      if (menu.data && Array.isArray(menu.data)) {
        menu.data.forEach(dish => {
          if (!uniqueDishes.has(dish.dishId)) {
            uniqueDishes.set(dish.dishId, dish);
          }
        });
      }
    });

    console.log('Found unique dishes:', uniqueDishes.size);

    // Create dishes for Papa John's
    const pizzaDishes = [
      {
        name: 'Margherita Classic',
        slug: 'margherita-classic',
        shortDescription: 'Fresh tomato sauce, mozzarella, and basil',
        price: 12.99,
        originalPrice: 14.99,
        image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300&h=200&fit=crop&crop=center',
        calories: 285,
        isVegetarian: true,
        isVegan: false,
        isPopular: true,
        isNew: false,
        sortOrder: 1,
        categoryId: createdCategories[0].id,
        restaurantId: restaurants[0].id,
        isAvailable: true
      },
      {
        name: 'Pepperoni Supreme',
        slug: 'pepperoni-supreme',
        shortDescription: 'Spicy pepperoni with melted cheese',
        price: 15.99,
        originalPrice: null,
        image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=300&h=200&fit=crop&crop=center',
        calories: 320,
        isVegetarian: false,
        isVegan: false,
        isPopular: true,
        isNew: false,
        sortOrder: 2,
        categoryId: createdCategories[0].id,
        restaurantId: restaurants[0].id,
        isAvailable: true
      },
      {
        name: 'BBQ Chicken',
        slug: 'bbq-chicken',
        shortDescription: 'Grilled chicken with BBQ sauce and red onions',
        price: 16.99,
        originalPrice: 18.99,
        image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&h=200&fit=crop&crop=center',
        calories: 310,
        isVegetarian: false,
        isVegan: false,
        isPopular: false,
        isNew: true,
        sortOrder: 3,
        categoryId: createdCategories[0].id,
        restaurantId: restaurants[0].id,
        isAvailable: true
      }
    ];

    // Create dishes for Tossed
    const tossedDishes = [
      {
        name: 'Protein Power Bowl',
        slug: 'protein-power-bowl',
        shortDescription: 'Quinoa, grilled chicken, avocado, and mixed greens',
        price: 9.99,
        originalPrice: null,
        image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=300&h=200&fit=crop&crop=center',
        calories: 420,
        isVegetarian: false,
        isVegan: false,
        isPopular: true,
        isNew: false,
        sortOrder: 1,
        categoryId: createdCategories[4].id,
        restaurantId: restaurants[1].id,
        isAvailable: true
      },
      {
        name: 'Vegan Buddha Bowl',
        slug: 'vegan-buddha-bowl',
        shortDescription: 'Roasted vegetables, chickpeas, and tahini dressing',
        price: 8.99,
        originalPrice: null,
        image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=300&h=200&fit=crop&crop=center',
        calories: 380,
        isVegetarian: true,
        isVegan: true,
        isPopular: false,
        isNew: true,
        sortOrder: 2,
        categoryId: createdCategories[4].id,
        restaurantId: restaurants[1].id,
        isAvailable: true
      }
    ];

    // Create dishes for Burger Palace
    const burgerDishes = [
      {
        name: 'Classic Cheeseburger',
        slug: 'classic-cheeseburger',
        shortDescription: 'Angus beef patty with cheddar and special sauce',
        price: 11.99,
        originalPrice: null,
        image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&h=200&fit=crop&crop=center',
        calories: 650,
        isVegetarian: false,
        isVegan: false,
        isPopular: true,
        isNew: false,
        sortOrder: 1,
        categoryId: createdCategories[8].id,
        restaurantId: restaurants[2].id,
        isAvailable: true
      },
      {
        name: 'Truffle Mushroom Burger',
        slug: 'truffle-mushroom-burger',
        shortDescription: 'Beef patty with truffle aioli and sautéed mushrooms',
        price: 14.99,
        originalPrice: 16.99,
        image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=300&h=200&fit=crop&crop=center',
        calories: 720,
        isVegetarian: false,
        isVegan: false,
        isPopular: false,
        isNew: true,
        sortOrder: 2,
        categoryId: createdCategories[8].id,
        restaurantId: restaurants[2].id,
        isAvailable: true
      }
    ];

    // Add some dishes from the JSON data
    let dishId = 1000;
    uniqueDishes.forEach((dishData, key) => {
      if (dishes.length < 20) { // Limit to 20 dishes for now
        const dishName = dishData.dishName || `Dish ${dishId}`;
        const randomCategory = createdCategories[Math.floor(Math.random() * createdCategories.length)];
        const dish = {
          name: dishName,
          slug: dishName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
          shortDescription: dishData.description || 'Delicious dish made with fresh ingredients',
          price: (dishData.displayPricing || dishData.mrp || 1000) / 100, // Convert from cents to pounds
          originalPrice: dishData.mrp ? dishData.mrp / 100 : null,
                     image: dishData.imageUrl || `https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300&h=200&fit=crop&crop=center`,
          calories: Math.floor(Math.random() * 500) + 200,
          isVegetarian: Math.random() > 0.7,
          isVegan: Math.random() > 0.8,
          isPopular: dishData.rating?.isPopular === 1,
          isNew: Math.random() > 0.8,
          sortOrder: dishId,
          categoryId: randomCategory.id,
          restaurantId: randomCategory.restaurantId,
          isAvailable: true
        };
        dishes.push(dish);
        dishId++;
      }
    });

    // Create dishes for Sushi Express
    const sushiDishes = [
      {
        name: 'California Roll',
        slug: 'california-roll',
        shortDescription: 'Crab, avocado, and cucumber with rice and nori',
        price: 8.99,
        originalPrice: null,
        image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=300&h=200&fit=crop&crop=center',
        calories: 250,
        isVegetarian: false,
        isVegan: false,
        isPopular: true,
        isNew: false,
        sortOrder: 1,
        categoryId: createdCategories[5].id,
        restaurantId: restaurants[3].id,
        isAvailable: true
      },
      {
        name: 'Salmon Nigiri',
        slug: 'salmon-nigiri',
        shortDescription: 'Fresh salmon over seasoned rice',
        price: 6.99,
        originalPrice: null,
        image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=300&h=200&fit=crop&crop=center',
        calories: 180,
        isVegetarian: false,
        isVegan: false,
        isPopular: true,
        isNew: false,
        sortOrder: 2,
        categoryId: createdCategories[5].id,
        restaurantId: restaurants[3].id,
        isAvailable: true
      }
    ];

    // Create dishes for Curry House
    const curryDishes = [
      {
        name: 'Chicken Tikka Masala',
        slug: 'chicken-tikka-masala',
        shortDescription: 'Tender chicken in creamy tomato sauce with aromatic spices',
        price: 11.99,
        originalPrice: null,
        image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=300&h=200&fit=crop&crop=center',
        calories: 450,
        isVegetarian: false,
        isVegan: false,
        isPopular: true,
        isNew: false,
        sortOrder: 1,
        categoryId: createdCategories[6].id,
        restaurantId: restaurants[4].id,
        isAvailable: true
      },
      {
        name: 'Vegetable Biryani',
        slug: 'vegetable-biryani',
        shortDescription: 'Fragrant rice with mixed vegetables and aromatic spices',
        price: 9.99,
        originalPrice: null,
        image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=300&h=200&fit=crop&crop=center',
        calories: 380,
        isVegetarian: true,
        isVegan: true,
        isPopular: false,
        isNew: true,
        sortOrder: 2,
        categoryId: createdCategories[6].id,
        restaurantId: restaurants[4].id,
        isAvailable: true
      }
    ];

    // Create dishes for Pasta Palace
    const pastaDishes = [
      {
        name: 'Carbonara',
        slug: 'carbonara',
        shortDescription: 'Classic pasta with eggs, cheese, pancetta, and black pepper',
        price: 13.99,
        originalPrice: null,
        image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=300&h=200&fit=crop&crop=center',
        calories: 520,
        isVegetarian: false,
        isVegan: false,
        isPopular: true,
        isNew: false,
        sortOrder: 1,
        categoryId: createdCategories[7].id,
        restaurantId: restaurants[5].id,
        isAvailable: true
      },
      {
        name: 'Truffle Mushroom Pasta',
        slug: 'truffle-mushroom-pasta',
        shortDescription: 'Pasta with wild mushrooms and truffle oil',
        price: 15.99,
        originalPrice: null,
        image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=300&h=200&fit=crop&crop=center',
        calories: 480,
        isVegetarian: true,
        isVegan: true,
        isPopular: false,
        isNew: true,
        sortOrder: 2,
        categoryId: createdCategories[7].id,
        restaurantId: restaurants[5].id,
        isAvailable: true
      }
    ];

    // Add the manually created dishes
    dishes.push(...pizzaDishes, ...tossedDishes, ...burgerDishes, ...sushiDishes, ...curryDishes, ...pastaDishes);

    const createdDishes = await Dish.bulkCreate(dishes);
    console.log('Created dishes:', createdDishes.length);

    console.log('Database seeding completed successfully!');
    console.log(`Created ${users.length} users`);
    console.log(`Created ${restaurants.length} restaurants`);
    console.log(`Created ${createdCategories.length} menu categories`);
    console.log(`Created ${createdDishes.length} dishes`);

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
