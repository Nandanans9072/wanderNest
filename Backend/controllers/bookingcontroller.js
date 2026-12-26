
const Booking = require("../models/Booking");
const Package = require("../models/Package");

Booking.belongsTo(Package, {
  foreignKey: "package_id",
});

Package.hasMany(Booking, {
  foreignKey: "package_id",
});

const createBooking = async (request, reply) => {
  try {
    const {
      user_id,
      package_id,
      travel_date,
      adults,
      children,
      phone_number,
      special_request,
      total_amount,
    } = request.body;

const expiry = new Date();
expiry.setHours(expiry.getHours() + 24);

const booking = await Booking.create({
  user_id,
  package_id,
  travel_date,
  adults,
  children,
  phone_number,
  special_request,
  total_amount,

  booking_status: "Pending",
  payment_status: "Pending",
  payment_expiry: expiry,
});

    return reply.send({
      success: true,
      message: "Booking created successfully",
      booking,
    });
  } catch (err) {
    console.log(err);

    return reply.status(500).send({
      success: false,
      message: "Failed to create booking",
    });
  }
};


const getUserBookings = async (request, reply) => {
  try {
    const { user_id } = request.params;

    const bookings = await Booking.findAll({
      where: { user_id },
      include: [
        {
          model: Package,
          attributes: [
            "name",
            "image",
            "destinations",
            "duration",
            "rating",
            "original_price",
          ],
        },
      ],
      order: [["created_at", "DESC"]],
    });

    return reply.send({
      success: true,
      bookings,
    });
  } catch (err) {
    console.log(err);

    return reply.status(500).send({
      success: false,
      message: "Failed to fetch bookings",
    });
  }
};

module.exports = {
  createBooking,
  getUserBookings
};