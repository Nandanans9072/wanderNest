const { DataTypes } = require("sequelize");
const sequelize = require("../config/dbconnection");

const Booking = sequelize.define(
  "Booking",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    package_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    travel_date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },

    adults: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    children: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },

    phone_number: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    special_request: {
      type: DataTypes.TEXT,
    },

    total_amount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },

   booking_status: {
  type: DataTypes.ENUM("Pending", "Confirmed", "Cancelled"),
  defaultValue: "Pending",
},
    payment_status: {
  type: DataTypes.STRING,
  defaultValue: "Pending",
},

payment_method: {
  type: DataTypes.STRING,
  allowNull: true,
},

payment_date: {
  type: DataTypes.DATE,
  allowNull: true,
},

payment_expiry: {
  type: DataTypes.DATE,
  allowNull: true,
},
  },
  {
    tableName: "bookings",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: false,
  }
);

module.exports = Booking;