const { Sequelize } = require('sequelize');
const dotenv = require('dotenv');

dotenv.config({ path: './config.env' });

// Create Sequelize instance
const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: 'mysql',
    logging: process.env.NODE_ENV === 'development' ? console.log : false,
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000
    }
  }
);

// Import model definitions
const defineUser = require('./User');
const defineRestaurant = require('./Restaurant');
const defineMenuCategory = require('./MenuCategory');
const defineDish = require('./Dish');

// Initialize models with sequelize instance
const User = defineUser(sequelize);
const Restaurant = defineRestaurant(sequelize);
const MenuCategory = defineMenuCategory(sequelize);
const Dish = defineDish(sequelize);

// Define associations
Restaurant.hasMany(MenuCategory, { as: 'categories', foreignKey: 'restaurantId' });
MenuCategory.belongsTo(Restaurant, { foreignKey: 'restaurantId' });

MenuCategory.hasMany(Dish, { as: 'dishes', foreignKey: 'categoryId' });
Dish.belongsTo(MenuCategory, { foreignKey: 'categoryId' });

// Test database connection
const testConnection = async () => {
  try {
    await sequelize.authenticate();
    console.log('Database connection established successfully.');
  } catch (error) {
    console.error('Unable to connect to the database:', error);
  }
};

testConnection();

module.exports = {
  sequelize,
  User,
  Restaurant,
  MenuCategory,
  Dish
};
