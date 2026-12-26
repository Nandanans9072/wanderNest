const { DataTypes } = require("sequelize");
const sequelize = require("../config/dbconnection");

const Package = sequelize.define(
  "Package",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    category: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    duration: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    nights: {
  type: DataTypes.INTEGER,
  defaultValue: 0,
},

destinations: {
  type: DataTypes.TEXT,
},



activities: {
  type: DataTypes.INTEGER,
  defaultValue: 0,
},

meals: {
  type: DataTypes.BOOLEAN,
  defaultValue: false,
},
airport_pickup: {
  type: DataTypes.BOOLEAN,
  defaultValue: false,
},

  
    original_price: {
  type: DataTypes.DECIMAL(10, 2),
  defaultValue: 0,
},


discount: {
  type: DataTypes.DECIMAL(10, 2),
  defaultValue: 0,
},

coupon_code: {
  type: DataTypes.STRING,
},

    rating: {
      type: DataTypes.DECIMAL(2, 1),
      allowNull: false,
    },

    highlights: {
  type: DataTypes.TEXT,
},


    image: {
      type: DataTypes.STRING,
      allowNull: false,
    },

  },
  {
    tableName: "packages",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: false,
  }
);

module.exports = Package;