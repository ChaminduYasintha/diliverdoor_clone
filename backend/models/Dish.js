const { DataTypes } = require('sequelize');

const defineDish = (sequelize) => {
  const Dish = sequelize.define('Dish', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  slug: {
    type: DataTypes.STRING,
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  shortDescription: {
    type: DataTypes.STRING,
    allowNull: true
  },
  price: {
    type: DataTypes.DECIMAL(6, 2),
    allowNull: false
  },
  originalPrice: {
    type: DataTypes.DECIMAL(6, 2),
    allowNull: true
  },
  image: {
    type: DataTypes.STRING,
    allowNull: true
  },
  calories: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  allergens: {
    type: DataTypes.JSON,
    allowNull: true
  },
  ingredients: {
    type: DataTypes.JSON,
    allowNull: true
  },
  dietaryTags: {
    type: DataTypes.JSON,
    allowNull: true
  },
  isVegetarian: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false
  },
  isVegan: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false
  },
  isGlutenFree: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false
  },
  isHalal: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false
  },
  isSpicy: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false
  },
  isPopular: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false
  },
  isNew: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false
  },
  isAvailable: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: true
  },
  sortOrder: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0
  },
  preparationTime: {
    type: DataTypes.INTEGER,
    allowNull: true,
    comment: 'Preparation time in minutes'
  },
  categoryId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'menu_categories',
      key: 'id'
    }
  },
  restaurantId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'restaurants',
      key: 'id'
    }
  }
}, {
  tableName: 'dishes',
  timestamps: true,
  indexes: [
    {
      fields: ['categoryId']
    },
    {
      fields: ['restaurantId']
    },
    {
      fields: ['isAvailable']
    },
    {
      fields: ['isPopular']
    },
    {
      fields: ['sortOrder']
    }
  ]
  });

  return Dish;
};

module.exports = defineDish;
