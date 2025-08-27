const { DataTypes } = require('sequelize');

const defineRestaurant = (sequelize) => {
  const Restaurant = sequelize.define('Restaurant', {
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
    allowNull: false,
    unique: true
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  cuisine: {
    type: DataTypes.STRING,
    allowNull: false
  },
  address: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  city: {
    type: DataTypes.STRING,
    allowNull: false
  },
  postcode: {
    type: DataTypes.STRING,
    allowNull: false
  },
  latitude: {
    type: DataTypes.DECIMAL(10, 8),
    allowNull: true
  },
  longitude: {
    type: DataTypes.DECIMAL(11, 8),
    allowNull: true
  },
  phone: {
    type: DataTypes.STRING,
    allowNull: true
  },
  email: {
    type: DataTypes.STRING,
    allowNull: true,
    validate: {
      isEmail: true
    }
  },
  logo: {
    type: DataTypes.STRING,
    allowNull: true
  },
  bannerImage: {
    type: DataTypes.STRING,
    allowNull: true
  },
  rating: {
    type: DataTypes.DECIMAL(2, 1),
    allowNull: false,
    defaultValue: 0.0,
    validate: {
      min: 0,
      max: 5
    }
  },
  reviewCount: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0
  },
  deliveryTime: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: '20-35 min'
  },
  deliveryFee: {
    type: DataTypes.DECIMAL(5, 2),
    allowNull: false,
    defaultValue: 0.99
  },
  minimumOrder: {
    type: DataTypes.DECIMAL(5, 2),
    allowNull: false,
    defaultValue: 8.00
  },
  isOpen: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: true
  },
  openingHours: {
    type: DataTypes.JSON,
    allowNull: true
  },
  isDeliverooPlus: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false
  },
  isHalal: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false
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
  distance: {
    type: DataTypes.DECIMAL(4, 2),
    allowNull: true
  },
  featured: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false
  }
}, {
  tableName: 'restaurants',
  timestamps: true,
  indexes: [
    {
      fields: ['city']
    },
    {
      fields: ['cuisine']
    },
    {
      fields: ['rating']
    },
    {
      fields: ['deliveryFee']
    }
  ]
  });

  return Restaurant;
};

module.exports = defineRestaurant;
