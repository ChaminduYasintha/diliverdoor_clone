const { DataTypes } = require('sequelize');

const defineMenuCategory = (sequelize) => {
  const MenuCategory = sequelize.define('MenuCategory', {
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
  image: {
    type: DataTypes.STRING,
    allowNull: true
  },
  icon: {
    type: DataTypes.STRING,
    allowNull: true
  },
  emoji: {
    type: DataTypes.STRING,
    allowNull: true
  },
  sortOrder: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: true
  },
  isPopular: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false
  },
  isPriceCut: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false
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
  tableName: 'menu_categories',
  timestamps: true,
  indexes: [
    {
      fields: ['restaurantId']
    },
    {
      fields: ['sortOrder']
    },
    {
      fields: ['isActive']
    }
  ]
  });

  return MenuCategory;
};

module.exports = defineMenuCategory;
