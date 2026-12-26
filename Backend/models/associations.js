const Booking = require("./Booking");
const Package = require("./Package");

Booking.belongsTo(Package, {
  foreignKey: "package_id",
});

Package.hasMany(Booking, {
  foreignKey: "package_id",
});

module.exports = {
  Booking,
  Package,
};